import Link from "next/link";
import { MartletNav } from "@/components/layout/MartletNav";
import { CampusMap } from "@/components/map/CampusMap";
import { listLandmarks } from "@/lib/landmarks";
import { listMeetups } from "@/lib/meetups";
import { listPlaces } from "@/lib/places";

// Generate the sample start times relative to each request.
export const dynamic = "force-dynamic";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ meetup?: string | string[] }>;
}) {
  const [meetups, landmarks, places, { meetup }] = await Promise.all([listMeetups(), listLandmarks(), listPlaces(), searchParams]);
  // ?meetup=<id> (linked from a meetup's location) opens the map on that meetup.
  const focusId = typeof meetup === "string" ? meetup : undefined;

  return <div className="min-h-screen bg-canvas text-ink-soft"><MartletNav />
    <main className="mx-auto max-w-5xl px-5 py-9">
      <h1 className="text-3xl font-bold">Explore Montréal</h1>
      <p className="mt-2 mb-5 text-ink-muted">Meetups, landmarks and places to eat, study and hang out, on one map. Tap 📍 to see where you are.</p>
      <CampusMap meetups={meetups} focusId={focusId} landmarks={landmarks} places={places} />
      <p className="mt-3 text-xs text-ink-subtle">Tap a marker for details, or browse meetups without a map pin below.</p>
      <p className="mt-1 text-xs text-ink-subtle">Heading downtown? See the <Link href="/reso" className="font-semibold text-brand-ink underline">RÉSO map</Link> for indoor routes.</p>
      {landmarks.length > 0 && (
        <p className="mt-1 text-xs text-ink-subtle">
          Tower pins are <Link href="/landmarks" className="font-semibold text-brand-ink underline">landmarks</Link> to unlock with a photo; they grow as more photos are shared. Square badges are <Link href="/places" className="font-semibold text-brand-ink underline">places</Link>, round ones meetups. Some are off campus; zoom out to find them.
        </p>
      )}
    </main></div>;
}
