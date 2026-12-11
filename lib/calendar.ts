// "Add to calendar" for a meetup: an .ics file (RFC 5545) and a Google Calendar link.
// Built in the browser from data the page already has. Pure, so node --test can import it.
import { endsAtMs } from "./meetup-window.ts";

type CalendarMeetup = {
  id: string; title: string; description?: string | null; location_name: string;
  starts_at: string; duration_minutes?: number | null; ends_at?: string | null;
};

/** 2026-12-12T15:00:00Z → 20261212T150000Z */
const utc = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const escapeText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Folds a content line at 75 octets without splitting a character (RFC 5545 §3.1). */
function fold(line: string): string {
  const out: string[] = [];
  let cur = "", size = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (size + n > 75) { out.push(cur); cur = " "; size = 1; }
    cur += ch; size += n;
  }
  out.push(cur);
  return out.join("\r\n");
}

const details = (m: CalendarMeetup, url: string) => [m.description?.trim(), url].filter(Boolean).join("\n\n");

export function meetupIcs(m: CalendarMeetup, url: string, now = new Date()): string {
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Martlet//Meetups//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${m.id}@martlet`,
    `DTSTAMP:${utc(now.getTime())}`,
    `DTSTART:${utc(Date.parse(m.starts_at))}`,
    `DTEND:${utc(endsAtMs(m))}`,
    `SUMMARY:${escapeText(m.title)}`,
    `DESCRIPTION:${escapeText(details(m, url))}`,
    `LOCATION:${escapeText(m.location_name)}`,
    `URL:${url}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function googleCalendarUrl(m: CalendarMeetup, url: string): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: m.title,
    dates: `${utc(Date.parse(m.starts_at))}/${utc(endsAtMs(m))}`,
    details: details(m, url),
    location: m.location_name,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
