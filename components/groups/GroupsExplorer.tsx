"use client";

import { useState } from "react";
import { categories } from "@/components/feed/categories";
import { GroupCard } from "@/components/groups/GroupCard";
import type { Group } from "@/lib/groups";
import { MEETUP_CATEGORIES, type MeetupCategory } from "@/lib/meetup-categories";

/** Open groups, filtered by category and a search over names, descriptions and course codes. */
export function GroupsExplorer({ groups }: { groups: Group[] }) {
  const [category, setCategory] = useState<MeetupCategory | "all">("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = groups.filter((g) => (category === "all" || g.category === category)
    && (!q || `${g.name} ${g.description} ${g.courseCode ?? ""}`.toLowerCase().includes(q)));
  const pill = (on: boolean) => `inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-focus ${on ? "border-brand bg-brand-soft text-brand-ink-strong" : "border-line-strong text-ink-soft hover:border-brand"}`;

  return (
    <div>
      <label className="block text-sm font-semibold">Search groups
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="COMP 202, coffee, werewolf…"
          className="mt-1 w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-base sm:max-w-sm" />
      </label>
      <div role="group" aria-label="Filter by category" className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={pill(category === "all")}>All</button>
        {MEETUP_CATEGORIES.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={pill(category === c)}>{categories[c].label}</button>
        ))}
      </div>
      {shown.length > 0 ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{shown.map((g) => <GroupCard key={g.id} group={g} />)}</ul>
      ) : (
        <p className="mt-4 rounded-2xl border border-dashed border-line-strong p-6 text-center text-ink-muted">
          {groups.length === 0 ? "No open groups yet. Start the first one!" : "No groups match. Try another search, or start one."}
        </p>
      )}
    </div>
  );
}
