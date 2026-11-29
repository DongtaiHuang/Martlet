import Link from "next/link";
import { ArrowUpRight, Camera, History, MapPin, UsersRound } from "lucide-react";
import { PAST_MEETUP_RETENTION_DAYS } from "@/lib/meetup-retention";
import type { MeetupSummary } from "@/types/meetup";
import { MeetupCategoryBadge } from "./MeetupCategoryBadge";
import { EarnOnView } from "@/components/achievements/EarnOnView";

const dayFormat = new Intl.DateTimeFormat("en-CA", { weekday: "long", month: "long", day: "numeric", timeZone: "America/Toronto" });
const timeFormat = new Intl.DateTimeFormat("en-CA", { hour: "numeric", minute: "2-digit", timeZone: "America/Toronto" });

/**
 * Meetups that ended recently (ADR 0060), grouped by day, newest first. Each links to the
 * meetup's page, where its photo album lives.
 */
export function PastMeetupList({ meetups }: { meetups: MeetupSummary[] }) {
  if (meetups.length === 0) {
    return (
      <div className="mt-5 rounded-2xl border border-dashed border-line-strong bg-surface px-5 py-10 text-center">
        <EarnOnView id="memory-lane" />
        <History aria-hidden="true" className="mx-auto mb-2 text-ink-subtle" />
        <p className="font-semibold text-ink">No past meetups yet</p>
        <p className="mt-1 text-sm text-ink-muted">Meetups show up here once they end, for {PAST_MEETUP_RETENTION_DAYS} days.</p>
      </div>
    );
  }
  const days = new Map<string, MeetupSummary[]>();
  for (const m of meetups) {
    const day = dayFormat.format(new Date(m.starts_at));
    days.set(day, [...(days.get(day) ?? []), m]);
  }
  return (
    <div className="mt-5">
      <EarnOnView id="memory-lane" />
      <p className="mb-3 text-sm text-ink-muted">{meetups.length} {meetups.length === 1 ? "meetup" : "meetups"} from the last {PAST_MEETUP_RETENTION_DAYS} days. Open one to see who went and its photos.</p>
      {[...days].map(([day, list]) => (
        <section key={day} aria-label={day} className="mb-5">
          <h3 className="mb-2 text-sm font-bold text-ink-2">{day}</h3>
          <ul className="grid gap-2">
            {list.map((m) => (
              <li key={m.id}>
                <Link href={`/meetups/${encodeURIComponent(m.id)}`}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-3 shadow-sm hover:border-brand-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                  <span className="w-16 shrink-0 pt-0.5 text-sm font-bold text-ink-muted tabular-nums">{timeFormat.format(new Date(m.starts_at))}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink [overflow-wrap:anywhere]">{m.title}</span>
                    <span className="mt-0.5 flex items-start gap-1 text-sm text-ink-muted [overflow-wrap:anywhere]"><MapPin aria-hidden="true" size={14} className="mt-0.5 shrink-0" />{m.location_name}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-1.5">
                      {m.categories.map((c) => <MeetupCategoryBadge key={c} category={c} />)}
                      <span className="inline-flex items-center gap-1 text-xs text-ink-muted"><UsersRound aria-hidden="true" size={13} />{m.attendee_count} went</span>
                      {m.has_pecked && <span className="inline-flex items-center gap-1 rounded-md bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand-ink-strong"><Camera aria-hidden="true" size={12} /> You went: add photos</span>}
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={16} className="mt-1 shrink-0 text-brand-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
