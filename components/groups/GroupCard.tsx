import Link from "next/link";
import { Lock, Users } from "lucide-react";
import { categories } from "@/components/feed/categories";
import type { Group } from "@/lib/groups";

const ROLE = { owner: "You run it", admin: "Admin", member: "Member" } as const;

export function GroupCard({ group }: { group: Group }) {
  const { label, icon: Icon, color, accent } = categories[group.category];
  return (
    <li>
      <Link href={`/groups/${group.id}`}
        className={`flex h-full flex-col rounded-2xl border border-t-4 border-line ${accent} bg-surface p-4 shadow-sm hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}>
        <span className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${color}`}><Icon aria-hidden="true" size={12} />{label}</span>
          {group.courseCode && <span className="rounded-full bg-surface-muted px-2 py-0.5 text-ink-soft">{group.courseCode}</span>}
          {group.access === "invite" && <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2 py-0.5 text-ink-soft"><Lock aria-hidden="true" size={12} />Invite-only</span>}
        </span>
        <span className="mt-2 text-lg font-bold [overflow-wrap:anywhere]">{group.name}</span>
        {group.description && <span className="mt-1 line-clamp-2 text-sm text-ink-muted">{group.description}</span>}
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm text-ink-muted">
          <Users aria-hidden="true" size={14} />
          {group.memberCount} {group.memberCount === 1 ? "member" : "members"}
          {group.myRole && <span className="ml-auto font-semibold text-ok-ink">{ROLE[group.myRole]}</span>}
        </span>
      </Link>
    </li>
  );
}
