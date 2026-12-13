"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, monthOf, monthWeeks, shiftMonth, type Month } from "@/lib/meetup-calendar";

/** What a day cell shows: up to two chips ("18:30 Title"), "+N more", and a count for screen readers. */
export type CalendarCell = { chips: { id: string; text: string; className: string }[]; count: number; label: string };

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const atNoon = (key: string) => new Date(`${key}T12:00:00Z`);
export const formatDay = (key: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", ...opts }).format(atNoon(key));
const monthIndex = ({ year, month }: Month) => year * 12 + month;
const firstOf = ({ year, month }: Month) => `${year}-${String(month).padStart(2, "0")}-01`;

/** A Sunday-first month grid from `today` to `lastDay`. Pick a day, or move with the arrow keys
 *  (Page Up / Page Down for months), and `renderDay` shows that day's items below the grid. */
export function CalendarGrid({ today, lastDay, cells, renderDay }: {
  today: string; lastDay: string; cells: Record<string, CalendarCell>;
  /** The selected day's list. `next` is the next day with items, for an empty day's "Next:" link. */
  renderDay: (day: string, next: string | null, select: (day: string) => void) => ReactNode;
}) {
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState<Month>(() => monthOf(today));
  const grid = useRef<HTMLTableElement>(null);
  const first = monthOf(today), last = monthOf(lastDay);
  const inRange = (key: string) => key >= today && key <= lastDay;

  function select(key: string) {
    if (!inRange(key)) return false;
    setSelected(key);
    setMonth(monthOf(key));
    return true;
  }

  /** Keyboard moves keep focus on the selected day, once React has drawn it. */
  const focusDay = (key: string) => requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${key}"]`)?.focus());

  function goToMonth(delta: number) {
    const next = shiftMonth(month, delta);
    if (monthIndex(next) < monthIndex(first) || monthIndex(next) > monthIndex(last)) return null;
    const day = firstOf(next) < today ? today : firstOf(next);
    setMonth(next);
    setSelected(day);
    return day;
  }

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (step) {
      e.preventDefault();
      const day = addDays(selected, step);
      if (select(day)) focusDay(day);
    } else if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      const day = goToMonth(e.key === "PageUp" ? -1 : 1);
      if (day) focusDay(day);
    }
  }

  const next = Object.keys(cells).sort().find((key) => key > selected && cells[key].count > 0 && inRange(key)) ?? null;
  const navButton = "inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft hover:border-brand-line disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-focus";
  const label = formatDay(firstOf(month), { month: "long", year: "numeric" });

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 aria-live="polite" className="text-lg font-bold text-ink">{label}</h3>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => select(today)} className="min-h-11 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink-soft hover:border-brand-line focus-visible:outline-2 focus-visible:outline-focus">Today</button>
          <button type="button" aria-label="Previous month" disabled={monthIndex(month) <= monthIndex(first)} onClick={() => goToMonth(-1)} className={navButton}><ChevronLeft aria-hidden size={18} /></button>
          <button type="button" aria-label="Next month" disabled={monthIndex(month) >= monthIndex(last)} onClick={() => goToMonth(1)} className={navButton}><ChevronRight aria-hidden size={18} /></button>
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
                const cell = cells[key];
                const chips = cell?.chips ?? [];
                const off = !inRange(key);
                const isSelected = key === selected;
                return (
                  <td key={key} className="p-0 align-top">
                    <button
                      type="button" data-day={key} disabled={off} tabIndex={isSelected ? 0 : -1}
                      aria-pressed={isSelected} aria-current={key === today ? "date" : undefined}
                      aria-label={`${formatDay(key, { weekday: "long", month: "long", day: "numeric" })}${cell?.label ? `, ${cell.label}` : ""}`}
                      onClick={() => select(key)}
                      className={`flex h-14 w-full flex-col items-start gap-0.5 overflow-hidden rounded-lg border p-1 text-left focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus sm:h-24 sm:p-1.5 ${isSelected ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-brand-line"} ${monthOf(key).month !== month.month || off ? "opacity-50" : ""} disabled:cursor-default disabled:hover:border-line`}
                    >
                      <span className={`text-xs font-bold sm:text-sm ${key === today ? "rounded-full bg-brand px-1.5 text-on-brand" : "text-ink-soft"}`}>{Number(key.slice(8))}</span>
                      {/* Phones: a dot per item. Wider screens: two chips, then "+N more". */}
                      <span aria-hidden className="flex flex-wrap gap-0.5 sm:hidden">
                        {chips.slice(0, 3).map((c) => <span key={c.id} className="size-1.5 rounded-full bg-brand" />)}
                      </span>
                      <span aria-hidden className="hidden w-full space-y-0.5 sm:block">
                        {chips.slice(0, 2).map((c) => <span key={c.id} className={`block truncate rounded px-1 text-[11px] leading-4 font-semibold ${c.className}`}>{c.text}</span>)}
                        {chips.length > 2 && <span className="block px-1 text-[11px] leading-4 text-ink-muted">+{chips.length - 2} more</span>}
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
          {formatDay(selected, { weekday: "long", month: "long", day: "numeric" })}
          {cells[selected]?.label && <span className="font-medium text-ink-muted"> · {cells[selected].label}</span>}
        </h3>
        {renderDay(selected, next, (day) => { select(day); })}
      </section>
    </div>
  );
}

/** "Nothing planned this day. Next: Mon, Dec 15 (3)" for an empty day. */
export function EmptyDay({ next, nextCount, onNext, children = "Nothing planned this day." }: { next: string | null; nextCount?: number; onNext: (day: string) => void; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-5 py-6 text-center text-sm text-ink-muted">
      {children}
      {next && (
        <button type="button" onClick={() => onNext(next)} className="ml-1 font-bold text-brand-ink underline">
          Next: {formatDay(next, { weekday: "short", month: "short", day: "numeric" })}{nextCount ? ` (${nextCount})` : ""}
        </button>
      )}
    </div>
  );
}
