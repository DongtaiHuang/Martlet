// Live STM buses on the Explore map (ADR 0076), next to the metro and BIXI layers (ADR 0075).
// Positions come from /api/buses; route lines from public/stm-routes (scripts/import-stm-routes.mjs),
// loaded only for the routes the student picks. Layers are re-added after every style swap.
import { Popup, type Map as MapLibre, type MapLayerMouseEvent } from "maplibre-gl";
import type { Bus } from "@/lib/stm-buses";

export type RouteInfo = { id: string; name: string; frequent: boolean };
type RouteShape = { id: string; name: string; directions: { headsign: string; line: [number, number][] }[] };
type Collection = { type: "FeatureCollection"; features: unknown[] };
type State = { on: boolean; buses: Bus[]; picked: string[]; shapes: Map<string, RouteShape> };

/** Colours for picked routes, in pick order; unfiltered buses use BUS_COLOUR. */
export const ROUTE_COLOURS = ["#d62828", "#2a9d8f", "#f77f00", "#6a4c93", "#1d3557", "#bc4b51"];
export const MAX_PICKED = ROUTE_COLOURS.length;
const BUS_COLOUR = "#1e40af";
const LABEL_FONT = "Noto Sans Regular"; // the font both OpenFreeMap styles serve (see ResoMap)
const LAYERS = { routes: "bus-routes", buses: "bus-positions", labels: "bus-labels" } as const;
const SOURCES = { routes: "bus-routes", buses: "bus-positions" } as const;

const states = new WeakMap<MapLibre, State>();

export const routeColour = (picked: string[], route: string) => {
  const i = picked.indexOf(route);
  return i < 0 ? BUS_COLOUR : ROUTE_COLOURS[i];
};

function stateOf(map: MapLibre): State {
  let s = states.get(map);
  if (s) return s;
  s = { on: false, buses: [], picked: [], shapes: new Map() };
  states.set(map, s);
  map.on("style.load", () => apply(map));
  map.on("mouseenter", LAYERS.buses, () => { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", LAYERS.buses, () => { map.getCanvas().style.cursor = ""; });
  map.on("click", LAYERS.buses, (e) => popup(map, e));
  return s;
}

function popup(map: MapLibre, e: MapLayerMouseEvent) {
  const feature = e.features?.[0];
  if (!feature || feature.geometry.type !== "Point") return;
  const p = feature.properties ?? {};
  const name = routeNames.get(String(p.route));
  const box = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = `Bus ${p.route}${name ? ` · ${name}` : ""}`;
  const age = document.createElement("p");
  age.className = "text-sm";
  age.textContent = `Position from ${ago(Number(p.at))}`;
  const credit = document.createElement("p");
  credit.className = "text-xs opacity-70";
  credit.textContent = "Data: STM (GTFS-Realtime)";
  box.append(title, age, credit);
  new Popup({ offset: 12 }).setLngLat(feature.geometry.coordinates as [number, number]).setDOMContent(box).addTo(map);
}

function ago(at: number): string {
  const s = Math.max(0, Math.round(Date.now() / 1000 - at));
  return s < 60 ? `${s} s ago` : `${Math.round(s / 60)} min ago`;
}

/** A round marker with a pointer at the top, drawn once per colour; rotated to the bus's bearing. */
function arrowImage(colour: string): ImageData {
  const size = 48, c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.fillStyle = colour;
  g.strokeStyle = "#ffffff";
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(24, 2); g.lineTo(33, 14); g.lineTo(15, 14); g.closePath();
  g.fill();
  g.beginPath();
  g.arc(24, 27, 15, 0, Math.PI * 2);
  g.fill(); g.stroke();
  return g.getImageData(0, 0, size, size);
}
const imageId = (colour: string) => `bus-arrow-${colour.slice(1)}`;

function setData(map: MapLibre, id: string, data: Collection, attribution: string) {
  const source = map.getSource(id);
  if (source && "setData" in source) (source as unknown as { setData: (d: Collection) => void }).setData(data);
  else if (!source) map.addSource(id, { type: "geojson", data: data as never, attribution });
}

function apply(map: MapLibre) {
  const s = states.get(map);
  if (!s) return;
  if (!map.isStyleLoaded()) { map.once("idle", () => apply(map)); return; }
  for (const colour of [BUS_COLOUR, ...ROUTE_COLOURS]) {
    if (!map.hasImage(imageId(colour))) map.addImage(imageId(colour), arrowImage(colour), { pixelRatio: 2 });
  }
  const shown = s.picked.length ? s.buses.filter((b) => s.picked.includes(b.route)) : s.buses;
  setData(map, SOURCES.buses, {
    type: "FeatureCollection",
    features: shown.map((b) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [b.lng, b.lat] },
      properties: { route: b.route, at: b.at, bearing: b.bearing ?? 0, icon: imageId(routeColour(s.picked, b.route)) },
    })),
  }, "STM");
  setData(map, SOURCES.routes, {
    type: "FeatureCollection",
    features: s.picked.flatMap((route) => (s.shapes.get(route)?.directions ?? []).map((d) => ({
      type: "Feature",
      geometry: { type: "LineString", coordinates: d.line },
      properties: { route, colour: routeColour(s.picked, route) },
    }))),
  }, "STM");
  const beforeSymbols = map.getStyle().layers.find((layer) => layer.type === "symbol")?.id;
  if (!map.getLayer(LAYERS.routes)) map.addLayer({
    id: LAYERS.routes, type: "line", source: SOURCES.routes, layout: { "line-join": "round", "line-cap": "round" },
    paint: { "line-color": ["get", "colour"], "line-width": ["interpolate", ["linear"], ["zoom"], 11, 2, 16, 5], "line-opacity": 0.8 },
  }, beforeSymbols);
  if (!map.getLayer(LAYERS.buses)) map.addLayer({
    id: LAYERS.buses, type: "symbol", source: SOURCES.buses,
    layout: {
      "icon-image": ["get", "icon"], "icon-rotate": ["get", "bearing"], "icon-rotation-alignment": "map",
      "icon-size": ["interpolate", ["linear"], ["zoom"], 11, 0.75, 14, 1.1, 17, 1.4], "icon-allow-overlap": true,
    },
  });
  if (!map.getLayer(LAYERS.labels)) map.addLayer({
    id: LAYERS.labels, type: "symbol", source: SOURCES.buses, minzoom: 13,
    layout: { "text-field": ["get", "route"], "text-font": [LABEL_FONT], "text-size": ["interpolate", ["linear"], ["zoom"], 13, 10, 17, 13], "text-offset": [0, 0.2], "text-allow-overlap": true },
    paint: { "text-color": "#ffffff" },
  });
  for (const id of Object.values(LAYERS)) map.setLayoutProperty(id, "visibility", s.on ? "visible" : "none");
}

/** Shows or hides live buses, fetching fresh positions when shown; call again to refresh.
 *  Returns the buses now on the map's data (empty when the feed is unavailable). */
export async function setBusesVisible(map: MapLibre, on: boolean): Promise<Bus[]> {
  const s = stateOf(map);
  s.on = on;
  if (on) {
    const { buses } = (await fetch("/api/buses").then((r) => r.json()).catch(() => ({ buses: [] }))) as { buses?: Bus[] };
    s.buses = Array.isArray(buses) ? buses : [];
  }
  apply(map);
  return s.buses;
}

/** Shows only these routes, with their lines; an empty list shows every bus. */
export async function setPickedRoutes(map: MapLibre, routes: string[]) {
  const s = stateOf(map);
  await Promise.all(routes.filter((r) => !s.shapes.has(r)).map(async (r) => {
    const shape = (await fetch(`/stm-routes/${encodeURIComponent(r)}.json`).then((res) => (res.ok ? res.json() : null)).catch(() => null)) as RouteShape | null;
    if (shape) s.shapes.set(r, shape);
  }));
  s.picked = routes.slice(0, MAX_PICKED);
  apply(map);
}

/** Routes of buses within ~1.5 km of McGill's downtown campus, closest first (a fixed point, never the viewer). */
export function nearbyRoutes(buses: Bus[]): string[] {
  const km = (b: Bus) => Math.hypot((b.lat - 45.5048) * 111.2, (b.lng + 73.5772) * 78);
  return [...new Set(buses.filter((b) => km(b) < 1.5).sort((a, b) => km(a) - km(b)).map((b) => b.route))];
}

const routeNames = new Map<string, string>();
let routeIndex: Promise<RouteInfo[]> | null = null;
/** Every STM bus route, for the picker. Loaded once. */
export function loadRouteIndex(): Promise<RouteInfo[]> {
  routeIndex ??= fetch("/stm-routes/index.json")
    .then((r) => (r.ok ? r.json() : []))
    .then((list: RouteInfo[]) => { list.forEach((r) => routeNames.set(r.id, r.name)); return list; })
    .catch(() => { routeIndex = null; return []; });
  return routeIndex;
}
