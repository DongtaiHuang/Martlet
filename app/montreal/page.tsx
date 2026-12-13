import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, List } from "lucide-react";
import { MartletNav } from "@/components/layout/MartletNav";
import { EventCalendar } from "@/components/events/EventCalendar";
import { EventCard } from "@/components/events/EventCard";
import { feedLayout, type FeedLayout } from "@/lib/meetup-calendar";
import { CITY_DATASET, CITY_EVENTS_PAGE, NEAR_KM, WINDOW_DAYS, eventsByDay, getMontrealEvents, isOngoing, montrealDay, startDay, type MtlEvent } from "@/lib/montreal-events";

export const metadata: Metadata = { title: "Around Montréal · McGill Martlet" };
export const revalidate = 3600;

const WHEN = { "2weeks": "Next 2 weeks", week: "This week", today: "Today" } as const;
type When = keyof typeof WHEN;
const ELSEWHERE_LIMIT = 60;

function inWindow(e: MtlEvent, when: When, today: string, now: number): boolean {
  if (when === "2weeks") return true;
  const last = montrealDay(now + (when === "week" ? 6 : 0) * 86_400_000);
  return isOngoing(e, today) || startDay(e) <= last;
}

export default async function MontrealPage({ searchParams }: { searchParams: Promise<{ when?: string | string[]; free?: string | string[]; layout?: string | string[] }> }) {
  const params = await searchParams;
  const when: When = typeof params.when === "string" && params.when in WHEN ? (params.when as When) : "2weeks";
  const freeOnly = params.free === "1";
  const layout = feedLayout(params.layout);
  const { events, city, ticketmaster, now, today } = await getMontrealEvents();
  const shown = events.filter((e) => inWindow(e, when, today, now) && (!freeOnly || e.free === true));
  // The events cover today through the next WINDOW_DAYS days (getMontrealEvents).
  const lastDay = montrealDay(now + WINDOW_DAYS * 86_400_000);
  const near = shown.filter((e) => e.near), elsewhere = shown.filter((e) => !e.near);
  const href = (w: When, f: boolean, l: FeedLayout = layout) => `/montreal?${new URLSearchParams({ ...(w !== "2weeks" && { when: w }), ...(f && { free: "1" }), ...(l === "calendar" && { layout: l }) })}`.replace(/\?$/, "");
  const chip = (on: boolean) => `inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${on ? "border-brand bg-brand text-on-brand" : "border-line-strong bg-surface text-ink-soft hover:border-brand"}`;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Around Montréal</h1>
        <p className="mt-2 text-ink-muted">Shows, games, workshops and exhibitions in the city over the next two weeks, closest to campus first. Each one opens on the organiser&rsquo;s site.</p>
        <nav aria-label="Filter events" className="mt-5 flex flex-wrap gap-2">
          {(Object.keys(WHEN) as When[]).map((w) => <Link key={w} href={href(w, freeOnly)} aria-current={w === when ? "page" : undefined} className={chip(w === when)}>{WHEN[w]}</Link>)}
          <Link href={href(when, !freeOnly)} aria-pressed={freeOnly} className={chip(freeOnly)}>Free only</Link>
        </nav>
        <nav aria-label="Show events as" className="mt-3 inline-flex rounded-xl border border-line bg-surface p-0.5">
          {([["list", "List", List], ["calendar", "Calendar", CalendarDays]] as const).map(([l, label, Icon]) => (
            <Link key={l} href={href(when, freeOnly, l)} scroll={false} aria-current={l === layout ? "page" : undefined}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus ${l === layout ? "bg-brand text-on-brand" : "text-ink-muted hover:text-ink-soft"}`}>
              <Icon aria-hidden size={16} />{label}
            </Link>
          ))}
        </nav>
        {!city && <p role="status" className="mt-4 text-sm text-ink-muted">Couldn&rsquo;t reach the Ville de Montréal events right now. <a href={CITY_EVENTS_PAGE} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-ink underline">See montreal.ca/evenements</a>.</p>}
        {ticketmaster === false && <p role="status" className="mt-2 text-sm text-ink-muted">Ticketmaster events aren&rsquo;t available right now.</p>}
        {layout === "calendar" ? (
          <div className="mt-6"><EventCalendar days={eventsByDay(shown, today, lastDay)} today={today} lastDay={lastDay} /></div>
        ) : <>
        <Section id="near" title={`Near campus (within about ${NEAR_KM} km)`} events={near} today={today} empty="Nothing near campus for this filter." />
        <Section id="elsewhere" title="Elsewhere in Montréal" events={elsewhere.slice(0, ELSEWHERE_LIMIT)} today={today} empty="Nothing else for this filter."
          more={elsewhere.length > ELSEWHERE_LIMIT ? `${elsewhere.length - ELSEWHERE_LIMIT} more on montreal.ca and Ticketmaster.` : null} />
        </>}
        <p className="mt-10 text-xs text-ink-muted">
          Sources: <a href={CITY_DATASET} target="_blank" rel="noopener noreferrer" className="underline">Ville de Montréal events</a> (open data, CC BY 4.0){ticketmaster !== null && <> and <a href="https://www.ticketmaster.ca" target="_blank" rel="noopener noreferrer" className="underline">Ticketmaster</a></>}. Updated hourly. Times are Montréal time; check the organiser&rsquo;s page before you go.
        </p>
      </main>
    </div>
  );
}

function Section({ id, title, events, today, empty, more = null }: { id: string; title: string; events: MtlEvent[]; today: string; empty: string; more?: string | null }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-8">
      <h2 id={`${id}-heading`} className="text-xl font-bold">{title} <span className="text-base font-normal text-ink-muted">({events.length})</span></h2>
      {events.length
        ? <ul className="mt-3 grid gap-3 sm:grid-cols-2">{events.map((e) => <EventCard key={e.id} event={e} today={today} />)}</ul>
        : <p className="mt-2 text-sm text-ink-muted">{empty}</p>}
      {more && <p className="mt-3 text-sm text-ink-muted">{more}</p>}
    </section>
  );
}
