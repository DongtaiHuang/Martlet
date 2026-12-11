"use client";

import { CalendarPlus } from "lucide-react";
import { googleCalendarUrl, meetupIcs } from "@/lib/calendar";

type Props = {
  meetup: { id: string; title: string; description?: string | null; location_name: string; starts_at: string; duration_minutes?: number | null; ends_at?: string | null };
};

const linkClass = "inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-ink hover:underline focus-visible:outline-2 focus-visible:outline-focus";

/** Google Calendar link and an .ics download (Apple Calendar, Outlook), built in the browser. */
export function AddToCalendar({ meetup }: Props) {
  const pageUrl = () => `${window.location.origin}/meetups/${encodeURIComponent(meetup.id)}`;

  function downloadIcs() {
    const blob = new Blob([meetupIcs(meetup, pageUrl())], { type: "text/calendar;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href, download: "martlet-meetup.ics" });
    a.click();
    URL.revokeObjectURL(href);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4">
      <span className="inline-flex items-center gap-1 text-sm text-ink-muted"><CalendarPlus aria-hidden="true" size={15} /> Add to calendar:</span>
      <a className={linkClass} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.currentTarget.href = googleCalendarUrl(meetup, pageUrl()); }} href="https://calendar.google.com/calendar/">Google</a>
      <button type="button" className={linkClass} onClick={downloadIcs}>Apple / Outlook (.ics)</button>
    </div>
  );
}
