import { ExternalLink } from "lucide-react";
import { isOngoing, startDay, type MtlEvent } from "@/lib/montreal-events";

const TZ = "America/Montreal";
const day = (d: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(new Date(`${d}T12:00:00Z`));
const time = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(new Date(iso)).replace(/\./g, "");

/** When an event happens, in words: "Sat, Dec 13 · 8:00 pm", "Until Mon, Jan 5", "Dec 13 – Dec 20". */
export function eventWhen(e: MtlEvent, today: string): string {
  if (isOngoing(e, today)) return e.end ? `Until ${day(e.end)}` : "Ongoing";
  if (e.start.includes("T")) return `${day(startDay(e))} · ${time(e.start)}`;
  return e.end ? `${day(e.start)} – ${day(e.end)}` : day(e.start);
}

export const SOURCE_LABEL = { city: "Ville de Montréal", ticketmaster: "Ticketmaster" } as const;

/** One external event; the whole title opens the organiser's page in a new tab. */
export function EventCard({ event: e, today, compact = false }: { event: MtlEvent; today: string; compact?: boolean }) {
  const where = e.online ? "Online" : [e.venue, e.area && e.area !== "Montreal" ? e.area : null].filter(Boolean).join(" · ");
  return (
    <li className={compact ? "py-2" : "rounded-2xl border border-line bg-surface p-4 shadow-sm"}>
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-ink">{eventWhen(e, today)}</p>
      <a href={e.url} target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-flex items-start gap-1 font-bold text-ink hover:underline">
        <span className={compact ? "line-clamp-2" : ""}>{e.title}</span>
        <ExternalLink aria-hidden size={14} className="mt-1 shrink-0 text-ink-subtle" />
        <span className="sr-only"> (opens {SOURCE_LABEL[e.source]})</span>
      </a>
      {where && <p className="mt-0.5 text-sm text-ink-2">{where}</p>}
      {!compact && (
        <p className="mt-2 flex flex-wrap gap-1.5 text-xs">
          {e.free === true && <span className="rounded-full bg-ok-soft px-2 py-0.5 font-semibold text-ok-ink">Free</span>}
          {e.source === "ticketmaster" && <span className="rounded-full bg-surface-muted px-2 py-0.5 font-semibold text-ink-2">Tickets</span>}
          {e.kind && <span className="rounded-full bg-surface-muted px-2 py-0.5 text-ink-2">{e.kind}</span>}
          <span className="rounded-full px-2 py-0.5 text-ink-muted">{SOURCE_LABEL[e.source]}</span>
        </p>
      )}
    </li>
  );
}
