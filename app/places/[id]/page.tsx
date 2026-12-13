import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarPlus, Navigation } from "lucide-react";
import { MartletNav } from "@/components/layout/MartletNav";
import { MeetupLocationMap } from "@/components/map/MeetupLocationMap";
import { PixelSprite } from "@/components/pixel/PixelSprite";
import { FavoriteButton } from "@/components/places/FavoriteButton";
import { LocationEditor } from "@/components/moderation/LocationEditor";
import { isModerator } from "@/lib/board";
import { placePinSprite } from "@/lib/pixel/pins";
import { PLACE_KIND_INFO } from "@/lib/place-kinds";
import { getPlace } from "@/lib/places";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getDataMode } from "@/lib/supabase/env";
import { NearestMetro } from "@/components/transit/NearestMetro";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const place = await getPlace((await params).id);
  return { title: `${place?.name ?? "Place"} · McGill Martlet` };
}

export default async function PlacePage({ params }: { params: Promise<{ id: string }> }) {
  const place = await getPlace((await params).id);
  if (!place) notFound();
  const signedIn = getDataMode() === "live" && Boolean(await getCurrentUser().catch(() => null));
  // Directions open in the student's own maps app with only the destination; we never see where
  // they are (ADR 0008).
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-3xl px-4 py-7 sm:px-8 sm:py-10">
        <Link href="/places" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><ArrowLeft aria-hidden="true" size={16} /> Places</Link>
        <article className="mt-3 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <PixelSprite sprite={placePinSprite(place.kind)} className="h-14 w-auto shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink-muted">{PLACE_KIND_INFO[place.kind].label}</p>
              <h1 className="text-3xl font-extrabold tracking-tight [overflow-wrap:anywhere] sm:text-4xl">{place.name}</h1>
              {place.address && <p className="mt-1 text-ink-muted">{place.address}</p>}
              <NearestMetro latitude={place.latitude} longitude={place.longitude} live className="mt-2" />
            </div>
          </div>
          {place.description && <p className="mt-4 text-ink-2">{place.description}</p>}
          <div className="mt-5 flex flex-wrap gap-2">
            {signedIn && <FavoriteButton id={place.id} name={place.name} initial={place.favorite} />}
            <Link href={`/meetups/new?place=${encodeURIComponent(place.id)}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              <CalendarPlus aria-hidden="true" size={16} /> Host a meetup here
            </Link>
            <a href={directions} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line-strong px-4 text-sm font-bold text-ink-2 hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              <Navigation aria-hidden="true" size={16} /> Directions <span className="sr-only">(opens your maps app)</span>
            </a>
          </div>
          <section aria-label="Where it is" className="mt-5">
            <MeetupLocationMap placeKind={place.kind} locationName={place.name} latitude={place.latitude} longitude={place.longitude} showMeAndPlace />
          </section>
          {signedIn && (await isModerator().catch(() => false)) && (
            <LocationEditor type="place" initial={{
              id: place.id, name: place.name, kind: place.kind, description: place.description, address: place.address,
              latitude: place.latitude, longitude: place.longitude,
            }} />
          )}
        </article>
      </main>
    </div>
  );
}
