import type { CreateMeetupInput, Meetup, MeetupSummary } from "@/types/meetup";
import { getMockMeetups } from "@/lib/mock-meetups";
import { PAST_MEETUP_RETENTION_DAYS } from "@/lib/meetup-retention";
import { validateCreateMeetupInput, type MeetupFieldErrors } from "@/lib/meetup-validation";
import { getDataMode } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { AuthRequiredError, requireUser } from "@/lib/supabase/auth";

// Server-only meetup service (uses the cookie-bound Supabase server client).
// Call it from Server Components, Server Actions, or Route Handlers, never from "use client" code.
//
// Data mode is decided once from the environment (see lib/supabase/env.ts):
// - live: every call goes to Supabase; errors are thrown, never replaced by mock data.
// - mock: reads return lib/mock-meetups.ts; writes throw MockModeError.

export { AuthRequiredError };
export { getDataMode as getMeetupDataMode } from "@/lib/supabase/env";

export class MockModeError extends Error {
  constructor(action: string) {
    super(`Cannot ${action}: Supabase is not configured, so Martlet is running in read-only mock mode.`);
    this.name = "MockModeError";
  }
}

export class MeetupValidationError extends Error {
  readonly fieldErrors: MeetupFieldErrors;

  constructor(fieldErrors: MeetupFieldErrors) {
    super(Object.values(fieldErrors)[0] ?? "Invalid meetup.");
    this.name = "MeetupValidationError";
    this.fieldErrors = fieldErrors;
  }
}

export class MeetupNotFoundError extends Error {
  constructor(message = "Meetup not found.") {
    super(message);
    this.name = "MeetupNotFoundError";
  }
}

const MEETUP_COLUMNS =
  "id, host_id, title, description, category, categories, location_name, latitude, longitude, starts_at, status, created_at, course_code, place_id, duration_minutes, ends_at, group_id, visibility";

// `profiles!host_id` disambiguates the host relation from the many-to-many paths
// through meetup_pecks / meetup_flaps. `(count)` returns an aggregate, not rows.
const SUMMARY_SELECT =
  `${MEETUP_COLUMNS}, host:profiles!host_id(display_name), pecks:meetup_pecks(count), flaps:meetup_flaps(count), group:groups(id, name)`;

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FEED_LIMIT = 100;

type SummaryRow = Meetup & {
  host: { display_name: string } | { display_name: string }[] | null;
  pecks: { count: number }[] | null;
  flaps: { count: number }[] | null;
  group: { id: string; name: string } | { id: string; name: string }[] | null;
};

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

function firstCount(value: { count: number }[] | null): number {
  return value?.[0]?.count ?? 0;
}

function hostName(host: SummaryRow["host"]): string {
  const row = Array.isArray(host) ? host[0] : host;
  return row?.display_name ?? "Martlet Student";
}

async function currentUserId(supabase: SupabaseServerClient): Promise<string | null> {
  const { data, error } = await supabase.auth.getClaims();
  return error ? null : (data?.claims?.sub ?? null);
}

/** Looks up which of `meetupIds` the current user has pecked / flapped. */
async function userReactions(
  supabase: SupabaseServerClient,
  userId: string | null,
  meetupIds: string[],
): Promise<{ pecked: Set<string>; flapped: Set<string> }> {
  if (!userId || meetupIds.length === 0) return { pecked: new Set(), flapped: new Set() };

  const [pecks, flaps] = await Promise.all([
    supabase.from("meetup_pecks").select("meetup_id").eq("user_id", userId).in("meetup_id", meetupIds),
    supabase.from("meetup_flaps").select("meetup_id").eq("user_id", userId).in("meetup_id", meetupIds),
  ]);
  if (pecks.error) throw new Error(`Failed to load your pecks: ${pecks.error.message}`);
  if (flaps.error) throw new Error(`Failed to load your flaps: ${flaps.error.message}`);

  return {
    pecked: new Set(pecks.data.map((row) => row.meetup_id as string)),
    flapped: new Set(flaps.data.map((row) => row.meetup_id as string)),
  };
}

function toSummary(
  row: SummaryRow,
  reactions: { pecked: Set<string>; flapped: Set<string> },
): MeetupSummary {
  const { host, pecks, flaps, group, ...meetup } = row;
  return {
    ...meetup,
    group: (Array.isArray(group) ? group[0] : group) ?? null,
    host_display_name: hostName(host),
    attendee_count: 1 + firstCount(pecks), // host is an implicit participant
    flap_count: firstCount(flaps),
    has_pecked: reactions.pecked.has(row.id),
    has_flapped: reactions.flapped.has(row.id),
  };
}

/** Guests read through a narrow RPC: counts not attendees, no private meeting instructions (ADR 0025). */
async function guestMeetups(supabase: SupabaseServerClient, id: string | null): Promise<MeetupSummary[]> {
  const { data, error } = await supabase.rpc("guest_meetups", { p_id: id });
  if (error) throw new Error(`Failed to load meetups: ${error.message}`);
  const none = { pecked: new Set<string>(), flapped: new Set<string>() };
  return ((data ?? []) as SummaryRow[]).map((row) => toSummary(row, none));
}

/** Open meetups that haven't ended (upcoming and happening now), soonest first. Guests get the read-only view. */
export async function listMeetups(): Promise<MeetupSummary[]> {
  if (getDataMode() === "mock") return getMockMeetups();

  const supabase = await createClient();
  const userId = await currentUserId(supabase);
  if (!userId) return guestMeetups(supabase, null);

  const { data, error } = await supabase
    .from("meetups")
    .select(SUMMARY_SELECT)
    .eq("status", "open")
    .gt("ends_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(FEED_LIMIT)
    .returns<SummaryRow[]>();
  if (error) throw new Error(`Failed to load meetups: ${error.message}`);

  const reactions = await userReactions(supabase, userId, data.map((row) => row.id));
  return data.map((row) => toSummary(row, reactions));
}

/** Meetups that ended in the last 30 days (the retention window, ADR 0038), most recent first. */
export async function listPastMeetups(): Promise<MeetupSummary[]> {
  if (getDataMode() === "mock") return [];
  const supabase = await createClient();
  const userId = await currentUserId(supabase);
  if (!userId) {
    const { data, error } = await supabase.rpc("guest_past_meetups");
    if (error) throw new Error(`Failed to load past meetups: ${error.message}`);
    const none = { pecked: new Set<string>(), flapped: new Set<string>() };
    return ((data ?? []) as SummaryRow[]).map((row) => toSummary(row, none));
  }
  const now = new Date();
  const { data, error } = await supabase
    .from("meetups")
    .select(SUMMARY_SELECT)
    .eq("status", "open")
    .lte("ends_at", now.toISOString())
    .gt("ends_at", new Date(now.getTime() - PAST_MEETUP_RETENTION_DAYS * 86_400_000).toISOString())
    .order("ends_at", { ascending: false })
    .limit(FEED_LIMIT)
    .returns<SummaryRow[]>();
  if (error) throw new Error(`Failed to load past meetups: ${error.message}`);
  const reactions = await userReactions(supabase, userId, data.map((row) => row.id));
  return data.map((row) => toSummary(row, reactions));
}

/** Any meetup by id, including cancelled or past ones (for the detail page). */
export async function getMeetup(id: string): Promise<MeetupSummary | null> {
  if (getDataMode() === "mock") return getMockMeetups().find((m) => m.id === id) ?? null;
  if (!UUID_PATTERN.test(id)) return null;

  const supabase = await createClient();
  const userId = await currentUserId(supabase);
  if (!userId) return (await guestMeetups(supabase, id))[0] ?? null;

  const { data, error } = await supabase
    .from("meetups")
    .select(SUMMARY_SELECT)
    .eq("id", id)
    .maybeSingle<SummaryRow>();
  if (error) throw new Error(`Failed to load meetup: ${error.message}`);
  if (!data) return null;

  return toSummary(data, await userReactions(supabase, userId, [data.id]));
}

/**
 * Creates a meetup hosted by the signed-in user.
 * Throws AuthRequiredError, MeetupValidationError, or MockModeError.
 */
export async function createMeetup(input: CreateMeetupInput): Promise<Meetup> {
  if (getDataMode() === "mock") throw new MockModeError("create a meetup");

  const result = validateCreateMeetupInput(input);
  if (!result.ok) throw new MeetupValidationError(result.errors);

  const user = await requireUser();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meetups")
    // host_id comes from the verified session, never from the caller.
    .insert({ ...result.value, host_id: user.id })
    .select(MEETUP_COLUMNS)
    .single<Meetup>();

  if (error) {
    if (error.code === "42501" && error.hint === "group-member") {
      throw new MeetupValidationError({ group_id: "You can only host for a group you’re in." });
    }
    if (error.code === "42501") throw new AuthRequiredError("You are not allowed to create this meetup.");
    if (error.code === "23503" && error.message.includes("course_code")) {
      throw new MeetupValidationError({ course_code: `${result.value.course_code} isn’t a McGill course.` });
    }
    if (error.code === "23503" && error.message.includes("place")) {
      throw new MeetupValidationError({ location_name: "That place changed or was removed. Choose the location again." });
    }
    if (error.code === "23514" || error.code === "23503") {
      throw new MeetupValidationError({ form: `The meetup didn’t pass the server’s checks (${error.message.replace(/^new row for relation "meetups" violates /, "")}).` });
    }
    throw new Error(`Failed to create meetup: ${error.message}`);
  }
  return data;
}

/** The meetup can't be edited any more (cancelled or already started). */
export class MeetupLockedError extends Error {
  constructor(message = "This meetup can’t be edited any more.") {
    super(message);
    this.name = "MeetupLockedError";
  }
}

/**
 * Edits a meetup the signed-in user hosts (issue #73, ADR 0023). Same validation as create;
 * the database function checks host, open + upcoming status, future time and location rules,
 * and notifies attendees when the time or place changes.
 * Throws AuthRequiredError, MeetupValidationError, MeetupNotFoundError, MeetupLockedError, or MockModeError.
 */
export async function updateMeetup(id: string, input: CreateMeetupInput): Promise<void> {
  if (getDataMode() === "mock") throw new MockModeError("edit a meetup");
  if (!UUID_PATTERN.test(id)) throw new MeetupNotFoundError();

  const result = validateCreateMeetupInput(input);
  if (!result.ok) throw new MeetupValidationError(result.errors);

  await requireUser();
  const supabase = await createClient();
  const { error } = await supabase.rpc("update_my_meetup", { p_meetup_id: id, p_meetup: result.value });
  if (!error) return;

  if (error.code === "42501") throw new AuthRequiredError("Sign in to edit this meetup.");
  if (error.code === "P0002") throw new MeetupNotFoundError("Meetup not found, or you are not its host.");
  if (error.code === "55000") throw new MeetupLockedError(error.message);
  if (error.code === "23503" && error.message.includes("course_code")) {
    throw new MeetupValidationError({ course_code: `${result.value.course_code} isn’t a McGill course.` });
  }
  if (error.code === "23514" || error.code === "23503") {
    throw new MeetupValidationError({ form: "The meetup did not pass server validation." });
  }
  throw new Error(`Failed to update meetup: ${error.message}`);
}

/**
 * Cancels a meetup. Only its host may cancel; cancelling twice is a no-op.
 * Throws AuthRequiredError, MeetupNotFoundError (also when the caller is not the host), or MockModeError.
 */
export async function cancelMeetup(id: string): Promise<void> {
  if (getDataMode() === "mock") throw new MockModeError("cancel a meetup");

  const user = await requireUser();
  if (!UUID_PATTERN.test(id)) throw new MeetupNotFoundError();

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("meetups")
    .update({ status: "cancelled" })
    .eq("id", id)
    .eq("host_id", user.id)
    .select("id");
  if (error) throw new Error(`Failed to cancel meetup: ${error.message}`);
  if (data.length === 0) throw new MeetupNotFoundError("Meetup not found, or you are not its host.");
}

/** Upcoming and ongoing meetups of one group. RLS hides members-only ones from non-members. */
export async function listGroupMeetups(groupId: string): Promise<MeetupSummary[]> {
  if (getDataMode() === "mock" || !UUID_PATTERN.test(groupId)) return [];
  const supabase = await createClient();
  const userId = await currentUserId(supabase);
  const { data, error } = await supabase
    .from("meetups")
    .select(SUMMARY_SELECT)
    .eq("group_id", groupId)
    .eq("status", "open")
    .gt("ends_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(20)
    .returns<SummaryRow[]>();
  if (error) {
    // Before migration 047 there is no group_id column: show nothing rather than break the page.
    console.warn("listGroupMeetups failed", error.message);
    return [];
  }
  const reactions = await userReactions(supabase, userId, data.map((row) => row.id));
  return data.map((row) => toSummary(row, reactions));
}
