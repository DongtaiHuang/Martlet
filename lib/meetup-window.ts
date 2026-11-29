// When a meetup is on (ADR 0060): it starts at `starts_at` and lasts `duration_minutes`
// (1 hour for meetups made before durations existed). Students can join until it ends.
// Pure, so node --test can import it.

export const DEFAULT_DURATION = 60;
export const DURATION_OPTIONS = [30, 60, 90, 120, 180, 240, 360, 480, 720] as const;
export const isDuration = (value: unknown): value is number => DURATION_OPTIONS.includes(value as (typeof DURATION_OPTIONS)[number]);

type Timed = { starts_at: string; duration_minutes?: number | null; ends_at?: string | null };

/** When the meetup ends, in ms since the epoch. */
export function endsAtMs(m: Timed): number {
  if (m.ends_at) return Date.parse(m.ends_at);
  return Date.parse(m.starts_at) + (m.duration_minutes ?? DEFAULT_DURATION) * 60_000;
}

export type MeetupPhase = "upcoming" | "ongoing" | "ended";

export function meetupPhase(m: Timed, now = Date.now()): MeetupPhase {
  if (now < Date.parse(m.starts_at)) return "upcoming";
  return now < endsAtMs(m) ? "ongoing" : "ended";
}

/** "30 min", "1 h", "1 h 30", "12 h". */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}
