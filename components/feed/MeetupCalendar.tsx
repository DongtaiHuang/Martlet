"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, dayKey, groupByDay, monthOf, monthWeeks, shiftMonth, type Month } from "@/lib/meetup-calendar";
import type { MeetupSummary } from "@/types/meetup";
import { categories } from "./categories";
import { MeetupCard } from "./MeetupCard";

// Same time zone as the meetup cards: the browser's, America/Toronto while rendering on the server.
const subscribe = () => () => {};
const browserTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const serverTimeZone = () => "America/Toronto";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** Months ahead the calendar goes; meetups are rarely planned further out. */
const MONTHS_AHEAD = 12;
const atNoon = (key: string) => new Date(`${key}T12:00:00Z`);
const fmt = (key: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", ...opts }).format(atNoon(key));
const monthKey = ({ year, month }: Month) => year * 12 + month;

/** Upcoming meetups on a month grid. Pick a day, or move with the arrow keys, to list
 *  its meetups below. Only upcoming meetups are shown, so earlier months are not reachable. */
export function MeetupCalendar({ meetups, viewerId = null }: { meetups: MeetupSummary[]; viewerId?: string | null }) {
  const timeZone = useSyncExternalStore(subscribe, browserTimeZone, serverTimeZone);
  const [today] = useState(() => dayKey(Date.now(), timeZone));
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState<Month>(() => monthOf(today));
  const focusSelected = useRef(false);
  const grid = useRef<HTMLTableElement>(null);
  const byDay = groupByDay(meetups, timeZone);
  const first = monthOf(today);
  const last = shiftMonth(first, MONTHS_AHEAD);

  useEffect(() => {
    if (!focusSelected.current) return;
    focusSelected.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${selected}"]`)?.focus();
  }, [selected, month]);

  function select(key: string, focus = false) {
    const m = monthOf(key);
    if (key < today || monthKey(m) > monthKey(last)) return;
    focusSelected.current = focus;
    setSelected(key);
    setMonth(m);
  }

  function goToMonth(delta: number) {
    const next = shiftMonth(month, delta);
    if (monthKey(next) < monthKey(first) || monthKey(next) > monthKey(last)) return;
    setMonth(next);
    const firstDay = `${next.year}-${String(next.month).padStart(2, "0")}-01`;
    setSelected(firstDay < today ? today : firstDay);
  }

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (step) { e.preventDefault(); select(addDays(selected, step), true); }
    else if (e.key === "PageUp" || e.key === "PageDown") { e.preventDefault(); goToMonth(e.key === "PageUp" ? -1 : 1); focusSelected.current = true; }
  }

  const dayMeetups = byDay[selected] ?? [];
  const nextDay = dayMeetups.length ? null : Object.keys(byDay).sort().find((key) => key > selected);
  // Chips are narrow: 24-hour time ("18:30") leaves room for the title.
  const time = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));
  const navButton = "inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft hover:border-brand-line disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-focus";
  const label = fmt(`${month.year}-${String(month.month).padStart(2, "0")}-01`, { month: "long", year: "numeric" });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 aria-live="polite" className="text-lg font-bold text-ink">{label}</h3>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => select(today)} className="min-h-11 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink-soft hover:border-brand-line focus-visible:outline-2 focus-visible:outline-focus">Today</button>
          <button type="button" aria-label="Previous month" disabled={monthKey(month) <= monthKey(first)} onClick={() => goToMonth(-1)} className={navButton}><ChevronLeft aria-hidden size={18} /></button>
          <button type="button" aria-label="Next month" disabled={monthKey(month) >= monthKey(last)} onClick={() => goToMonth(1)} className={navButton}><ChevronRight aria-hidden size={18} /></button>
        </div>
      </div>
      <table ref={grid} onKeyDown={onKeyDown} aria-label={`${label}. Arrow keys move between days; Page Up and Page Down change month.`} className="w-full table-fixed border-separate border-spacing-1">
        <thead>
          <tr>{WEEKDAYS.map((d) => <th key={d} scope="col" className="pb-1 text-xs font-semibold text-ink-muted">{d}</th>)}</tr>
        </thead>
        <tbody>
          {monthWeeks(month).map((week) => (
            <tr key={week[0]}>
              {week.map((key) => {
                const items = byDay[key] ?? [];
                const inMonth = monthOf(key).month === month.month;
                const past = key < today;
                const isSelected = key === selected;
                const count = items.length ? `, ${items.length} ${items.length === 1 ? "meetup" : "meetups"}` : "";
                return (
                  <td key={key} className="p-0 align-top">
                    <button
                      type="button" data-day={key} disabled={past} tabIndex={isSelected ? 0 : -1}
                      aria-pressed={isSelected} aria-current={key === today ? "date" : undefined}
                      aria-label={`${fmt(key, { weekday: "long", month: "long", day: "numeric" })}${count}`}
                      onClick={() => select(key)}
                      className={`flex h-14 w-full flex-col items-start gap-0.5 overflow-hidden rounded-lg border p-1 text-left focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus sm:h-24 sm:p-1.5 ${isSelected ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-brand-line"} ${!inMonth || past ? "opacity-50" : ""} disabled:cursor-default disabled:hover:border-line`}
                    >
                      <span className={`text-xs font-bold sm:text-sm ${key === today ? "rounded-full bg-brand px-1.5 text-on-brand" : "text-ink-soft"}`}>{Number(key.slice(8))}</span>
                      {/* Phones: a dot per meetup. Wider screens: time and title, then "+N more". */}
                      <span aria-hidden className="flex flex-wrap gap-0.5 sm:hidden">
                        {items.slice(0, 3).map((m) => <span key={m.id} className="size-1.5 rounded-full bg-brand" />)}
                      </span>
                      <span aria-hidden className="hidden w-full space-y-0.5 sm:block">
                        {items.slice(0, 2).map((m) => (
                          <span key={m.id} className={`block truncate rounded px-1 text-[11px] leading-4 font-semibold ${categories[m.category].color}`}>{time(m.starts_at)} {m.title}</span>
                        ))}
                        {items.length > 2 && <span className="block px-1 text-[11px] leading-4 text-ink-muted">+{items.length - 2} more</span>}
                      </span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <section aria-live="polite" aria-labelledby="calendar-day-heading" className="mt-5">
        <h3 id="calendar-day-heading" className="mb-3 text-base font-bold text-ink">
          {fmt(selected, { weekday: "long", month: "long", day: "numeric" })}
          {dayMeetups.length > 0 && <span className="font-medium text-ink-muted"> · {dayMeetups.length} {dayMeetups.length === 1 ? "meetup" : "meetups"}</span>}
        </h3>
        {dayMeetups.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {dayMeetups.map((meetup) => <MeetupCard key={meetup.id} meetup={meetup} viewerId={viewerId} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-5 py-6 text-center text-sm text-ink-muted">
            <CalendarDays aria-hidden className="mx-auto mb-2 text-brand-ink" />
            Nothing planned this day.
            {nextDay && (
              <button type="button" onClick={() => select(nextDay)} className="ml-1 font-bold text-brand-ink underline">
                Next: {fmt(nextDay, { weekday: "short", month: "short", day: "numeric" })} ({byDay[nextDay].length})
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
