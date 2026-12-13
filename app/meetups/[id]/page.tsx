import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, GraduationCap, Lock, MapPin, Pencil, UserRound, UsersRound } from "lucide-react";
import { MeetupCategoryBadge } from "@/components/feed/MeetupCategoryBadge";
import { CancelMeetupForm } from "@/components/forms/CancelMeetupForm";
import { LocationPreview } from "@/components/forms/LocationPreview";
import { getMeetupViewer } from "@/components/forms/meetup-viewer";
import { MartletNav } from "@/components/layout/MartletNav";
import { exploreMeetupHref } from "@/components/map/explore-link";
import { MeetupLocationMap } from "@/components/map/MeetupLocationMap";
import { AddToCalendar } from "@/components/meetups/AddToCalendar";
import { MeetupAlbumSection } from "@/components/meetups/MeetupAlbumSection";
import { FlapButton } from "@/components/social/FlapButton";
import { PeckButton } from "@/components/social/PeckButton";
import { findCampusLocationForMeetup } from "@/lib/locations";
import { hasMeetupCoordinates, UNMAPPED_LOCATION_NOTE } from "@/lib/meetup-location";
import { getMeetup } from "@/lib/meetups";
import { endsAtMs, formatDuration, meetupPhase } from "@/lib/meetup-window";
import { liveStatusMatters } from "@/lib/stm";
import { getPlace } from "@/lib/places";
import { PLACE_KIND_INFO } from "@/lib/place-kinds";
import { MeetupReactions } from "./MeetupReactions";
import { MeetupWeather } from "@/components/weather/MeetupWeather";
import { NearestMetro } from "@/components/transit/NearestMetro";
import { MeetupStartTime } from "./MeetupStartTime";

export const dynamic = "force-dynamic";

async function loadMeetup(id: string) {
  const meetup = await getMeetup(id);
  if (!meetup) notFound();
  const viewer = await getMeetupViewer();
  const cancelled = meetup.status === "cancelled";
  // ADR 0060: upcoming before the start, then happening now until it ends.
  const phase = meetupPhase(meetup);
  const expired = phase === "ended";
  const upcoming = !cancelled && phase === "upcoming";
  const ongoing = !cancelled && phase === "ongoing";
  const isHost = viewer === meetup.host_id;
  return { meetup, cancelled, expired, upcoming, ongoing, isHost, canCancel: upcoming && isHost, canReact: (upcoming || ongoing) && viewer !== null };
}

export default async function MeetupDetailsPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ updated?: string }> }) {
  const { updated } = await searchParams;
  const { id } = await params;
  const { meetup, cancelled, expired, upcoming, ongoing, isHost, canCancel, canReact } = await loadMeetup(id);
  // Campus locations show their photo next to the map, like the create/edit form.
  const campusLocation = findCampusLocationForMeetup(meetup);
  // At a place (ADR 0055): its pixel badge on the map and a link to it.
  const place = meetup.place_id ? await getPlace(meetup.place_id) : null;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-3xl px-4 py-7 sm:px-8 sm:py-12">
        <Link href="/meetups" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><ArrowLeft aria-hidden="true" size={16} /> Back to feed</Link>
        {updated === "1" && (
          <p role="status" className="mt-3 flex items-center gap-2 rounded-xl border border-ok-line bg-ok-soft px-4 py-3 text-sm font-semibold text-ok-ink">
            <CheckCircle2 aria-hidden="true" size={17} /> Changes saved. People who are going were notified if the time or place changed.
          </p>
        )}
        <article className="mt-3 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap gap-2">
            {meetup.categories.map((category) => <MeetupCategoryBadge key={category} category={category} />)}
            {meetup.group && <Link href={`/groups/${meetup.group.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink-soft hover:underline"><UsersRound aria-hidden="true" size={15} /> {meetup.group.name}</Link>}
            {meetup.visibility === "members" && <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink-soft"><Lock aria-hidden="true" size={15} /> Members only</span>}
            {meetup.course_code && <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-red-950 ring-1 ring-red-200"><GraduationCap aria-hidden="true" size={15} /> {meetup.course_code}</span>}
            {cancelled && <span className="rounded-full bg-brand-muted px-3 py-1 text-xs font-semibold text-brand-ink-strong">Cancelled</span>}
            {!cancelled && expired && <span className="rounded-full bg-line px-3 py-1 text-xs font-semibold text-ink-soft">Past meetup</span>}
            {ongoing && <span className="rounded-full bg-ok-soft px-3 py-1 text-xs font-bold text-ok-ink ring-1 ring-ok-line">● Happening now: you can still join</span>}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight [overflow-wrap:anywhere] sm:text-4xl">{meetup.title}</h1>
          {cancelled && <p className="mt-3 text-sm text-brand-ink-strong">The host cancelled this meetup.</p>}
          {!cancelled && expired && <p className="mt-3 text-sm text-ink-muted">This meetup has ended.</p>}
          <dl className="mt-5 grid gap-4 rounded-xl bg-canvas p-4 [overflow-wrap:anywhere]">
            <div><dt className="relative pl-7 text-sm font-bold"><UserRound aria-hidden="true" size={18} className="absolute top-0 left-0 text-brand-ink" />Host</dt><dd className="pl-7 text-sm text-ink-2">{meetup.host_display_name}</dd></div>
            <div><dt className="relative pl-7 text-sm font-bold"><CalendarDays aria-hidden="true" size={18} className="absolute top-0 left-0 text-brand-ink" />Starts</dt><dd className="pl-7 text-sm text-ink-2"><MeetupStartTime startsAt={meetup.starts_at} /> · lasts {formatDuration(meetup.duration_minutes ?? 60)}</dd></div>
            {(upcoming || ongoing) && <div className="-mt-2 pl-7"><AddToCalendar meetup={meetup} /></div>}
            {/* Campus forecast for the start time (issue #138); nothing past the 7-day forecast. */}
            {upcoming && <Suspense fallback={null}><MeetupWeather startsAt={meetup.starts_at} /></Suspense>}
            <div><dt className="relative pl-7 text-sm font-bold"><MapPin aria-hidden="true" size={18} className="absolute top-0 left-0 text-brand-ink" />Meetup location</dt><dd className="pl-7 text-sm text-ink-2">
              {/* Explore only lists upcoming meetups, so only link to it while this one is upcoming. */}
              {upcoming && hasMeetupCoordinates(meetup) ? (
                <Link href={exploreMeetupHref(meetup.id)} className="font-semibold text-brand-ink underline decoration-brand-line underline-offset-2 hover:decoration-brand-ink focus-visible:outline-2 focus-visible:outline-focus">
                  {meetup.location_name}<span className="sr-only">, view on the meetup map</span>
                </Link>
              ) : meetup.location_name}
              {hasMeetupCoordinates(meetup) && <NearestMetro latitude={meetup.latitude} longitude={meetup.longitude} live={!cancelled && liveStatusMatters(Date.parse(meetup.starts_at), endsAtMs(meetup))} className="mt-1" />}
            </dd></div>
          </dl>
          {hasMeetupCoordinates(meetup) ? <section aria-label="Meetup map" className="mt-4">
            {/* "Show me and <place>" frames you and the spot; your position stays in the browser (ADR 0008). */}
            {campusLocation ? (
              <LocationPreview location={campusLocation} category={meetup.category} showMeAndPlace />
            ) : (
              <MeetupLocationMap
                category={meetup.category}
                placeKind={place?.kind}
                locationName={meetup.location_name}
                latitude={meetup.latitude}
                longitude={meetup.longitude}
                showMeAndPlace
              />
            )}
            {place && (
              <Link href={`/places/${encodeURIComponent(place.id)}`} className="mt-2 mr-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-ink hover:underline focus-visible:outline-2 focus-visible:outline-focus">
                About {place.name} ({PLACE_KIND_INFO[place.kind].label.toLowerCase()}) →
              </Link>
            )}
            {upcoming && (
              <Link href={exploreMeetupHref(meetup.id)} className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-ink hover:underline focus-visible:outline-2 focus-visible:outline-focus">
                <MapPin aria-hidden="true" size={15} /> See nearby meetups on the meetup map
              </Link>
            )}
          </section> : <p className="mt-4 text-sm text-ink-muted">{UNMAPPED_LOCATION_NOTE}</p>}
          {meetup.description && (
            <section aria-labelledby="description-heading" className="mt-6">
              <h2 id="description-heading" className="text-lg font-bold">About this meetup</h2>
              <p className="mt-1 leading-7 whitespace-pre-wrap text-ink-2 [overflow-wrap:anywhere]">{meetup.description}</p>
            </section>
          )}
          {/* Developer 4's Peck/Flap controls. The host is already counted as going and RLS rejects host pecks. */}
          <MeetupReactions
            meetup={meetup}
            canReact={canReact}
            actions={
              <div className="flex flex-wrap gap-2">
                <PeckButton meetupId={meetup.id} active={meetup.has_pecked} count={meetup.attendee_count} disabled={isHost} startsAt={meetup.starts_at} />
                <FlapButton meetupId={meetup.id} active={meetup.has_flapped} count={meetup.flap_count} />
              </div>
            }
          />
          {!cancelled && <Suspense fallback={null}><MeetupAlbumSection meetup={meetup} /></Suspense>}
          {canCancel && (
            <div className="mt-6 flex flex-wrap items-start gap-3">
              <Link href={`/meetups/${encodeURIComponent(meetup.id)}/edit`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 text-sm font-bold text-ink hover:border-brand focus-visible:outline-2 focus-visible:outline-focus">
                <Pencil aria-hidden="true" size={16} /> Edit meetup
              </Link>
              <CancelMeetupForm meetupId={meetup.id} />
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
