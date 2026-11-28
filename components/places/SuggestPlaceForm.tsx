"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Map, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { createCampusMap } from "@/components/map/map-config";
import { placeMarker } from "@/components/map/pixel-markers";
import { PLACE_KINDS, PLACE_KIND_INFO, inPlaceBounds, type PlaceKind } from "@/lib/place-kinds";
import { suggestAction, type SuggestState } from "@/app/places/actions";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";
const input = "mt-1 w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-base";

/** Suggest a public place (ADR 0054): tap the map to mark it; a moderator reviews it. */
export function SuggestPlaceForm() {
  const [state, action, pending] = useActionState<SuggestState, FormData>(suggestAction, {});
  const [kind, setKind] = useState<PlaceKind>("food");
  const [point, setPoint] = useState<{ lat: number; lng: number } | null>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!mapEl.current) return;
    const map = createCampusMap(mapEl.current);
    map.on("click", (e) => {
      if (inPlaceBounds(e.lngLat.lat, e.lngLat.lng)) setPoint({ lat: e.lngLat.lat, lng: e.lngLat.lng });
    });
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    markerRef.current?.remove();
    if (!point || !mapRef.current) return;
    const { element } = placeMarker({ name: "Your suggestion", kind });
    markerRef.current = new Marker({ element, anchor: "bottom" }).setLngLat([point.lng, point.lat]).addTo(mapRef.current);
  }, [point, kind]);

  useEffect(() => {
    if (!state.done) return;
    formRef.current?.reset();
    // Clearing the pin after a successful send; the next suggestion starts fresh.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPoint(null);
  }, [state]);

  return (
    <form ref={formRef} action={action} className="grid gap-3">
      <label className="text-sm font-semibold">Name
        <input name="name" required minLength={2} maxLength={80} className={input} />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Kind of place</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {PLACE_KINDS.map((k) => (
            <label key={k} className="cursor-pointer">
              <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-3 text-sm font-semibold peer-checked:border-brand peer-checked:bg-brand-soft peer-focus-visible:outline-2 peer-focus-visible:outline-focus">{PLACE_KIND_INFO[k].label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="text-sm font-semibold">Why go? <span className="font-normal text-ink-muted">(optional)</span>
        <textarea name="description" maxLength={300} rows={2} className={input} />
      </label>
      <label className="text-sm font-semibold">Address <span className="font-normal text-ink-muted">(optional)</span>
        <input name="address" maxLength={160} className={input} />
      </label>
      <div>
        <p className="text-sm font-semibold">Where is it? <span className="font-normal text-ink-muted">Tap the map to place the pin.</span></p>
        <div ref={mapEl} className="mt-1 h-64 w-full overflow-hidden rounded-xl border border-line" role="application" aria-label="Map: tap to mark the place" />
        <input type="hidden" name="latitude" value={point?.lat ?? ""} />
        <input type="hidden" name="longitude" value={point?.lng ?? ""} />
        <p className="mt-1 text-xs text-ink-muted">{point ? "Pin placed. Tap again to move it." : "No pin yet."} Only public places, please: no homes or private addresses.</p>
      </div>
      {state.error && <p role="alert" className="text-sm font-semibold text-brand-ink">{state.error}</p>}
      {state.done && <p role="status" className="text-sm font-semibold text-ok-ink">Thanks! A moderator will check it, and you’ll get a notification.</p>}
      <button type="submit" disabled={pending || !point}
        className={`inline-flex min-h-11 w-fit items-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover disabled:opacity-60 ${focus}`}>
        {pending ? "Sending…" : "Send suggestion"}
      </button>
    </form>
  );
}
