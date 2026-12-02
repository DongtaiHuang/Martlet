// Server-only groups service (ADR 0063). Components call these, not Supabase directly. RLS and the
// migration 045 functions are the real rules: anyone sees open groups; only members see an
// invite-only group, its members and its code; the user always comes from the session.
import type { GroupAccess, GroupFields } from "@/lib/group-validation";
import type { MeetupCategory } from "@/lib/meetup-categories";
import { getDataMode } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type GroupRole = "owner" | "admin" | "member";
export type Group = {
  id: string; name: string; category: MeetupCategory; description: string; courseCode: string | null;
  access: GroupAccess; memberCount: number; createdAt: string;
  /** Your role, or null when you're not in it (or signed out). */
  myRole: GroupRole | null;
};
export type GroupMember = { userId: string; name: string; role: GroupRole; joinedAt: string; me: boolean };
export type GroupPage = { group: Group; members: GroupMember[]; code: string | null };

export class GroupError extends Error {}

type Row = {
  id: string; name: string; category: MeetupCategory; description: string; course_code: string | null;
  access: GroupAccess; member_count: number; created_at: string;
};
const COLUMNS = "id, name, category, description, course_code, access, member_count, created_at";

const toGroup = (row: Row, myRole: GroupRole | null): Group => ({
  id: row.id, name: row.name, category: row.category, description: row.description, courseCode: row.course_code,
  access: row.access, memberCount: row.member_count, createdAt: row.created_at, myRole,
});

/** A few groups so preview mode (no Supabase) still shows the feature. */
const PREVIEW: Group[] = [
  { id: "00000000-0000-4000-8000-000000000a01", name: "COMP 202 study crew", category: "study", description: "Weekly problem sets in Redpath, Tuesdays after class. All levels welcome.", courseCode: "COMP 202", access: "open", memberCount: 14, createdAt: "2026-11-20T15:00:00Z", myRole: null },
  { id: "00000000-0000-4000-8000-000000000a02", name: "Milton-Parc coffee crawl", category: "coffee", description: "A new café every Friday morning.", courseCode: null, access: "open", memberCount: 9, createdAt: "2026-11-22T15:00:00Z", myRole: null },
  { id: "00000000-0000-4000-8000-000000000a03", name: "Werewolf game night", category: "gaming", description: "Werewolf, Among Us and board games in the Shatner building.", courseCode: null, access: "open", memberCount: 23, createdAt: "2026-11-24T15:00:00Z", myRole: null },
  { id: "00000000-0000-4000-8000-000000000a04", name: "Mount Royal runners", category: "sports", description: "Easy 5 km loops up the mountain, Sunday mornings.", courseCode: null, access: "open", memberCount: 11, createdAt: "2026-11-25T15:00:00Z", myRole: null },
];

async function client() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return { supabase, userId: (data?.claims?.sub as string | undefined) ?? null };
}

async function signedInClient() {
  if (getDataMode() !== "live") throw new GroupError("Groups need a Martlet account.");
  const c = await client();
  if (!c.userId) throw new GroupError("Sign in to use groups.");
  return c;
}

/** Your roles in every group you're in (RLS shows only your own groups' rows to you). */
async function myRoles(supabase: Awaited<ReturnType<typeof createClient>>, userId: string | null) {
  if (!userId) return new Map<string, GroupRole>();
  const { data } = await supabase.from("group_members").select("group_id, role").eq("user_id", userId);
  return new Map((data ?? []).map((m) => [m.group_id as string, m.role as GroupRole]));
}

/** Open groups (newest first) and the groups you're in, including invite-only ones. */
export async function listGroups(): Promise<{ open: Group[]; mine: Group[] }> {
  if (getDataMode() !== "live") return { open: PREVIEW, mine: [] };
  const { supabase, userId } = await client();
  const [rows, roles] = await Promise.all([
    supabase.from("groups").select(COLUMNS).order("created_at", { ascending: false }).limit(200).returns<Row[]>(),
    myRoles(supabase, userId),
  ]);
  if (rows.error) {
    // Before migration 045 the table doesn't exist: show nothing rather than break the page.
    console.warn("listGroups failed", rows.error.message);
    return { open: [], mine: [] };
  }
  const groups = rows.data.map((row) => toGroup(row, roles.get(row.id) ?? null));
  return { open: groups.filter((g) => g.access === "open"), mine: groups.filter((g) => g.myRole) };
}

/**
 * Open groups for the courses you're taking (ADR 0065), biggest first, leaving out groups you're in.
 * Course codes come from your own list; RLS already hides invite-only and hidden groups.
 */
export async function listGroupsForYou(courseCodes: string[], limit = 3): Promise<Group[]> {
  if (getDataMode() !== "live" || courseCodes.length === 0) return [];
  const { supabase, userId } = await client();
  if (!userId) return [];
  const [rows, roles] = await Promise.all([
    supabase.from("groups").select(COLUMNS).eq("access", "open").in("course_code", courseCodes.slice(0, 20))
      .order("member_count", { ascending: false }).limit(limit + 30).returns<Row[]>(),
    myRoles(supabase, userId),
  ]);
  if (rows.error) {
    console.warn("listGroupsForYou failed", rows.error.message);
    return [];
  }
  return rows.data.filter((row) => !roles.has(row.id)).slice(0, limit).map((row) => toGroup(row, null));
}

/** A group with its members and invite code when you're in it; null when hidden from you. */
export async function getGroup(id: string): Promise<GroupPage | null> {
  if (getDataMode() !== "live") {
    const group = PREVIEW.find((g) => g.id === id);
    return group ? { group, members: [], code: null } : null;
  }
  const { supabase, userId } = await client();
  const { data, error } = await supabase.from("groups").select(COLUMNS).eq("id", id).maybeSingle<Row>();
  if (error || !data) return null;
  const roles = await myRoles(supabase, userId);
  const myRole = roles.get(id) ?? null;
  if (!myRole) return { group: toGroup(data, null), members: [], code: null };
  const [members, invite] = await Promise.all([
    supabase.rpc("group_member_list", { p_id: id }),
    supabase.from("group_invites").select("code").eq("group_id", id).maybeSingle<{ code: string }>(),
  ]);
  const list = ((members.data ?? []) as { user_id: string; name: string; role: GroupRole; joined_at: string; me: boolean }[])
    .map((m) => ({ userId: m.user_id, name: m.name, role: m.role, joinedAt: m.joined_at, me: m.me }));
  return { group: toGroup(data, myRole), members: list, code: invite.data?.code ?? null };
}

const HINTS: Record<string, string> = {
  blocked: "You can't join this group.",
  full: "This group is full (200 members).",
  "join-limit": "You're in 30 groups already. Leave one first.",
  "own-limit": "You run 5 groups already. Hand one over or delete it first.",
  "rate-limit": "You've started 3 groups today. Try again tomorrow.",
  name: "Give the group a name (3 to 60 characters).",
  course: "Course codes look like COMP 202.",
};

function fail(error: { hint?: string | null; code?: string } , fallback: string): never {
  if (error.hint && HINTS[error.hint]) throw new GroupError(HINTS[error.hint]);
  if (error.code === "42501") throw new GroupError("You don't have permission to do that.");
  if (error.code === "P0002") throw new GroupError(fallback);
  throw new GroupError("Something went wrong. Try again.");
}

const fieldArgs = (f: GroupFields) => ({
  p_name: f.name, p_category: f.category, p_description: f.description, p_course_code: f.courseCode ?? "", p_access: f.access,
});

export async function createGroup(fields: GroupFields): Promise<string> {
  const { supabase } = await signedInClient();
  const { data, error } = await supabase.rpc("create_group", fieldArgs(fields));
  if (error) fail(error, "Couldn't create the group.");
  return data as string;
}

export async function updateGroup(id: string, fields: GroupFields): Promise<void> {
  const { supabase } = await signedInClient();
  const { error } = await supabase.rpc("update_group", { p_id: id, ...fieldArgs(fields) });
  if (error) fail(error, "That group is gone.");
}

export async function joinGroup(id: string): Promise<void> {
  const { supabase } = await signedInClient();
  const { error } = await supabase.rpc("join_group", { p_id: id });
  if (error) fail(error, "That group is gone or invite-only.");
}

/** Joins with an invite code; returns the group's id. */
export async function joinGroupByCode(code: string): Promise<string> {
  const { supabase } = await signedInClient();
  const { data, error } = await supabase.rpc("join_group_by_code", { p_code: code });
  if (error) fail(error, "No group has that code. Check it with whoever shared it.");
  return data as string;
}

/** Returns "deleted" when you were the last member. */
export async function leaveGroup(id: string): Promise<"left" | "deleted"> {
  const { supabase } = await signedInClient();
  const { data, error } = await supabase.rpc("leave_group", { p_id: id });
  if (error) fail(error, "You're not in that group.");
  return data as "left" | "deleted";
}

export async function deleteGroup(id: string): Promise<void> {
  const { supabase } = await signedInClient();
  const { error } = await supabase.rpc("delete_group", { p_id: id });
  if (error) fail(error, "That group is gone.");
}

export async function resetGroupCode(id: string): Promise<string> {
  const { supabase } = await signedInClient();
  const { data, error } = await supabase.rpc("reset_group_code", { p_id: id });
  if (error) fail(error, "Open groups don't have a code.");
  return data as string;
}

export async function removeGroupMember(id: string, userId: string): Promise<void> {
  const { supabase } = await signedInClient();
  const { error } = await supabase.rpc("remove_group_member", { p_id: id, p_user: userId });
  if (error) fail(error, "They're not in the group any more.");
}

export async function setGroupAdmin(id: string, userId: string, admin: boolean): Promise<void> {
  const { supabase } = await signedInClient();
  const { error } = await supabase.rpc("set_group_admin", { p_id: id, p_user: userId, p_admin: admin });
  if (error) fail(error, "They're not in the group any more.");
}
