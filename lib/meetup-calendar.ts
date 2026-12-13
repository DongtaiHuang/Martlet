// Date maths for the feed's calendar view. Calendar days are "YYYY-MM-DD" strings; arithmetic on
// them uses UTC so it never shifts with the viewer's daylight-saving changes.

export type FeedLayout = "list" | "calendar";
export type Month = { year: number; month: number }; // month: 1–12

/** The feed's layout from the URL (?layout=calendar); anything else is the list. */
export function feedLayout(value: string | string[] | undefined): FeedLayout {
  return (Array.isArray(value) ? value[0] : value) === "calendar" ? "calendar" : "list";
}

/** The calendar day of an instant in a time zone. */
export function dayKey(ms: number, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);
}

const toKey = (d: Date) => d.toISOString().slice(0, 10);
const fromKey = (key: string) => new Date(`${key}T00:00:00Z`);

export function addDays(key: string, days: number): string {
  const d = fromKey(key);
  d.setUTCDate(d.getUTCDate() + days);
  return toKey(d);
}

export const monthOf = (key: string): Month => ({ year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) });

export function shiftMonth({ year, month }: Month, delta: number): Month {
  const i = year * 12 + (month - 1) + delta;
  return { year: Math.floor(i / 12), month: (i % 12) + 1 };
}

/** Sunday-first weeks covering the month, padded with the neighbouring months' days. */
export function monthWeeks({ year, month }: Month): string[][] {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const start = toKey(new Date(Date.UTC(year, month - 1, 1 - first.getUTCDay())));
  const count = Math.ceil((first.getUTCDay() + days) / 7);
  return Array.from({ length: count }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));
}

/** Meetups by the local day they start on, each day's earliest first. */
export function groupByDay<M extends { starts_at: string }>(meetups: M[], timeZone: string): Record<string, M[]> {
  const days: Record<string, M[]> = {};
  for (const m of [...meetups].sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at))) {
    (days[dayKey(Date.parse(m.starts_at), timeZone)] ??= []).push(m);
  }
  return days;
}
