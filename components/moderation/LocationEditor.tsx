"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { ShieldCheck } from "lucide-react";
import { createCampusMap } from "@/components/map/map-config";
import { editLandmarkAction, editPlaceAction } from "@/app/moderation/location-actions";
import { PLACE_KINDS, PLACE_KIND_INFO, inPlaceBounds, type PlaceKind } from "@/lib/place-kinds";

const field = "mt-1 w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-base";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

type Common = { id: string; name: string; description: string; latitude: number; longitude: number };
type Props =
  | { type: "landmark"; initial: Common & { challenge: string; radius: number } }
  | { type: "place"; initial: Common & { kind: PlaceKind; address: string } };

/**
 * Moderators fix a landmark's or place's details (ADR 0057): name, text, kind/radius, and its
 * position (drag the pin or tap the map). Hiding removes it from maps and lists; it can be
 * restored from the moderation page.
 */
export function LocationEditor(props: Props) {
  const { type, initial } = props;
  const router = useRouter();
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description);
  const [challenge, setChallenge] = useState(type === "landmark" ? props.initial.challenge : "");
  const [radius, setRadius] = useState(type === "landmark" ? props.initial.radius : 0);
  const [kind, setKind] = useState<PlaceKind>(type === "place" ? props.initial.kind : "food");
  const [address, setAddress] = useState(type === "place" ? props.initial.address : "");
  const [point, setPoint] = useState({ lat: initial.latitude, lng: initial.longitude });
  const [hidden, setHidden] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const mapEl = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapEl.current) return;
    const map = createCampusMap(mapEl.current);
    map.jumpTo({ center: [initial.longitude, initial.latitude], zoom: 16.5 });
    const marker = new Marker({ draggable: true, color: "#a6192e" }).setLngLat([initial.longitude, initial.latitude]).addTo(map);
    marker.on("dragend", () => { const p = marker.getLngLat(); setPoint({ lat: p.lat, lng: p.lng }); });
    map.on("click", (e) => { marker.setLngLat(e.lngLat); setPoint({ lat: e.lngLat.lat, lng: e.lngLat.lng }); });
    return () => map.remove();
  }, [initial.latitude, initial.longitude]);

  const save = () => {
    if (!inPlaceBounds(point.lat, point.lng)) { setMessage({ ok: false, text: "Keep the pin in Montréal." }); return; }
    const lat = Math.round(point.lat * 1e6) / 1e6, lng = Math.round(point.lng * 1e6) / 1e6;
    start(async () => {
      const error = type === "landmark"
        ? await editLandmarkAction(initial.id, { name, description, challenge, latitude: lat, longitude: lng, radius, hidden })
        : await editPlaceAction(initial.id, { name, kind, description, address, latitude: lat, longitude: lng, hidden });
      setMessage(error ? { ok: false, text: error } : { ok: true, text: hidden ? "Saved and hidden. Restore it from the moderation page." : "Saved." });
      if (!error && hidden) router.push("/moderation");
      else if (!error) router.refresh();
    });
  };

  return (
    <details className="mt-6 rounded-2xl border border-line-strong bg-surface p-4">
      <summary className={`flex min-h-11 cursor-pointer items-center gap-2 font-bold text-ok-ink ${focus}`}>
        <ShieldCheck aria-hidden="true" size={18} /> Moderator: edit this {type}
      </summary>
      <div className="mt-3 grid gap-3">
        <label className="text-sm font-semibold">Name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} className={field} /></label>
        {type === "place" && (
          <label className="text-sm font-semibold">Kind
            <select value={kind} onChange={(e) => setKind(e.target.value as PlaceKind)} className={field}>
              {PLACE_KINDS.map((k) => <option key={k} value={k}>{PLACE_KIND_INFO[k].label}</option>)}
            </select>
          </label>
        )}
        <label className="text-sm font-semibold">Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={type === "landmark" ? 500 : 300} rows={2} className={field} />
        </label>
        {type === "landmark" ? (
          <>
            <label className="text-sm font-semibold">Photo challenge
              <textarea value={challenge} onChange={(e) => setChallenge(e.target.value)} maxLength={200} rows={2} className={field} />
            </label>
            <label className="text-sm font-semibold">Unlock radius (metres)
              <input type="number" min={25} max={2000} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className={field} />
            </label>
          </>
        ) : (
          <label className="text-sm font-semibold">Address<input value={address} onChange={(e) => setAddress(e.target.value)} maxLength={160} className={field} /></label>
        )}
        <div>
          <p className="text-sm font-semibold">Position <span className="font-normal text-ink-muted">· drag the pin or tap the map ({point.lat.toFixed(5)}, {point.lng.toFixed(5)})</span></p>
          <div ref={mapEl} className="mt-1 h-64 w-full overflow-hidden rounded-xl border border-line" role="application" aria-label="Map: drag the pin to move this location" />
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} className="size-4" />
          Hide it from maps and lists
        </label>
        {message && <p role={message.ok ? "status" : "alert"} className={`text-sm font-semibold ${message.ok ? "text-ok-ink" : "text-brand-ink"}`}>{message.text}</p>}
        <button type="button" onClick={save} disabled={pending}
          className={`inline-flex min-h-11 w-fit items-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover disabled:opacity-60 ${focus}`}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </details>
  );
}
