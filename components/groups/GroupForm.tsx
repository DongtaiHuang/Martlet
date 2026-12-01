"use client";

import { useActionState, useState } from "react";
import { categories } from "@/components/feed/categories";
import { createGroupAction, updateGroupAction, type GroupFormState } from "@/app/groups/actions";
import { MEETUP_CATEGORIES, type MeetupCategory } from "@/lib/meetup-categories";
import type { GroupAccess, GroupFields } from "@/lib/group-validation";

const input = "mt-1 w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-base";
const chip = "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-3 text-sm font-semibold peer-checked:border-brand peer-checked:bg-brand-soft peer-focus-visible:outline-2 peer-focus-visible:outline-focus";

const ACCESS: Record<GroupAccess, { label: string; hint: string }> = {
  open: { label: "Open", hint: "Listed on Groups. Anyone signed in can join." },
  invite: { label: "Invite-only", hint: "Hidden. People join with a code a member shares." },
};

/** Start a group, or (with `group`) edit one you run. */
export function GroupForm({ group }: { group?: GroupFields & { id: string } }) {
  const [state, action, pending] = useActionState<GroupFormState, FormData>(group ? updateGroupAction : createGroupAction, {});
  const [category, setCategory] = useState<MeetupCategory>(group?.category ?? "study");
  const [access, setAccess] = useState<GroupAccess>(group?.access ?? "open");

  return (
    <form action={action} className="grid gap-4">
      {group && <input type="hidden" name="id" value={group.id} />}
      <label className="text-sm font-semibold">Name
        <input name="name" required minLength={3} maxLength={60} defaultValue={group?.name} placeholder="COMP 202 study crew" className={input} />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">What’s it about?</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {MEETUP_CATEGORIES.map((c) => {
            const { label, icon: Icon } = categories[c];
            return (
              <label key={c} className="cursor-pointer">
                <input type="radio" name="category" value={c} checked={category === c} onChange={() => setCategory(c)} className="peer sr-only" />
                <span className={chip}><Icon aria-hidden="true" size={16} />{label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <label className="text-sm font-semibold">Description <span className="font-normal text-ink-muted">(optional)</span>
        <textarea name="description" maxLength={500} rows={3} defaultValue={group?.description} placeholder="When and where you usually meet, who it's for." className={input} />
      </label>
      <label className="text-sm font-semibold">Course code <span className="font-normal text-ink-muted">(optional, for study groups)</span>
        <input name="courseCode" maxLength={12} defaultValue={group?.courseCode ?? ""} placeholder="COMP 202" autoCapitalize="characters" className={input} />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Who can join?</legend>
        <div className="mt-1 grid gap-2 sm:grid-cols-2">
          {(Object.keys(ACCESS) as GroupAccess[]).map((a) => (
            <label key={a} className="cursor-pointer">
              <input type="radio" name="access" value={a} checked={access === a} onChange={() => setAccess(a)} className="peer sr-only" />
              <span className="block rounded-xl border border-line-strong p-3 peer-checked:border-brand peer-checked:bg-brand-soft peer-focus-visible:outline-2 peer-focus-visible:outline-focus">
                <span className="block text-sm font-bold">{ACCESS[a].label}</span>
                <span className="block text-sm text-ink-muted">{ACCESS[a].hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {state.error && <p role="alert" className="text-sm font-semibold text-brand-ink">{state.error}</p>}
      {state.done && <p role="status" className="text-sm font-semibold text-ok-ink">Saved.</p>}
      <button type="submit" disabled={pending}
        className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:justify-self-start">
        {pending ? "Saving…" : group ? "Save changes" : "Start the group"}
      </button>
    </form>
  );
}
