import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MartletNav } from "@/components/layout/MartletNav";
import { STUDY_ROOM_RULES, STUDY_ROOM_SITE, STUDY_ROOMS } from "@/lib/study-rooms";

export const metadata: Metadata = { title: "Study rooms · McGill Martlet" };

// Booking stays on McGill's site (ADR 0070); links and rules live in lib/study-rooms.ts.
export default function StudyRoomsPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8 sm:py-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Study rooms</h1>
        <p className="mt-2 text-ink-muted">Pick a type of room, then book it on the McGill Library site. Martlet doesn&apos;t make or hold bookings.</p>

        <ul className="mt-6 grid gap-3">
          {STUDY_ROOMS.map((room) => (
            <li key={room.path}>
              <a href={`${STUDY_ROOM_SITE}${room.path}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus">
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold">{room.title}</span>
                  <span className="block text-sm text-ink-muted">{room.body}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={18} className="shrink-0 text-brand-ink" />
                <span className="sr-only"> (opens the McGill Library booking site in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <section aria-labelledby="rules-heading" className="mt-8">
          <h2 id="rules-heading" className="text-2xl font-bold">Before you book</h2>
          <ul className="mt-3 list-disc pl-5 text-ink-2">
            {STUDY_ROOM_RULES.map((rule) => <li key={rule}>{rule}</li>)}
          </ul>
          <p className="mt-2 text-sm text-ink-muted">Group study room limits as listed in December 2026. The booking site always wins.</p>
        </section>

        <section aria-labelledby="after-heading" className="mt-8 rounded-2xl border border-line bg-surface p-4">
          <h2 id="after-heading" className="text-xl font-bold">Got a room?</h2>
          <p className="mt-1 text-sm text-ink-muted">Invite people with a study meetup. Put the room and time from your confirmation in the details.</p>
          <Link href="/meetups/new?category=study&title=Study%20room%20session" className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-brand px-4 font-semibold text-on-brand hover:bg-brand-hover">Host a study meetup</Link>
        </section>
      </main>
    </div>
  );
}
