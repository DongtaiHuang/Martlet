"use client";

import { useEffect, useRef } from "react";
import { Map, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { createCampusMap } from "@/components/map/map-config";
import { earn } from "@/components/achievements/earn";
import { campusMarker, placeMarker } from "@/components/map/pixel-markers";
import { CAMPUS_LOCATIONS } from "@/lib/locations";
import { PLACE_PREFIX } from "@/lib/meetup-form";
import type { PlaceKind } from "@/lib/place-kinds";

/** Marks the chosen badge: bigger, with a gold glow, and pressed for screen readers. */
function highlight(el: HTMLElement, on: boolean) {
  el.style.filter = on ? "drop-shadow(0 0 4px #f5c84c) drop-shadow(0 0 2px #f5c84c)" : "";
  el.style.zIndex = on ? "2" : "";
  el.setAttribute("aria-pressed", String(on));
  const svg = el.firstElementChild as HTMLElement | null;
  if (svg) { svg.style.transform = on ? "scale(1.35)" : ""; svg.style.transformOrigin = "50% 100%"; }
}

export type PickablePlace = { id: string; name: string; kind: PlaceKind; latitude: number; longitude: number };

/**
 * Pick a meetup location on a map (ADR 0055): every approved spot is shown as its pixel badge
 * (McGill buildings and places); tapping one picks it. Only approved spots can be picked, so a
 * meetup never gets a free pin or a private address (ADR 0022). "Show my location" stays in the
 * browser (ADR 0008).
 */
export function LocationPickerMap({ places, value, onPick }: { places: PickablePlace[]; value: string; onPick: (value: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const markers = useRef(new globalThis.Map<string, HTMLElement>());
  const pick = useRef(onPick);
  useEffect(() => { pick.current = (v: string) => { onPick(v); void earn("pin-point"); }; }, [onPick]);

  useEffect(() => {
    if (!ref.current) return;
    const map = createCampusMap(ref.current);
    mapRef.current = map;
    const els = markers.current;
    const add = (value: string, built: { element: HTMLElement }, lng: number, lat: number) => {
      built.element.addEventListener("click", (e) => { e.stopPropagation(); pick.current(value); });
      built.element.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick.current(value); } });
      els.set(value, built.element);
      return new Marker({ element: built.element, anchor: "bottom" }).setLngLat([lng, lat]).addTo(map);
    };
    const all = [
      ...CAMPUS_LOCATIONS.map((l) => add(l.id, campusMarker(l.name), l.longitude, l.latitude)),
      ...places.map((p) => add(`${PLACE_PREFIX}${p.id}`, placeMarker(p), p.longitude, p.latitude)),
    ];
    return () => { all.forEach((m) => m.remove()); els.clear(); map.remove(); mapRef.current = null; };
  }, [places]);

  // Highlight the chosen spot and bring it into view.
  useEffect(() => {
    for (const [key, el] of markers.current) highlight(el, key === value);
    const spot = CAMPUS_LOCATIONS.find((l) => l.id === value) ?? places.find((p) => `${PLACE_PREFIX}${p.id}` === value);
    if (spot && mapRef.current) mapRef.current.easeTo({ center: [spot.longitude, spot.latitude], duration: 500 });
  }, [value, places]);

  return (
    <div>
      <div ref={ref} className="h-80 w-full overflow-hidden rounded-xl border border-line sm:h-96" role="region" aria-label="Map of meetup locations: tap a badge to choose it" />
      <p className="mt-1 text-xs text-ink-muted">Red mortarboards are McGill buildings; the other badges are places. Tap 📍 to see where you are.</p>
    </div>
  );
}
