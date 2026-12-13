// Metro, BIXI and live bus layers for the Explore map, off until the user turns them on. The metro data
// (lib/reso-osm.ts, ~40 KB) is loaded on first use; BIXI availability comes from /api/bixi and
// live bus positions from /api/buses (ADR 0076).
// Layers are re-added after every style swap (light/dark mode), like the McGill buildings.
import { Popup, type Map as MapLibre, type MapLayerMouseEvent } from "maplibre-gl";
import type { BixiStation } from "@/lib/transit";
import type { Bus } from "@/lib/stm-buses";

type Collection = { type: "FeatureCollection"; features: unknown[] };
type State = { metro?: { lines: Collection; stations: Collection }; bixi?: Collection; bixiAt?: number; buses?: Collection; metroOn: boolean; bixiOn: boolean; busesOn: boolean };

const states = new WeakMap<MapLibre, State>();
const BIXI_MAX_AGE_MS = 60_000;
const LAYERS = { metroLines: "transit-metro-lines", metroStations: "transit-metro-stations", bixi: "transit-bixi", buses: "transit-buses", busLabels: "transit-bus-labels" } as const;
const LABEL_FONT = "Noto Sans Regular"; // the font both OpenFreeMap styles serve (see ResoMap)

function stateOf(map: MapLibre): State {
  let s = states.get(map);
  if (s) return s;
  s = { metroOn: false, bixiOn: false, busesOn: false };
  states.set(map, s);
  map.on("style.load", () => apply(map));
  for (const id of [LAYERS.metroStations, LAYERS.bixi, LAYERS.buses]) {
    map.on("mouseenter", id, () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", id, () => { map.getCanvas().style.cursor = ""; });
  }
  map.on("click", LAYERS.metroStations, (e) => popup(map, e, (p) => [p.name, "Metro station"]));
  map.on("click", LAYERS.bixi, (e) => popup(map, e, (p) => [
    p.name,
    `${p.bikes} bike${p.bikes === "1" ? "" : "s"}${p.ebikes !== "0" ? ` (${p.ebikes} electric)` : ""} · ${p.docks} free dock${p.docks === "1" ? "" : "s"}${p.renting === "true" ? "" : " · not renting"}`,
    "Data: BIXI Montréal (GBFS)",
  ]));
  map.on("click", LAYERS.buses, (e) => popup(map, e, (p) => [
    `Bus ${p.route}`,
    `Position from ${ago(Number(p.at))}`,
    "Data: STM (GTFS-Realtime)",
  ]));
  return s;
}

function popup(map: MapLibre, e: MapLayerMouseEvent, lines: (p: Record<string, string>) => string[]) {
  const feature = e.features?.[0];
  if (!feature || feature.geometry.type !== "Point") return;
  const props = Object.fromEntries(Object.entries(feature.properties ?? {}).map(([k, v]) => [k, String(v)]));
  const box = document.createElement("div");
  lines(props).forEach((text, i) => {
    const line = document.createElement(i === 0 ? "strong" : "p");
    line.textContent = text;
    if (i > 0) line.className = i === 1 ? "text-sm" : "text-xs opacity-70";
    box.append(line);
  });
  new Popup({ offset: 8 }).setLngLat(feature.geometry.coordinates as [number, number]).setDOMContent(box).addTo(map);
}

function ensureSource(map: MapLibre, id: string, data: Collection, attribution: string) {
  const source = map.getSource(id);
  if (source && "setData" in source) (source as unknown as { setData: (d: Collection) => void }).setData(data);
  else if (!source) map.addSource(id, { type: "geojson", data: data as never, attribution });
}

function apply(map: MapLibre) {
  const s = states.get(map);
  if (!s) return;
  // isStyleLoaded() is false while sprites or 3D tiles load; try again once the map settles.
  if (!map.isStyleLoaded()) { map.once("idle", () => apply(map)); return; }
  const beforeSymbols = map.getStyle().layers.find((layer) => layer.type === "symbol")?.id;
  if (s.metro) {
    ensureSource(map, "transit-metro-lines", s.metro.lines, "© OpenStreetMap contributors");
    ensureSource(map, "transit-metro-stations", s.metro.stations, "© OpenStreetMap contributors");
    if (!map.getLayer(LAYERS.metroLines)) map.addLayer({
      id: LAYERS.metroLines, type: "line", source: "transit-metro-lines", layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": ["get", "colour"], "line-width": ["interpolate", ["linear"], ["zoom"], 11, 2, 16, 5], "line-opacity": 0.85 },
    }, beforeSymbols);
    if (!map.getLayer(LAYERS.metroStations)) map.addLayer({
      id: LAYERS.metroStations, type: "circle", source: "transit-metro-stations",
      paint: { "circle-color": "#ffffff", "circle-stroke-color": ["get", "colour"], "circle-stroke-width": 2.5, "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 3.5, 16, 7] },
    });
  }
  if (s.bixi) {
    ensureSource(map, "transit-bixi", s.bixi, "BIXI Montréal");
    if (!map.getLayer(LAYERS.bixi)) map.addLayer({
      id: LAYERS.bixi, type: "circle", source: "transit-bixi",
      paint: {
        "circle-color": ["case", [">", ["+", ["get", "bikes"], ["get", "ebikes"]], 0], "#e2231a", "#9ca3af"],
        "circle-stroke-color": "#ffffff", "circle-stroke-width": 1, "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 2, 16, 6],
      },
    });
  }
  if (s.buses) {
    ensureSource(map, "transit-buses", s.buses, "STM");
    if (!map.getLayer(LAYERS.buses)) map.addLayer({
      id: LAYERS.buses, type: "circle", source: "transit-buses",
      paint: { "circle-color": "#009ee0", "circle-stroke-color": "#ffffff", "circle-stroke-width": 1.5, "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 3, 16, 9] },
    });
    if (!map.getLayer(LAYERS.busLabels)) map.addLayer({
      id: LAYERS.busLabels, type: "symbol", source: "transit-buses", minzoom: 14,
      layout: { "text-field": ["get", "route"], "text-font": [LABEL_FONT], "text-size": 10, "text-allow-overlap": true },
      paint: { "text-color": "#ffffff" },
    });
  }
  const show = (id: string, on: boolean) => { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); };
  show(LAYERS.metroLines, s.metroOn);
  show(LAYERS.metroStations, s.metroOn);
  show(LAYERS.bixi, s.bixiOn);
  show(LAYERS.buses, s.busesOn);
  show(LAYERS.busLabels, s.busesOn);
}

export async function setMetroVisible(map: MapLibre, on: boolean) {
  const s = stateOf(map);
  s.metroOn = on;
  if (on && !s.metro) s.metro = (await import("@/lib/transit")).metroGeoJson();
  apply(map);
}

/** Returns false when BIXI data couldn't be loaded (the layer then shows nothing). */
export async function setBixiVisible(map: MapLibre, on: boolean): Promise<boolean> {
  const s = stateOf(map);
  s.bixiOn = on;
  if (on && (!s.bixi || Date.now() - (s.bixiAt ?? 0) > BIXI_MAX_AGE_MS)) {
    const { stations } = (await fetch("/api/bixi").then((r) => r.json()).catch(() => ({ stations: [] }))) as { stations: BixiStation[] };
    s.bixi = {
      type: "FeatureCollection",
      features: stations.map(({ lat, lng, ...props }) => ({ type: "Feature", geometry: { type: "Point", coordinates: [lng, lat] }, properties: props })),
    };
    s.bixiAt = Date.now();
  }
  apply(map);
  return (s.bixi?.features.length ?? 0) > 0;
}

function ago(at: number): string {
  const s = Math.max(0, Math.round(Date.now() / 1000 - at));
  return s < 60 ? `${s} s ago` : `${Math.round(s / 60)} min ago`;
}

/** Shows live buses and fetches fresh positions; call again to refresh. False when none could be loaded. */
export async function setBusesVisible(map: MapLibre, on: boolean): Promise<boolean> {
  const s = stateOf(map);
  s.busesOn = on;
  if (on) {
    const { buses } = (await fetch("/api/buses").then((r) => r.json()).catch(() => ({ buses: [] }))) as { buses: Bus[] };
    s.buses = {
      type: "FeatureCollection",
      features: buses.map(({ lat, lng, ...props }) => ({ type: "Feature", geometry: { type: "Point", coordinates: [lng, lat] }, properties: props })),
    };
  }
  apply(map);
  return (s.buses?.features.length ?? 0) > 0;
}
