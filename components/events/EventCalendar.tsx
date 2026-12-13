"use client";

import { CalendarGrid, EmptyDay, type CalendarCell } from "@/components/calendar/CalendarGrid";
import type { EventDay, MtlEvent } from "@/lib/montreal-events";
import { EventCard } from "./EventCard";

const TZ = "America/Montreal";
const time = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function List({ title, events, today }: { title: string; events: MtlEvent[]; today: string }) {
  if (!events.length) return null;
  return (
    <>
      <h4 className="mt-4 mb-2 text-sm font-bold text-ink-soft first:mt-0">{title} ({events.length})</h4>
      <ul className="grid gap-3 sm:grid-cols-2">{events.map((e) => <EventCard key={e.id} event={e} today={today} />)}</ul>
    </>
  );
}

/** Montréal events on a month grid (ADR 0077 data). A day cell shows the events starting that
 *  day, near campus first; exhibitions and other multi-day events are listed apart as "Also
 *  running", so they don't fill every cell. Days come from eventsByDay on the server. */
export function EventCalendar({ days, today, lastDay }: { days: Record<string, EventDay>; today: string; lastDay: string }) {
  const cells: Record<string, CalendarCell> = Object.fromEntries(Object.entries(days).map(([day, { starting, running }]) => {
    const ordered = [...starting.filter((e) => e.near), ...starting.filter((e) => !e.near)];
    const label = [starting.length ? plural(starting.length, "event") : "", running.length ? `${running.length} also running` : ""].filter(Boolean).join(", ");
    return [day, {
      chips: ordered.map((e) => ({
        id: e.id,
        text: e.start.includes("T") ? `${time(e.start)} ${e.title}` : e.title,
        className: e.near ? "bg-brand-soft text-brand-ink-strong" : "bg-surface-muted text-ink-2",
      })),
      count: starting.length,
      label,
    }];
  }));

  return (
    <CalendarGrid
      today={today} lastDay={lastDay} cells={cells}
      renderDay={(day, next, select) => {
        const { starting = [], running = [] } = days[day] ?? {};
        return (
          <>
            {starting.length ? (
              <>
                <List title="Near campus" events={starting.filter((e) => e.near)} today={today} />
                <List title="Elsewhere in Montréal" events={starting.filter((e) => !e.near)} today={today} />
              </>
            ) : <EmptyDay next={next} nextCount={next ? days[next]?.starting.length : undefined} onNext={select}>Nothing new starts this day.</EmptyDay>}
            {running.length > 0 && (
              <details className="mt-4 rounded-2xl border border-line bg-surface p-3">
                <summary className="cursor-pointer text-sm font-bold text-ink-soft">Also running this day ({running.length}): exhibitions and multi-day events</summary>
                <ul className="mt-2 divide-y divide-line">{running.map((e) => <EventCard key={e.id} event={e} today={day} compact />)}</ul>
              </details>
            )}
          </>
        );
      }}
    />
  );
}
