"use server";

import { GROUP_CHAT_MAX, getGroupChat, GroupChatError, sendGroupChat, type GroupChatMessage } from "@/lib/group-chat";
import { GROUP_ID_PATTERN } from "@/lib/group-validation";

/** The group's recent chat, or null when you aren't a member. */
export async function groupChatAction(groupId: string): Promise<GroupChatMessage[] | null> {
  if (!GROUP_ID_PATTERN.test(groupId)) return null;
  try { return await getGroupChat(groupId); } catch (error) { console.error("Group chat failed", error); return null; }
}

export async function sendGroupChatAction(groupId: string, body: string): Promise<{ messages?: GroupChatMessage[] | null; error?: string }> {
  const text = typeof body === "string" ? body.trim() : "";
  if (!GROUP_ID_PATTERN.test(groupId)) return { error: "That group is gone." };
  if (!text || text.length > GROUP_CHAT_MAX) return { error: `Messages are 1 to ${GROUP_CHAT_MAX} characters.` };
  try {
    await sendGroupChat(groupId, text);
    return { messages: await getGroupChat(groupId) };
  } catch (error) {
    if (error instanceof GroupChatError) return { error: error.message };
    console.error("Group chat send failed", error);
    return { error: "Couldn't send that. Try again." };
  }
}
