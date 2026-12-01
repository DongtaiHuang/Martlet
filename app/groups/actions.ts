"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { GROUP_CODE_PATTERN, GROUP_ID_PATTERN, normalizeGroupCode, validateGroupFields } from "@/lib/group-validation";
import {
  GroupError, createGroup, deleteGroup, joinGroup, joinGroupByCode, leaveGroup, removeGroupMember, resetGroupCode,
  setGroupAdmin, updateGroup,
} from "@/lib/groups";

export type GroupFormState = { error?: string; done?: boolean };

const friendly = (error: unknown) => (error instanceof GroupError ? error.message : "Something went wrong. Try again.");
const fields = (form: FormData) => validateGroupFields({
  name: form.get("name"), category: form.get("category"), description: form.get("description"),
  courseCode: form.get("courseCode"), access: form.get("access"),
});
const refresh = (id?: string) => { revalidatePath("/groups"); if (id) revalidatePath(`/groups/${id}`); };

export async function createGroupAction(_prev: GroupFormState, form: FormData): Promise<GroupFormState> {
  const parsed = fields(form);
  if (!parsed.ok) return { error: parsed.error };
  let id: string;
  try {
    id = await createGroup(parsed.data);
  } catch (error) {
    return { error: friendly(error) };
  }
  refresh();
  redirect(`/groups/${id}`);
}

export async function updateGroupAction(_prev: GroupFormState, form: FormData): Promise<GroupFormState> {
  const id = form.get("id");
  if (typeof id !== "string" || !GROUP_ID_PATTERN.test(id)) return { error: "Couldn't save that." };
  const parsed = fields(form);
  if (!parsed.ok) return { error: parsed.error };
  try {
    await updateGroup(id, parsed.data);
  } catch (error) {
    return { error: friendly(error) };
  }
  refresh(id);
  return { done: true };
}

export async function joinByCodeAction(_prev: GroupFormState, form: FormData): Promise<GroupFormState> {
  const code = normalizeGroupCode(String(form.get("code") ?? ""));
  if (!GROUP_CODE_PATTERN.test(code)) return { error: "Codes are 6 letters and numbers, like K7QM2X." };
  let id: string;
  try {
    id = await joinGroupByCode(code);
  } catch (error) {
    return { error: friendly(error) };
  }
  refresh(id);
  redirect(`/groups/${id}`);
}

/** Join, leave, delete or reset the code. Returns an error message, or null. */
export async function groupAction(id: unknown, action: unknown): Promise<string | null> {
  if (typeof id !== "string" || !GROUP_ID_PATTERN.test(id)) return "Couldn't do that.";
  let gone = false;
  try {
    if (action === "join") await joinGroup(id);
    // Leaving goes back to the list: an invite-only group disappears once you're out of it.
    else if (action === "leave") { await leaveGroup(id); gone = true; }
    else if (action === "delete") { await deleteGroup(id); gone = true; }
    else if (action === "reset-code") await resetGroupCode(id);
    else return "Couldn't do that.";
  } catch (error) {
    return friendly(error);
  }
  refresh(id);
  if (gone) redirect("/groups");
  return null;
}

/** The owner or an admin removes a member, or the owner changes who's an admin. */
export async function memberAction(id: unknown, userId: unknown, action: unknown): Promise<string | null> {
  if (typeof id !== "string" || !GROUP_ID_PATTERN.test(id) || typeof userId !== "string" || !GROUP_ID_PATTERN.test(userId)) {
    return "Couldn't do that.";
  }
  try {
    if (action === "remove") await removeGroupMember(id, userId);
    else if (action === "make-admin" || action === "unmake-admin") await setGroupAdmin(id, userId, action === "make-admin");
    else return "Couldn't do that.";
  } catch (error) {
    return friendly(error);
  }
  refresh(id);
  return null;
}
