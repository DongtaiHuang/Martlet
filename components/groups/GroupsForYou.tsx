import Link from "next/link";
import { ArrowRight, UsersRound } from "lucide-react";
import { GroupCard } from "@/components/groups/GroupCard";
import type { Group } from "@/lib/groups";

/** "Groups for you" on the feed: open groups for your courses that you haven't joined (ADR 0065). */
export function GroupsForYou({ groups }: { groups: Group[] }) {
  if (groups.length === 0) return null;
  return (
    <section aria-labelledby="groups-for-you-heading" className="mt-5 rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 id="groups-for-you-heading" className="flex items-center gap-2 text-lg font-bold text-ink"><UsersRound aria-hidden="true" size={18} className="text-brand-ink" />Groups for your courses</h2>
        <Link href="/groups" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">All groups <ArrowRight aria-hidden="true" size={14} /></Link>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{groups.map((group) => <GroupCard key={group.id} group={group} />)}</ul>
    </section>
  );
}
