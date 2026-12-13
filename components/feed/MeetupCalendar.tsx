"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarGrid, EmptyDay, type CalendarCell } from "@/components/calendar/CalendarGrid";
import { addDays, dayKey, groupByDay, monthOf, shiftMonth } from "@/lib/meetup-calendar";
import type { MeetupSummary } from "@/types/meetup";
import { categories } from "./categories";
import { MeetupCard } from "./MeetupCard";

// Same time zone as the meetup cards: the browser's, America/Toronto while rendering on the server.
const subscribe = () => () => {};
const browserTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const serverTimeZone = () => "America/Toronto";
/** Months ahead the calendar goes; meetups are rarely planned further out. */
const MONTHS_AHEAD = 12;
const plural = (n: number) => `${n} ${n === 1 ? "meetup" : "meetups"}`;

/** Upcoming meetups on a month grid; the picked day's meetups are listed as cards below. */
export function MeetupCalendar({ meetups, viewerId = null }: { meetups: MeetupSummary[]; viewerId?: string | null }) {
  const timeZone = useSyncExternalStore(subscribe, browserTimeZone, serverTimeZone);
  const [today] = useState(() => dayKey(Date.now(), timeZone));
  const end = shiftMonth(monthOf(today), MONTHS_AHEAD + 1);
  const lastDay = addDays(`${end.year}-${String(end.month).padStart(2, "0")}-01`, -1);
  const byDay = groupByDay(meetups, timeZone);
  // Chips are narrow: 24-hour time ("18:30") leaves room for the title.
  const time = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));
  const cells: Record<string, CalendarCell> = Object.fromEntries(Object.entries(byDay).map(([day, items]) => [day, {
    chips: items.map((m) => ({ id: m.id, text: `${time(m.starts_at)} ${m.title}`, className: categories[m.category].color })),
    count: items.length,
    label: plural(items.length),
  }]));

  return (
    <CalendarGrid
      today={today} lastDay={lastDay} cells={cells}
      renderDay={(day, next, select) => byDay[day]?.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {byDay[day].map((meetup) => <MeetupCard key={meetup.id} meetup={meetup} viewerId={viewerId} />)}
        </div>
      ) : <EmptyDay next={next} nextCount={next ? byDay[next]?.length : undefined} onNext={select} />}
    />
  );
}
