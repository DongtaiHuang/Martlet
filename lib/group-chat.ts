// Server-only group chat service (ADR 0066, migration 048). Components call this through
// app/groups/[id]/chat-actions.ts. The database decides who is a member, leaves out blocked pairs
// and rate-limits; the user always comes from the session.
import { getDataMode } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const GROUP_CHAT_MAX = 300;
export type GroupChatMessage = { id: string; name: string; body: string; mine: boolean; at: string };
export class GroupChatError extends Error {}

/** The last 50 messages of a group you're in; null when you aren't a member, signed out, or in preview. */
export async function getGroupChat(groupId: string): Promise<GroupChatMessage[] | null> {
  if (getDataMode() !== "live") return null;
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims?.sub) return null;
  const { data, error } = await supabase.rpc("group_chat_recent", { p_group: groupId });
  if (error) {
    // Before migration 048 the function does not exist: show no chat rather than break the page.
    console.warn("group_chat_recent failed", error.message);
    return null;
  }
  return (data as GroupChatMessage[] | null) ?? null;
}

export async function sendGroupChat(groupId: string, body: string): Promise<void> {
  if (getDataMode() !== "live") throw new GroupChatError("Chat needs a Martlet account.");
  const supabase = await createClient();
  const { error } = await supabase.rpc("group_chat_send", { p_group: groupId, p_body: body });
  if (!error) return;
  if (error.hint === "rate") throw new GroupChatError("Slow down: 10 messages a minute at most.");
  if (error.hint === "member" || error.code === "42501") throw new GroupChatError("Join the group to chat.");
  if (error.code === "22023") throw new GroupChatError(`Messages are 1 to ${GROUP_CHAT_MAX} characters.`);
  throw new GroupChatError("Couldn't send that. Try again.");
}
