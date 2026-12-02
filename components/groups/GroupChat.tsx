"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { Send } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ReportButton } from "@/components/board/BoardControls";
import { groupChatAction, sendGroupChatAction } from "@/app/groups/[id]/chat-actions";
import type { GroupChatMessage } from "@/lib/group-chat";

const MAX = 300;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";
const stamp = (at: string) => new Date(at).toLocaleString("en-CA", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

/**
 * Chat for a group's members (ADR 0066). Supabase Realtime tells us when a message arrives (RLS
 * limits it to members); we then fetch through group_chat_recent, which leaves out blocked people.
 * A 30 s poll covers dropped connections.
 */
export function GroupChat({ groupId, initial }: { groupId: string; initial: GroupChatMessage[] }) {
  const [messages, setMessages] = useState(initial);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const listRef = useRef<HTMLOListElement>(null);

  const load = useCallback(async () => {
    const next = await groupChatAction(groupId);
    if (next) setMessages(next);
  }, [groupId]);

  useEffect(() => {
    const poll = setInterval(() => void load(), 30_000);
    let supabase: ReturnType<typeof createClient> | null = null;
    try { supabase = createClient(); } catch { /* not configured: the poll still works */ }
    const channel = supabase
      ?.channel(`group-chat-${groupId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "group_chat_messages", filter: `group_id=eq.${groupId}` }, () => void load())
      .subscribe();
    return () => { clearInterval(poll); if (supabase && channel) void supabase.removeChannel(channel); };
  }, [groupId, load]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages.length]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    start(async () => {
      const result = await sendGroupChatAction(groupId, text);
      if (result.error) { setError(result.error); return; }
      setError("");
      setDraft("");
      if (result.messages) setMessages(result.messages);
    });
  };

  return (
    <div>
      <ol ref={listRef} role="log" aria-live="polite" aria-label="Group chat" className="max-h-96 min-h-32 space-y-2 overflow-y-auto rounded-xl bg-canvas p-3 text-sm">
        {messages.length === 0 && <li className="py-6 text-center text-ink-muted">No messages yet. Say hi to the group.</li>}
        {messages.map((m) => (
          <li key={m.id} className={`flex flex-col ${m.mine ? "items-end" : "items-start"}`}>
            <p className="text-xs text-ink-muted"><span className="font-semibold text-ink-2">{m.mine ? "You" : m.name}</span> · {stamp(m.at)}</p>
            <div className="flex max-w-full items-center gap-1">
              <p className={`rounded-2xl px-3 py-1.5 [overflow-wrap:anywhere] ${m.mine ? "bg-brand text-on-brand" : "bg-surface-muted"}`}>{m.body}</p>
              {!m.mine && <ReportButton type="group_chat" id={m.id} />}
            </div>
          </li>
        ))}
      </ol>
      <form onSubmit={send} className="mt-2">
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="group-chat-input">Message the group</label>
          <input id="group-chat-input" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX} autoComplete="off" placeholder="Message the group"
            className={`min-h-11 min-w-0 flex-1 rounded-xl border border-line-strong bg-surface px-3 ${focus}`} />
          <button type="submit" disabled={pending || !draft.trim()} aria-label="Send" className={`grid size-11 place-items-center rounded-xl bg-brand text-on-brand hover:bg-brand-hover disabled:opacity-50 ${focus}`}>
            <Send aria-hidden="true" size={18} />
          </button>
        </div>
        {error && <p role="alert" className="mt-1 text-xs font-semibold text-brand-ink">{error}</p>}
        <p className="mt-1 text-xs text-ink-muted">Only members see this. Messages are deleted after 30 days; reported ones are hidden.</p>
      </form>
    </div>
  );
}
