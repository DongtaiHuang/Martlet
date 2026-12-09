"use client";
import { useEffect, useRef } from "react";
import { LngLatBounds, Marker, Popup, type GeoJSONSource, type Map as MapLibre, type MapLayerMouseEvent } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { BUILDINGS, CORE_BBOX, LANDMARKS, LINE_COLOURS, LINE_NAMES, METRO_LINES, STATIONS, TUNNELS, type MetroLine } from "@/lib/reso-data";
import { connectionsFor } from "@/lib/reso";
import { CAMPUS_MAP_FRAME, createCampusMap } from "./map-config";
import { collapseCredit } from "./map-credit";
import { useMapColorMode } from "./map-mode";
import { POPUP_MAX_WIDTH } from "./popup-content";

const TUNNEL = "#c026d3";
const LABEL_FONT = "Noto Sans Regular"; // the font both OpenFreeMap styles serve; MapLibre's default 404s
const CREDIT = "RÉSO and metro data © OpenStreetMap contributors (ODbL)";
const LINES = Object.keys(LINE_COLOURS) as MetroLine[];

const point = (at: [number, number], properties: Record<string, string>) =>
  ({ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: at }, properties });

/** Popup body built with DOM APIs and textContent only (ADR 0006). */
function popupContent(title: string, lines: string[], note: string | null, connections: { name: string }[]) {
  const root = document.createElement("div");
  root.className = "text-sm text-ink";
  const h = document.createElement("p");
  h.className = "font-semibold";
  h.textContent = title;
  root.append(h);
  for (const text of [...lines, ...(note ? [note] : [])]) {
    const p = document.createElement("p");
    p.className = "text-ink-muted";
    p.textContent = text;
    root.append(p);
  }
  const label = document.createElement("p");
  label.className = "mt-2 font-semibold";
  label.textContent = connections.length ? "Connects indoors to" : "No indoor connections mapped yet";
  root.append(label);
  if (connections.length) {
    const ul = document.createElement("ul");
    ul.className = "list-disc pl-4";
    for (const c of connections) {
      const li = document.createElement("li");
      li.textContent = c.name;
      ul.append(li);
    }
    root.append(ul);
  }
  return root;
}

function addResoLayers(map: MapLibre) {
  if (map.getSource("reso-tunnels")) return;
  const dark = document.documentElement.dataset.mode === "dark";
  // Dim the street map so the underground reads first.
  map.addSource("reso-dim", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]]] } } });
  map.addLayer({ id: "reso-dim", type: "fill", source: "reso-dim", paint: { "fill-color": dark ? "#000000" : "#ffffff", "fill-opacity": 0.45 } });
  map.addSource("reso-metro", { type: "geojson", data: { type: "FeatureCollection", features: METRO_LINES.map(({ line, ways }) => ({ type: "Feature", properties: { line }, geometry: { type: "MultiLineString", coordinates: ways } })) } });
  map.addLayer({ id: "reso-metro", type: "line", source: "reso-metro", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["match", ["get", "line"], "green", LINE_COLOURS.green, "orange", LINE_COLOURS.orange, "yellow", LINE_COLOURS.yellow, "blue", LINE_COLOURS.blue, "#888"], "line-width": 5 } });
  map.addSource("reso-tunnels", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: TUNNELS } } });
  map.addLayer({ id: "reso-tunnels", type: "line", source: "reso-tunnels", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": TUNNEL, "line-width": 3 } });
  map.addSource("reso-places", { type: "geojson", data: { type: "FeatureCollection", features: [
    ...STATIONS.map((s) => point(s.at, { id: s.id, kind: "station", name: s.name })),
    ...BUILDINGS.map((b) => point(b.at, { id: b.id, kind: "building", name: b.name })),
    ...LANDMARKS.map((l) => point(l.at, { id: l.id, kind: "landmark", name: l.name })),
  ] } });
  map.addLayer({ id: "reso-places", type: "circle", source: "reso-places", paint: {
    "circle-radius": ["match", ["get", "kind"], "station", 7, "landmark", 5, 6],
    "circle-color": ["match", ["get", "kind"], "station", "#ffffff", "landmark", "#facc15", TUNNEL],
    "circle-stroke-color": "#1c1917",
    "circle-stroke-width": 2,
  } });
  map.addLayer({ id: "reso-labels", type: "symbol", source: "reso-places", minzoom: 15, layout: {
    "text-field": ["get", "name"], "text-font": [LABEL_FONT], "text-size": 12, "text-offset": [0, 1.1], "text-anchor": "top", "text-optional": true,
  }, paint: { "text-color": dark ? "#f5f5f4" : "#1c1917", "text-halo-color": dark ? "#1c1917" : "#ffffff", "text-halo-width": 1.5 } });
}

type Pin = [number, number];
const GUESS_COLOUR = "#ed1b2f";
const ANSWER_COLOUR = "#16a34a";

/** The dashed line from a guess to the answer; re-added after a style swap (dark mode). Call only once the style has loaded. */
function drawGuessLine(map: MapLibre, guess: Pin | null, answer: Pin | null) {
  const data = { type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: guess && answer ? [guess, answer] : [] } };
  const source = map.getSource("reso-guess-line") as GeoJSONSource | undefined;
  if (source) { source.setData(data); return; }
  map.addSource("reso-guess-line", { type: "geojson", data });
  map.addLayer({ id: "reso-guess-line", type: "line", source: "reso-guess-line", paint: { "line-color": "#1c1917", "line-width": 2, "line-dasharray": [2, 2] } });
}

type ResoMapProps = {
  /** Turns the map into a guessing board: any click picks a spot, and place popups are off. */
  onPick?: (at: Pin) => void;
  guess?: Pin | null;
  answer?: Pin | null;
  /** False while an answer is shown, so the keyboard "pin the centre" button is disabled. */
  picking?: boolean;
};

/** The downtown RÉSO: tunnels, connected buildings, landmarks and the whole metro network (ADR 0072). */
export function ResoMap({ onPick, guess = null, answer = null, picking = true }: ResoMapProps = {}) {
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibre | null>(null);
  const pickRef = useRef(onPick);
  const pinsRef = useRef<{ guess: Pin | null; answer: Pin | null }>({ guess, answer });
  const markersRef = useRef<{ guess?: Marker; answer?: Marker }>({});
  const shownAnswerRef = useRef(false);
  // isStyleLoaded() is false while tiles load, so track the style itself: false from a style swap until style.load.
  const styleReadyRef = useRef(false);
  const board = Boolean(onPick);
  useMapColorMode(mapRef);
  useEffect(() => { pickRef.current = onPick; }, [onPick]);

  useEffect(() => {
    if (!mapEl.current) return;
    const map = createCampusMap(mapEl.current);
    map.on("styledataloading", () => { styleReadyRef.current = false; });
    map.on("style.load", () => {
      addResoLayers(map);
      styleReadyRef.current = true;
      if (board) drawGuessLine(map, pinsRef.current.guess, pinsRef.current.answer);
    });
    map.fitBounds([[CORE_BBOX[0], CORE_BBOX[1]], [CORE_BBOX[2], CORE_BBOX[3]]], { padding: 20, duration: 0 });
    collapseCredit(map);
    mapRef.current = map;
    if (board) {
      map.getCanvas().style.cursor = "crosshair";
      map.on("click", (e) => pickRef.current?.([e.lngLat.lng, e.lngLat.lat]));
      return () => { map.remove(); mapRef.current = null; markersRef.current = {}; };
    }
    const popup = new Popup({ maxWidth: POPUP_MAX_WIDTH });
    map.on("click", "reso-places", (e: MapLayerMouseEvent) => {
      const f = e.features?.[0];
      if (!f) return;
      const { id, kind } = f.properties as { id: string; kind: string };
      const station = STATIONS.find((s) => s.id === id);
      const landmark = LANDMARKS.find((l) => l.id === id);
      const building = BUILDINGS.find((b) => b.id === (landmark?.buildingId ?? id));
      const title = station?.name ?? landmark?.name ?? building?.name ?? id;
      const lines = station ? station.lines.map((l) => LINE_NAMES[l]) : landmark && building ? [`In ${building.name}`] : [];
      const connections = connectionsFor(kind === "landmark" && landmark ? landmark.buildingId : id);
      popup.setLngLat(e.lngLat).setDOMContent(popupContent(title, lines, landmark?.note ?? null, connections)).addTo(map);
    });
    map.on("mouseenter", "reso-places", () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", "reso-places", () => { map.getCanvas().style.cursor = ""; });
    return () => { map.remove(); mapRef.current = null; };
  }, [board]);

  // Guess and answer pins, plus the line between them once the answer is shown.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !board) return;
    pinsRef.current = { guess, answer };
    for (const [key, at, color] of [["guess", guess, GUESS_COLOUR], ["answer", answer, ANSWER_COLOUR]] as const) {
      const current = markersRef.current[key];
      if (!at) { current?.remove(); delete markersRef.current[key]; continue; }
      if (current) current.setLngLat(at);
      else markersRef.current[key] = new Marker({ color }).setLngLat(at).addTo(map);
    }
    if (styleReadyRef.current) drawGuessLine(map, guess, answer);
    const hadAnswer = shownAnswerRef.current;
    shownAnswerRef.current = Boolean(answer);
    if (hadAnswer && !answer) map.fitBounds([[CORE_BBOX[0], CORE_BBOX[1]], [CORE_BBOX[2], CORE_BBOX[3]]], { padding: 20, duration: 600 });
    if (guess && answer) map.fitBounds(new LngLatBounds(guess, guess).extend(answer), { padding: 60, maxZoom: 17, duration: 600 });
  }, [board, guess, answer]);

  return <div className="relative">
    <div ref={mapEl} className={CAMPUS_MAP_FRAME} />
    <ul aria-label="Legend" className="absolute top-2 left-2 rounded-xl border border-line bg-surface/90 p-2 text-xs text-ink shadow-sm">
      {LINES.map((l) => <li key={l} className="flex items-center gap-2"><span className="inline-block h-1.5 w-4 rounded" style={{ background: LINE_COLOURS[l] }} />{LINE_NAMES[l]}</li>)}
      <li className="flex items-center gap-2"><span className="inline-block h-1.5 w-4 rounded" style={{ background: TUNNEL }} />Underground walkway</li>
      <li className="flex items-center gap-2"><span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-stone-900 bg-yellow-400" />Landmark</li>
      {board && <li className="flex items-center gap-2"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: GUESS_COLOUR }} />Your guess</li>}
      {board && <li className="flex items-center gap-2"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: ANSWER_COLOUR }} />Where it was</li>}
    </ul>
    {board && (
      <button type="button" disabled={!picking} onClick={() => { const c = mapRef.current?.getCenter(); if (c) pickRef.current?.([c.lng, c.lat]); }}
        className="mt-2 inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm font-semibold text-ink-2 hover:border-brand disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-focus">
        Pin the map centre
      </button>
    )}
    <p className="mt-2 text-xs text-ink-subtle">{CREDIT}. Walkways are drawn where OpenStreetMap has mapped them, so some links may be missing.</p>
  </div>;
}
