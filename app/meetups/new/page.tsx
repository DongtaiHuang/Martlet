import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MeetupForm } from "@/components/forms/MeetupForm";
import { getMeetupViewer } from "@/components/forms/meetup-viewer";
import { MartletNav } from "@/components/layout/MartletNav";
import { listMyCourses } from "@/lib/courses";
import { MEETUP_CATEGORIES, type MeetupCategory } from "@/lib/meetup-categories";
import { getDataMode } from "@/lib/supabase/env";
import { listPlaces } from "@/lib/places";
import { listGroups } from "@/lib/groups";
import { PLACE_PREFIX } from "@/lib/meetup-form";

export const dynamic = "force-dynamic";

export default async function CreateMeetupPage({ searchParams }: { searchParams: Promise<{ title?: string | string[]; category?: string | string[]; place?: string | string[]; group?: string | string[] }> }) {
  // Optional pre-fill, e.g. "Host it as a meetup" on a Campus Board skill post (issue #118).
  // ?place=<id> comes from "Host a meetup here" on a place page (ADR 0055).
  const { title, category, place, group } = await searchParams;
  const presetTitle = typeof title === "string" ? title.trim().slice(0, 80) : undefined;
  const presetCategory = typeof category === "string" && (MEETUP_CATEGORIES as readonly string[]).includes(category) ? [category as MeetupCategory] : undefined;
  const viewer = await getMeetupViewer();
  const isMockMode = getDataMode() === "mock";
  // Quick picks for the course field; if courses aren't set up, the search box still shows.
  const [myCourses, places, myGroups] = await Promise.all([
    viewer ? listMyCourses().catch(() => []) : Promise.resolve([]),
    listPlaces(),
    viewer ? listGroups().then((g) => g.mine.map(({ id, name }) => ({ id, name }))).catch(() => []) : Promise.resolve([]),
  ]);
  // ?group=<id> comes from "Host a meetup" on a group page; only groups you're in are offered.
  const presetGroup = typeof group === "string" && myGroups.some((g) => g.id === group) ? group : undefined;
  const presetPlace = typeof place === "string" && places.some((p) => p.id === place) ? `${PLACE_PREFIX}${place}` : undefined;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-3xl px-4 py-7 sm:px-8 sm:py-12">
        <Link href="/meetups" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><ArrowLeft aria-hidden="true" size={16} /> Back to feed</Link>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Create a meetup</h1>
        <p className="mt-2 text-ink-muted">Pick a time and a place: a McGill building, a spot from Places (tap it on the map), or describe where to meet.</p>
        {!viewer && (
          <div className="mt-5 rounded-xl border border-warn-line bg-warn-soft px-4 py-3 text-sm text-warn-ink">
            {isMockMode ? (
              <p>Demo mode: the form is available to preview, but publishing needs a configured Supabase project. Ask your team to follow <code>docs/SUPABASE_SETUP.md</code>, then restart the app.</p>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <p className="flex-1">Sign in to publish your meetup.</p>
                <Link href="/login?next=%2Fmeetups%2Fnew" className="rounded-lg bg-brand px-3 py-2 font-semibold text-on-brand hover:bg-brand-hover">Sign in</Link>
                <Link href="/signup?next=%2Fmeetups%2Fnew" className="font-semibold text-brand-ink underline">Create account</Link>
              </div>
            )}
          </div>
        )}
        <div className="mt-5"><MeetupForm myCourses={myCourses} places={places} myGroups={myGroups} preset={{ title: presetTitle || undefined, categories: presetCategory, location: presetPlace, group: presetGroup }} /></div>
      </main>
    </div>
  );
}
