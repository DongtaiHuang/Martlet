"use client";

import { useState, useTransition } from "react";
import { Check, Copy, LogIn, LogOut, RefreshCw, Trash2 } from "lucide-react";
import { groupAction } from "@/app/groups/actions";
import type { GroupRole } from "@/lib/groups";

const button = "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";
const outline = `${button} border border-line-strong text-ink-2 hover:border-brand`;

/** Join or leave a group; the owner can delete it. */
export function GroupControls({ id, name, role, memberCount }: { id: string; name: string; role: GroupRole | null; memberCount: number }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const run = (action: string, question?: string) => {
    if (question && !confirm(question)) return;
    setError(null);
    start(async () => setError(await groupAction(id, action)));
  };
  const leaveQuestion = role === "owner"
    ? memberCount > 1 ? `Leave “${name}”? The longest-serving admin (or member) becomes the owner.` : `Leave “${name}”? You're the last member, so the group is deleted.`
    : `Leave “${name}”?`;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {role ? (
          <button type="button" disabled={pending} onClick={() => run("leave", leaveQuestion)} className={outline}>
            <LogOut aria-hidden="true" size={16} /> Leave group
          </button>
        ) : (
          <button type="button" disabled={pending} onClick={() => run("join")} className={`${button} bg-brand text-on-brand hover:bg-brand-hover`}>
            <LogIn aria-hidden="true" size={16} /> {pending ? "Joining…" : "Join group"}
          </button>
        )}
        {role === "owner" && (
          <button type="button" disabled={pending} onClick={() => run("delete", `Delete “${name}” for everyone? This can't be undone.`)} className={`${outline} text-brand-ink`}>
            <Trash2 aria-hidden="true" size={16} /> Delete group
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-brand-ink">{error}</p>}
    </div>
  );
}

/** The invite code, for members to share. The owner and admins can replace it. */
export function InviteCode({ id, code, canReset }: { id: string; code: string; canReset: boolean }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-xl bg-surface-muted px-4 py-2 font-mono text-2xl font-bold tracking-[0.3em]" aria-label={`Invite code ${code.split("").join(" ")}`}>{code}</span>
        <button type="button" className={outline}
          onClick={() => navigator.clipboard?.writeText(code).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }, () => setError("Couldn't copy. Select the code instead."))}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />} {copied ? "Copied" : "Copy"}
        </button>
        {canReset && (
          <button type="button" disabled={pending} className={outline}
            onClick={() => { if (confirm("Make a new code? The old one stops working.")) start(async () => setError(await groupAction(id, "reset-code"))); }}>
            <RefreshCw aria-hidden="true" size={16} /> New code
          </button>
        )}
      </div>
      <span role="status" className="sr-only">{copied ? "Code copied" : ""}</span>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-brand-ink">{error}</p>}
    </div>
  );
}
