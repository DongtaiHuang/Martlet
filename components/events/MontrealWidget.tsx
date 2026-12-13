import Link from "next/link";
import { ArrowRight, Ticket } from "lucide-react";
import { getMontrealEvents, isOngoing, montrealDay, startDay } from "@/lib/montreal-events";
import { EventCard } from "./EventCard";

/** Feed widget: the next few one-off events near campus this week, with a link to /montreal (ADR 0077). */
export async function MontrealWidget() {
  const { events, city, ticketmaster, now, today } = await getMontrealEvents();
  const weekEnd = montrealDay(now + 6 * 86_400_000);
  const soon = events.filter((e) => e.near && !isOngoing(e, today) && startDay(e) <= weekEnd).slice(0, 4);
  return (
    <section aria-labelledby="montreal-widget-heading" className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="montreal-widget-heading" className="flex items-center gap-2 text-lg font-bold text-ink"><Ticket aria-hidden size={18} className="text-brand-ink" />This week in Montréal</h2>
        <Link href="/montreal" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">All events <ArrowRight aria-hidden size={14} /></Link>
      </div>
      {soon.length
        ? <ul className="divide-y divide-line-soft">{soon.map((e) => <EventCard key={e.id} event={e} today={today} compact />)}</ul>
        : <p className="mt-2 text-sm text-ink-muted">{city || ticketmaster ? "Nothing near campus this week." : "Couldn’t load Montréal events right now."}</p>}
    </section>
  );
}
