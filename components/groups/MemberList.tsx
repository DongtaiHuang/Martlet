"use client";

import { useState, useTransition } from "react";
import { memberAction } from "@/app/groups/actions";
import type { GroupMember, GroupRole } from "@/lib/groups";

const ROLE = { owner: "Owner", admin: "Admin", member: "" } as const;
const small = "inline-flex min-h-11 items-center rounded-lg px-2.5 text-xs font-bold hover:bg-surface-muted disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-focus";

/** Members (visible to members only). The owner removes anyone and picks admins; admins remove members. */
export function MemberList({ id, members, myRole }: { id: string; members: GroupMember[]; myRole: GroupRole }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const run = (userId: string, action: string, question?: string) => {
    if (question && !confirm(question)) return;
    setError(null);
    start(async () => setError(await memberAction(id, userId, action)));
  };

  return (
    <div>
      <ul className="divide-y divide-line">
        {members.map((m) => {
          const canRemove = !m.me && (myRole === "owner" ? m.role !== "owner" : myRole === "admin" && m.role === "member");
          return (
            <li key={m.userId} className="flex flex-wrap items-center gap-x-2 py-1.5">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-extrabold text-brand-ink-strong">{m.name.charAt(0).toUpperCase()}</span>
              <span className="min-w-0 font-semibold [overflow-wrap:anywhere]">{m.name}{m.me && <span className="font-normal text-ink-muted"> (you)</span>}</span>
              {ROLE[m.role] && <span className="rounded-full bg-surface-muted px-2 py-0.5 text-xs font-bold text-ink-soft">{ROLE[m.role]}</span>}
              <span className="ml-auto flex">
                {myRole === "owner" && !m.me && (
                  <button type="button" disabled={pending} className={`${small} text-ink-2`} onClick={() => run(m.userId, m.role === "admin" ? "unmake-admin" : "make-admin")}>
                    {m.role === "admin" ? "Remove admin" : "Make admin"}<span className="sr-only">: {m.name}</span>
                  </button>
                )}
                {canRemove && (
                  <button type="button" disabled={pending} className={`${small} text-brand-ink`} onClick={() => run(m.userId, "remove", `Remove ${m.name} from the group?`)}>
                    Remove<span className="sr-only"> {m.name}</span>
                  </button>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-brand-ink">{error}</p>}
    </div>
  );
}
