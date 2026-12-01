"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Map, Marker, Popup } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Search, Star, X } from "lucide-react";
import { CAMPUS_MAP_FRAME, createCampusMap } from "@/components/map/map-config";
import { useMapColorMode } from "@/components/map/map-mode";
import { placeMarker, placePopupContent } from "@/components/map/pixel-markers";
import { PixelSprite } from "@/components/pixel/PixelSprite";
import { placePinSprite } from "@/lib/pixel/pins";
import { PLACE_KINDS, PLACE_KIND_INFO, type PlaceKind } from "@/lib/place-kinds";
import type { Place } from "@/lib/places";
import { favoriteAction } from "@/app/places/actions";

/** Lower-case, accent-free text so "cafe" finds "Café" and "montreal" finds "Montréal". */
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/** The Places map and list (ADR 0054): filter by type or your favourites; each type has its own pixel pin. */
export function PlacesExplorer({ places, signedIn }: { places: Place[]; signedIn: boolean }) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  useMapColorMode(mapRef);
  const [kind, setKind] = useState<PlaceKind | "all" | "favorites">("all");
  const [favorites, setFavorites] = useState(() => new Set(places.filter((p) => p.favorite).map((p) => p.id)));
  const [query, setQuery] = useState("");
  const [, start] = useTransition();
  const shown = useMemo(() => {
    const words = fold(query).split(" ").filter(Boolean);
    return places.filter((p) => {
      if (kind === "favorites" ? !favorites.has(p.id) : kind !== "all" && p.kind !== kind) return false;
      if (!words.length) return true;
      const text = fold(`${p.name} ${p.address} ${p.description} ${PLACE_KIND_INFO[p.kind].label}`);
      return words.every((w) => text.includes(w));
    });
  }, [places, kind, favorites, query]);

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

  // Frame what the filters left, so a narrow search zooms in instead of leaving you on the whole city.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || shown.length === 0 || (kind === "all" && !query.trim())) return;
    if (shown.length === 1) { map.easeTo({ center: [shown[0].longitude, shown[0].latitude], zoom: Math.max(map.getZoom(), 15) }); return; }
    const lngs = shown.map((p) => p.longitude), lats = shown.map((p) => p.latitude);
    map.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 48, maxZoom: 15, duration: 500 });
  }, [shown, kind, query]);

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
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-sm font-semibold ${focus} ${kind === value ? "border-brand bg-brand-soft text-brand-ink-strong" : "border-line-strong text-ink-2 hover:border-brand"}`}>
      {label}
    </button>
  );

  return (
    <div>
      <div className="relative mb-3">
        <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search places"
          aria-label="Search places" enterKeyHint="search" autoComplete="off"
          className={`min-h-11 w-full rounded-full border border-line-strong bg-surface pl-10 pr-10 text-base text-ink placeholder:text-ink-subtle ${focus}`} />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear search"
            className={`absolute right-1 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full hover:bg-surface-muted ${focus}`}>
            <X aria-hidden="true" size={16} />
          </button>
        )}
      </div>
      {/* One scrolling row on phones so the chips don't push the map off screen. */}
      <div role="group" aria-label="Show" className="-mx-4 mb-2 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {chip("all", "All")}
        {PLACE_KINDS.map((k) => chip(k, <><PixelSprite sprite={placePinSprite(k)} className="h-5 w-auto" />{PLACE_KIND_INFO[k].plural}</>))}
        {signedIn && chip("favorites", <><Star aria-hidden="true" size={16} className="text-amber-500" /> My favourites</>)}
      </div>
      <p role="status" className="mb-3 text-sm text-ink-muted">
        {shown.length} of {places.length} places
        {(kind !== "all" || query.trim()) && (
          <button type="button" onClick={() => { setKind("all"); setQuery(""); }} className={`ml-2 font-semibold text-brand-ink-strong underline ${focus}`}>Clear filters</button>
        )}
      </p>
      <div ref={ref} className={CAMPUS_MAP_FRAME} role="region" aria-label="Map of places" />

      <h2 className="sr-only">Places list</h2>
      {shown.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-surface p-5 text-center text-sm text-ink-muted">
          {query.trim() ? "No places match that search. Try fewer words or clear the filters."
            : kind === "favorites" ? "No favourites yet. Tap ☆ on a place to save it here." : "No places of this type yet."}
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
