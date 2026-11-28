"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Map, Marker, Popup } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Star } from "lucide-react";
import { CAMPUS_MAP_FRAME, createCampusMap } from "@/components/map/map-config";
import { useMapColorMode } from "@/components/map/map-mode";
import { placeMarker, placePopupContent } from "@/components/map/pixel-markers";
import { PixelSprite } from "@/components/pixel/PixelSprite";
import { placePinSprite } from "@/lib/pixel/pins";
import { PLACE_KINDS, PLACE_KIND_INFO, type PlaceKind } from "@/lib/place-kinds";
import type { Place } from "@/lib/places";
import { favoriteAction } from "@/app/places/actions";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/** The Places map and list (ADR 0054): filter by type or your favourites; each type has its own pixel pin. */
export function PlacesExplorer({ places, signedIn }: { places: Place[]; signedIn: boolean }) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  useMapColorMode(mapRef);
  const [kind, setKind] = useState<PlaceKind | "all" | "favorites">("all");
  const [favorites, setFavorites] = useState(() => new Set(places.filter((p) => p.favorite).map((p) => p.id)));
  const [, start] = useTransition();
  const shown = useMemo(
    () => places.filter((p) => (kind === "all" ? true : kind === "favorites" ? favorites.has(p.id) : p.kind === kind)),
    [places, kind, favorites],
  );

  useEffect(() => {
    if (!ref.current) return;
    const map = createCampusMap(ref.current);
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const markers = shown.map((place) => {
      const { element, height } = placeMarker(place);
      return new Marker({ element, anchor: "bottom" })
        .setLngLat([place.longitude, place.latitude])
        .setPopup(new Popup({ offset: height + 2, maxWidth: "280px" }).setDOMContent(
          placePopupContent({ ...place, favorite: favorites.has(place.id) }, (href) => router.push(href)),
        ))
        .addTo(map);
    });
    return () => markers.forEach((m) => m.remove());
  }, [shown, favorites, router]);

  const toggle = (id: string) => {
    const on = !favorites.has(id);
    setFavorites((prev) => { const next = new Set(prev); if (on) next.add(id); else next.delete(id); return next; });
    start(async () => {
      const error = await favoriteAction(id, on);
      if (error) setFavorites((prev) => { const next = new Set(prev); if (on) next.delete(id); else next.add(id); return next; });
    });
  };

  const chip = (value: typeof kind, label: React.ReactNode) => (
    <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold ${focus} ${kind === value ? "border-brand bg-brand-soft text-brand-ink-strong" : "border-line-strong text-ink-2 hover:border-brand"}`}>
      {label}
    </button>
  );

  return (
    <div>
      <div role="group" aria-label="Show" className="mb-3 flex flex-wrap gap-2">
        {chip("all", "All")}
        {PLACE_KINDS.map((k) => chip(k, <><PixelSprite sprite={placePinSprite(k)} className="h-5 w-auto" />{PLACE_KIND_INFO[k].plural}</>))}
        {signedIn && chip("favorites", <><Star aria-hidden="true" size={16} className="text-amber-500" /> My favourites</>)}
      </div>
      <div ref={ref} className={CAMPUS_MAP_FRAME} role="region" aria-label="Map of places" />

      <h2 className="sr-only">Places list</h2>
      {shown.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-surface p-5 text-center text-sm text-ink-muted">
          {kind === "favorites" ? "No favourites yet. Tap ☆ on a place to save it here." : "No places of this type yet."}
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {shown.map((p) => (
            <li key={p.id} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-3 shadow-sm">
              <PixelSprite sprite={placePinSprite(p.kind)} className="mt-0.5 h-9 w-auto shrink-0" />
              <div className="min-w-0 flex-1">
                <Link href={`/places/${p.id}`} className={`font-bold text-ink hover:underline ${focus}`}>{p.name}</Link>
                <p className="text-xs font-semibold text-ink-muted">{PLACE_KIND_INFO[p.kind].label}{p.address ? ` · ${p.address}` : ""}</p>
                {p.description && <p className="mt-1 text-sm text-ink-2">{p.description}</p>}
              </div>
              {signedIn && (
                <button type="button" onClick={() => toggle(p.id)} aria-pressed={favorites.has(p.id)}
                  aria-label={favorites.has(p.id) ? `Remove ${p.name} from favourites` : `Add ${p.name} to favourites`}
                  className={`grid size-11 shrink-0 place-items-center rounded-full hover:bg-surface-muted ${focus}`}>
                  <Star aria-hidden="true" size={20} className={favorites.has(p.id) ? "fill-amber-400 text-amber-500" : "text-ink-subtle"} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
