"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LngLatBounds, Map, Marker, Popup } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { MeetupCategory, MeetupSummary } from "@/types/meetup";
import { filterMeetupsByCategory } from "@/lib/meetup-categories";
import type { LandmarkSummary } from "@/types/landmark";
import { PUBLIC_VENUES } from "@/lib/public-venues";
import { categories, categoryValues } from "@/components/feed/categories";
import { landmarkMarker, landmarkPopupContent } from "./landmark-markers";
import { meetupMarker, placeMarker, placePopupContent } from "./pixel-markers";
import type { Place } from "@/lib/places";
import { PLACE_KINDS, PLACE_KIND_INFO, type PlaceKind } from "@/lib/place-kinds";
import { openedLandmark, watchMapAngle } from "./map-achievements";
import { POPUP_MAX_WIDTH, buildPopup } from "./popup-content";
import { CAMPUS_CENTER, CAMPUS_MAP_FRAME, MARKER_COLORS, createCampusMap } from "./map-config";
import { useMapColorMode } from "./map-mode";
import { hasMeetupCoordinates } from "@/lib/meetup-location";
import Link from "next/link";
import { hasGoogleMaps } from "@/lib/google-maps";
import { GoogleOverviewMap } from "./GoogleOverviewMap";
import { setBixiVisible, setMetroVisible } from "./transit-layers";
import { MAX_PICKED, nearbyRoutes, onRoutePicked, setAllRoutesVisible, setBusesVisible, setPickedRoutes } from "./bus-layers";
import { BusRouteFilter } from "./BusRouteFilter";

const FOCUS_ZOOM = 17;

function popupContent(meetup: MeetupSummary, onOpen: (href: string) => void) {
  return buildPopup({
    seed: `meetup:${meetup.id}`,
    tag: meetup.categories.map((category) => categories[category].label).join(" · "),
    title: meetup.title,
    body: meetup.location_name,
    meta: [
      new Date(meetup.starts_at).toLocaleString("en-CA", { weekday: "short", hour: "numeric", minute: "2-digit" }),
      `${meetup.attendee_count} going · ${meetup.flap_count} flaps`,
    ],
    cta: { label: "View meetup →", href: `/meetups/${encodeURIComponent(meetup.id)}` },
    onOpen,
  });
}

const NO_LANDMARKS: LandmarkSummary[] = [];
const NO_PLACES: Place[] = [];

/**
 * `focusId` (from /explore?meetup=<id>) centres the map on that meetup and opens its popup once.
 * `landmarks` (ADR 0009) are shown as tower pins, independent of the category filter.
 */
export function CampusMap({ meetups, focusId, landmarks = NO_LANDMARKS, places = NO_PLACES }: {
  meetups: MeetupSummary[];
  focusId?: string;
  landmarks?: LandmarkSummary[];
  /** Places (ADR 0054): food, cafés, parks, museums and activity spots, as pixel badges. */
  places?: Place[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  useMapColorMode(mapRef);
  const markersRef = useRef(new globalThis.Map<string, Marker>());
  const router = useRouter();
  const [active, setActive] = useState<MeetupCategory | "all">("all");
  const [layer, setLayer] = useState<"all" | "meetups" | "landmarks" | "places">("all");
  const [placeKind, setPlaceKind] = useState<PlaceKind | "all">("all");
  // Getting around (MapLibre only): metro lines and BIXI stations, off by default.
  const [metroOn, setMetroOn] = useState(false);
  const [bixiOn, setBixiOn] = useState(false);
  const [bixiMissing, setBixiMissing] = useState(false);
  const [busesOn, setBusesOn] = useState(false);
  const [busesMissing, setBusesMissing] = useState(false);
  const [busRoutes, setBusRoutes] = useState<string[]>([]);
  const [busesNearby, setBusesNearby] = useState<string[]>([]);
  const [allPaths, setAllPaths] = useState(false);
  const [allPathsMissing, setAllPathsMissing] = useState(false);
  const showMeetups = layer === "all" || layer === "meetups";
  // Kind chips only appear on the Places layer, and only for kinds that have a place.
  const showPlaceKinds = layer === "places";
  const presentKinds = useMemo(() => new Set(places.map((p) => p.kind)), [places]);

  const visible = useMemo(() => {
    if (!showMeetups) return [];
    return filterMeetupsByCategory(meetups, active);
  }, [meetups, active, showMeetups]);
  const shownLandmarks = useMemo(() => (layer === "all" || layer === "landmarks" ? landmarks : NO_LANDMARKS), [landmarks, layer]);
  const shownPlaces = useMemo(() => {
    if (layer === "places") return placeKind === "all" ? places : places.filter((p) => p.kind === placeKind);
    return layer === "all" ? places : NO_PLACES;
  }, [places, layer, placeKind]);
  const mapped = useMemo(() => visible.filter(hasMeetupCoordinates), [visible]);
  const unmapped = visible.filter((meetup) => !hasMeetupCoordinates(meetup));
  const googlePins = useMemo(() => hasGoogleMaps ? [
    ...mapped.map((meetup) => ({
      id: meetup.id, title: meetup.title, latitude: meetup.latitude, longitude: meetup.longitude,
      color: MARKER_COLORS[meetup.category],
      content: () => popupContent(meetup, (href) => router.push(href)),
    })),
    ...shownLandmarks.map((landmark) => ({
      id: landmark.id, title: landmark.name, latitude: landmark.latitude, longitude: landmark.longitude,
      color: landmark.unlocked ? "#166534" : "#57534e",
      content: () => {
        openedLandmark(landmark, landmarks.length);
        return landmarkPopupContent(landmark, (href) => router.push(href));
      },
    })),
    ...shownPlaces.map((place) => ({
      id: `place:${place.id}`, title: place.name, latitude: place.latitude, longitude: place.longitude,
      color: PLACE_KIND_INFO[place.kind].color,
      content: () => placePopupContent(place, (href) => router.push(href)),
    })),
  ] : [], [mapped, shownLandmarks, shownPlaces, landmarks.length, router]);
  const present = useMemo(() => new Set(meetups.flatMap((m) => m.categories)), [meetups]);
  // The Explore map only lists upcoming meetups, so a cancelled/past/unknown id won't be found.
  const focusMissing = Boolean(focusId) && !meetups.some((m) => m.id === focusId);

  useEffect(() => {
    if (!ref.current) return;
    const map = createCampusMap(ref.current);
    watchMapAngle(map);
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const byId = markersRef.current;
    const markers = mapped.map((meetup) => {
      // A round pixel badge for the meetup's category (ADR 0054).
      const { element, height } = meetupMarker(meetup.category, MARKER_COLORS[meetup.category], `${meetup.title} at ${meetup.location_name}`);
      const marker = new Marker({ element, anchor: "bottom" })
        .setLngLat([meetup.longitude, meetup.latitude])
        .setPopup(new Popup({ offset: height + 2, maxWidth: POPUP_MAX_WIDTH }).setDOMContent(popupContent(meetup, (href) => router.push(href))))
        .addTo(map);
      byId.set(meetup.id, marker);
      return marker;
    });
    return () => { markers.forEach((m) => m.remove()); byId.clear(); };
  }, [mapped, router]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const markers = shownLandmarks.map((landmark) => {
      const { element, height } = landmarkMarker(landmark, 1.75);
      const popup = new Popup({ offset: height + 4, maxWidth: POPUP_MAX_WIDTH })
        .setDOMContent(landmarkPopupContent(landmark, (href) => router.push(href)));
      popup.on("open", () => openedLandmark(landmark, landmarks.length));
      return new Marker({ element, anchor: "bottom" })
        .setLngLat([landmark.longitude, landmark.latitude])
        .setPopup(popup)
        .addTo(map);
    });
    return () => markers.forEach((m) => m.remove());
  }, [shownLandmarks, landmarks.length, router]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const markers = shownPlaces.map((place) => {
      const { element, height } = placeMarker(place);
      return new Marker({ element, anchor: "bottom" })
        .setLngLat([place.longitude, place.latitude])
        .setPopup(new Popup({ offset: height + 2, maxWidth: POPUP_MAX_WIDTH }).setDOMContent(placePopupContent(place, (href) => router.push(href))))
        .addTo(map);
    });
    return () => markers.forEach((m) => m.remove());
  }, [shownPlaces, router]);

  useEffect(() => {
    if (mapRef.current) void setMetroVisible(mapRef.current, metroOn);
  }, [metroOn]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    let live = true;
    void setBixiVisible(map, bixiOn).then((ok) => { if (live) setBixiMissing(bixiOn && !ok); });
    return () => { live = false; };
  }, [bixiOn]);

  // Live buses refresh every 30 s while shown (the API caches for 30 s too).
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    let live = true;
    const load = () => void setBusesVisible(map, busesOn).then((buses) => {
      if (!live) return;
      setBusesMissing(busesOn && !buses.length);
      setBusesNearby(nearbyRoutes(buses));
    });
    load();
    const timer = busesOn ? window.setInterval(load, 30_000) : undefined;
    return () => { live = false; window.clearInterval(timer); };
  }, [busesOn]);

  useEffect(() => {
    if (mapRef.current) void setPickedRoutes(mapRef.current, busRoutes);
  }, [busRoutes]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    let live = true;
    onRoutePicked(map, (route) => setBusRoutes((picked) => (picked.includes(route) || picked.length >= MAX_PICKED ? picked : [...picked, route])));
    void setAllRoutesVisible(map, allPaths).then((ok) => { if (live) setAllPathsMissing(!ok); });
    return () => { live = false; };
  }, [allPaths]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || focusId) return;
    const hasPublicMeetup = meetups.some((meetup) => PUBLIC_VENUES.some((venue) =>
      meetup.location_name === venue.name && meetup.latitude === venue.latitude && meetup.longitude === venue.longitude));
    if (!hasPublicMeetup) return;
    const bounds = new LngLatBounds(CAMPUS_CENTER, CAMPUS_CENTER);
    meetups.filter(hasMeetupCoordinates).forEach(({ longitude, latitude }) => bounds.extend([longitude, latitude]));
    map.fitBounds(bounds, { padding: 40, maxZoom: FOCUS_ZOOM, duration: 0 });
  }, [meetups, focusId]);

  // Runs after the marker effect above, and only when focusId changes, so changing
  // the category filter doesn't keep re-opening the popup.
  useEffect(() => {
    const map = mapRef.current;
    const marker = focusId ? markersRef.current.get(focusId) : undefined;
    if (!map || !marker) return;
    map.jumpTo({ center: marker.getLngLat(), zoom: FOCUS_ZOOM });
    if (!marker.getPopup()?.isOpen()) marker.togglePopup();
  }, [focusId]);

  const chip = "min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-focus";
  const chipState = (on: boolean) => (on ? "border-brand bg-brand text-on-brand" : "border-line-strong bg-surface text-ink-soft hover:border-brand");

  return (
    <div>
      {focusMissing && (
        <p role="status" className="mb-4 rounded-xl border border-warn-line bg-warn-soft p-3 text-sm text-warn-ink">
          That meetup isn’t on the map anymore. It may have been cancelled or already started.
        </p>
      )}
      {(landmarks.length > 0 || places.length > 0) && (
        <div role="group" aria-label="Show on map" className="mb-3 grid w-full grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1 shadow-sm sm:inline-flex sm:w-auto">
          {([
            ["all", `All (${meetups.length + landmarks.length + places.length})`],
            ["meetups", `Meetups (${meetups.length})`],
            ["landmarks", `Landmarks (${landmarks.length})`],
            ["places", `Places (${places.length})`],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={layer === value}
              onClick={() => setLayer(value)}
              className={`min-h-11 flex-1 rounded-xl px-3 text-sm font-bold whitespace-nowrap max-[359px]:px-1.5 max-[359px]:text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:flex-none sm:px-4 ${layer === value ? "bg-brand text-on-brand shadow-sm" : "text-ink-muted hover:bg-surface-muted hover:text-ink-soft"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {showMeetups && (
        <div role="group" aria-label="Filter meetups by category" className="mb-4 flex flex-wrap gap-2">
          <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")} className={`${chip} ${chipState(active === "all")}`}>
            All categories
          </button>
          {categoryValues.filter((c) => present.has(c)).map((c) => (
            <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)} className={`${chip} ${chipState(active === c)}`}>
              {categories[c].label}
            </button>
          ))}
        </div>
      )}
      {showPlaceKinds && (
        <div role="group" aria-label="Filter places by type" className="mb-4 flex flex-wrap gap-2">
          <button type="button" aria-pressed={placeKind === "all"} onClick={() => setPlaceKind("all")} className={`${chip} ${chipState(placeKind === "all")}`}>
            All types
          </button>
          {PLACE_KINDS.filter((k) => presentKinds.has(k)).map((k) => (
            <button key={k} type="button" aria-pressed={placeKind === k} onClick={() => setPlaceKind(k)} className={`${chip} ${chipState(placeKind === k)}`}>
              {PLACE_KIND_INFO[k].plural}
            </button>
          ))}
        </div>
      )}
      {/* Keep this className constant: MapLibre adds its own classes to the container, and
          React rewriting className would remove them and break the map's positioning. */}
      {!hasGoogleMaps && (
        <div role="group" aria-label="Getting around" className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-ink-muted">Getting around:</span>
          <button type="button" aria-pressed={metroOn} onClick={() => setMetroOn((on) => !on)} className={`${chip} ${chipState(metroOn)}`}>Metro</button>
          <button type="button" aria-pressed={bixiOn} onClick={() => setBixiOn((on) => !on)} className={`${chip} ${chipState(bixiOn)}`}>BIXI bikes</button>
          <button type="button" aria-pressed={busesOn} onClick={() => setBusesOn((on) => !on)} className={`${chip} ${chipState(busesOn)}`}>Live buses</button>
          {busesMissing && <span role="status" className="text-sm text-ink-muted">Live bus positions aren&rsquo;t available right now.</span>}
          {bixiMissing && <span role="status" className="text-sm text-ink-muted">BIXI availability isn&rsquo;t available right now.</span>}
        </div>
      )}
      {!hasGoogleMaps && busesOn && (
        <BusRouteFilter picked={busRoutes} onChange={setBusRoutes} nearby={busesNearby} allPaths={allPaths} onAllPaths={setAllPaths} allMissing={allPathsMissing} />
      )}
      {hasGoogleMaps ? <GoogleOverviewMap pins={googlePins} focusId={focusId} className={CAMPUS_MAP_FRAME} /> : (
        <div ref={ref} aria-label="Map of McGill meetups and landmarks" className={CAMPUS_MAP_FRAME} />
      )}
      {unmapped.length > 0 && (
        <section aria-labelledby="unmapped-meetups" className="mt-5">
          <h2 id="unmapped-meetups" className="text-lg font-bold">Meetups without a map pin</h2>
          <ul className="mt-2 grid gap-2">
            {unmapped.map((meetup) => (
              <li key={meetup.id} className={`rounded-xl border border-line bg-surface px-4 py-2 [overflow-wrap:anywhere] ${focusId === meetup.id ? "ring-2 ring-brand" : ""}`}>
                <Link href={`/meetups/${encodeURIComponent(meetup.id)}`} className="inline-flex min-h-11 items-center font-semibold text-brand-ink underline">{meetup.title}</Link>
                <p className="text-sm text-ink-muted">{meetup.location_name}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {showMeetups && visible.length === 0 && <p className="mt-3 text-sm text-ink-muted">No upcoming meetups in this category.</p>}
    </div>
  );
}
