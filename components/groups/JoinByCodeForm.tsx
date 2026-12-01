"use client";

import { useActionState } from "react";
import { joinByCodeAction, type GroupFormState } from "@/app/groups/actions";

/** Join an invite-only group with the 6-character code a member shared. */
export function JoinByCodeForm() {
  const [state, action, pending] = useActionState<GroupFormState, FormData>(joinByCodeAction, {});
  return (
    <form action={action} className="flex flex-wrap items-end gap-2">
      <label className="text-sm font-semibold">Invite code
        <input name="code" required maxLength={8} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="K7QM2X"
          className="mt-1 block w-36 rounded-xl border border-line-strong bg-surface px-3 py-2 font-mono text-base tracking-widest uppercase" />
      </label>
      <button type="submit" disabled={pending}
        className="inline-flex min-h-11 items-center rounded-xl border border-line-strong px-4 text-sm font-bold text-ink-2 hover:border-brand disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
        {pending ? "Joining…" : "Join"}
      </button>
      {state.error && <p role="alert" className="w-full text-sm font-semibold text-brand-ink">{state.error}</p>}
    </form>
  );
}
