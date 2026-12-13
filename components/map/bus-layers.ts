// Live STM buses on the Explore map (ADR 0076), next to the metro and BIXI layers (ADR 0075).
// Positions come from /api/buses; route lines from public/stm-routes (scripts/import-stm-routes.mjs),
// loaded only for the routes the student picks. Layers are re-added after every style swap.
import { Popup, type Map as MapLibre, type MapLayerMouseEvent, type MapMouseEvent } from "maplibre-gl";
import type { Bus } from "@/lib/stm-buses";
import { routesUnderTap, type RouteInfo } from "@/lib/bus-route-picks";
import { keepTransitOnTop } from "./layer-order";

export type { RouteInfo };
type RouteShape = { id: string; name: string; directions: { headsign: string; line: [number, number][] }[] };
type Collection = { type: "FeatureCollection"; features: unknown[] };
type AllRoutes = { id: string; frequent: boolean; lines: [number, number][][] }[];
type State = { on: boolean; buses: Bus[]; picked: string[]; shapes: Map<string, RouteShape>; allOn: boolean; all?: Collection; onPick?: (route: string) => void };

/** Colours for picked routes, in pick order; unfiltered buses use BUS_COLOUR. */
export const ROUTE_COLOURS = ["#d62828", "#2a9d8f", "#f77f00", "#6a4c93", "#1d3557", "#bc4b51"];
export const MAX_PICKED = ROUTE_COLOURS.length;
const BUS_COLOUR = "#1e40af";
const LABEL_FONT = "Noto Sans Regular"; // the font both OpenFreeMap styles serve (see ResoMap)
const LAYERS = {
  all: "bus-all-routes", allHover: "bus-all-hover", allHit: "bus-all-hit", allLabels: "bus-all-labels",
  routes: "bus-routes", routesHit: "bus-routes-hit", routeLabels: "bus-route-labels",
  buses: "bus-positions", labels: "bus-labels",
} as const;
/** Layers of the "All route paths" view, shown only while it is on. */
const ALL_PATH_LAYERS: string[] = [LAYERS.all, LAYERS.allHover, LAYERS.allHit, LAYERS.allLabels];
/** Invisible, wide copies of the paths, so a finger can hit a 1 px line. */
const HIT_LAYERS = [LAYERS.allHit, LAYERS.routesHit];
const HIT_WIDTH = 16;
const SOURCES = { all: "bus-all-routes", routes: "bus-routes", buses: "bus-positions" } as const;
/** The STM's own colours: regular routes, and its "10 minutes max" frequent routes. */
export const STM_BLUE = "#009ee0", STM_FREQUENT = "#781b7d";

const states = new WeakMap<MapLibre, State>();

export const routeColour = (picked: string[], route: string) => {
  const i = picked.indexOf(route);
  return i < 0 ? BUS_COLOUR : ROUTE_COLOURS[i];
};

function stateOf(map: MapLibre): State {
  let s = states.get(map);
  if (s) return s;
  s = { on: false, buses: [], picked: [], shapes: new Map(), allOn: false };
  states.set(map, s);
  map.on("style.load", () => apply(map));
  map.on("mouseenter", LAYERS.buses, () => { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", LAYERS.buses, () => { map.getCanvas().style.cursor = ""; });
  map.on("click", LAYERS.buses, (e) => popup(map, e));
  for (const id of HIT_LAYERS) {
    map.on("mouseenter", id, () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", id, () => { map.getCanvas().style.cursor = ""; });
  }
  // Desktop: the path under the pointer is drawn thicker.
  map.on("mousemove", LAYERS.allHit, (e) => setHover(map, String(e.features?.[0]?.properties?.route ?? "")));
  map.on("mouseleave", LAYERS.allHit, () => setHover(map, ""));
  map.on("click", (e) => void routesPopup(map, e));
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

function setHover(map: MapLibre, route: string) {
  if (map.getLayer(LAYERS.allHover)) map.setFilter(LAYERS.allHover, ["==", ["get", "route"], route]);
}

/** Popup listing every route path under a tap, each with its colour, number and name, and a
 *  button to show only that route's buses. Taps on a bus open the bus popup instead. */
async function routesPopup(map: MapLibre, e: MapMouseEvent) {
  const s = states.get(map);
  const layers = HIT_LAYERS.filter((id) => map.getLayer(id));
  if (!s?.on || !layers.length) return;
  if (map.getLayer(LAYERS.buses) && map.queryRenderedFeatures(e.point, { layers: [LAYERS.buses] }).length) return;
  const { x, y } = e.point, r = 4;
  const hits = map.queryRenderedFeatures([[x - r, y - r], [x + r, y + r]], { layers });
  if (!hits.length) return;
  const routes = routesUnderTap(hits.map((f) => f.properties ?? {}), s.picked, await loadRouteIndex());
  const popup = new Popup({ offset: 8, maxWidth: "280px" });
  const box = document.createElement("div");
  const title = document.createElement("p");
  title.className = "text-xs opacity-70";
  title.textContent = routes.length > 1 ? `${routes.length} bus routes here` : "Bus route";
  const list = document.createElement("ul");
  list.className = "mt-1 space-y-1.5";
  for (const route of routes) {
    const item = document.createElement("li");
    item.className = "flex items-center gap-2";
    const swatch = document.createElement("span");
    swatch.setAttribute("aria-hidden", "true");
    swatch.className = "inline-block h-3 w-5 shrink-0 rounded-sm";
    swatch.style.background = route.picked ? routeColour(s.picked, route.id) : route.frequent ? STM_FREQUENT : STM_BLUE;
    const label = document.createElement("span");
    label.className = "min-w-0 flex-1 text-sm";
    const number = document.createElement("strong");
    number.textContent = route.id;
    label.append(number, `${route.name ? ` ${route.name}` : ""}${route.frequent ? " · 10 min max" : ""}`);
    item.append(swatch, label);
    if (!route.picked && s.onPick && s.picked.length < MAX_PICKED) {
      const pick = document.createElement("button");
      pick.type = "button";
      pick.className = "shrink-0 text-xs font-semibold underline";
      pick.textContent = "Show buses";
      pick.setAttribute("aria-label", `Show only route ${route.id}'s buses`);
      pick.addEventListener("click", () => { s.onPick?.(route.id); popup.remove(); });
      item.append(pick);
    }
    list.append(item);
  }
  const credit = document.createElement("p");
  credit.className = "mt-1.5 text-xs opacity-70";
  credit.textContent = "Data: STM (GTFS)";
  box.append(title, list, credit);
  popup.setLngLat(e.lngLat).setDOMContent(box).addTo(map);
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
  if (s.all) setData(map, SOURCES.all, s.all, "STM");
  if (s.all && !map.getLayer(LAYERS.all)) map.addLayer({
    id: LAYERS.all, type: "line", source: SOURCES.all, layout: { "line-join": "round", "line-cap": "round" },
    paint: {
      "line-color": ["case", ["get", "frequent"], STM_FREQUENT, STM_BLUE],
      "line-width": ["interpolate", ["linear"], ["zoom"], 11, 0.8, 16, 2.5], "line-opacity": 0.55,
    },
  });
  if (s.all && !map.getLayer(LAYERS.allHover)) map.addLayer({
    id: LAYERS.allHover, type: "line", source: SOURCES.all, filter: ["==", ["get", "route"], ""],
    layout: { "line-join": "round", "line-cap": "round" },
    paint: { "line-color": ["case", ["get", "frequent"], STM_FREQUENT, STM_BLUE], "line-width": ["interpolate", ["linear"], ["zoom"], 11, 3, 16, 6] },
  });
  if (s.all && !map.getLayer(LAYERS.allHit)) map.addLayer({
    id: LAYERS.allHit, type: "line", source: SOURCES.all, paint: { "line-color": "#000000", "line-opacity": 0, "line-width": HIT_WIDTH },
  });
  // Route numbers along every path once the map is zoomed to street level.
  if (s.all && !map.getLayer(LAYERS.allLabels)) map.addLayer({
    id: LAYERS.allLabels, type: "symbol", source: SOURCES.all, minzoom: 14,
    layout: { "symbol-placement": "line", "symbol-spacing": 300, "text-field": ["get", "route"], "text-font": [LABEL_FONT], "text-size": 11 },
    paint: { "text-color": ["case", ["get", "frequent"], STM_FREQUENT, STM_BLUE], "text-halo-color": "#ffffff", "text-halo-width": 2 },
  });
  if (!map.getLayer(LAYERS.routes)) map.addLayer({
    id: LAYERS.routes, type: "line", source: SOURCES.routes, layout: { "line-join": "round", "line-cap": "round" },
    paint: { "line-color": ["get", "colour"], "line-width": ["interpolate", ["linear"], ["zoom"], 11, 2, 16, 5], "line-opacity": 0.8 },
  });
  if (!map.getLayer(LAYERS.routesHit)) map.addLayer({
    id: LAYERS.routesHit, type: "line", source: SOURCES.routes, paint: { "line-color": "#000000", "line-opacity": 0, "line-width": HIT_WIDTH },
  });
  // Picked routes: the number repeats along the path, white on the route's colour (like its chip).
  if (!map.getLayer(LAYERS.routeLabels)) map.addLayer({
    id: LAYERS.routeLabels, type: "symbol", source: SOURCES.routes, minzoom: 11,
    layout: { "symbol-placement": "line", "symbol-spacing": 220, "text-field": ["get", "route"], "text-font": [LABEL_FONT], "text-size": 12 },
    paint: { "text-color": "#ffffff", "text-halo-color": ["get", "colour"], "text-halo-width": 3 },
  });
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
  for (const id of Object.values(LAYERS)) {
    const on = s.on && (!ALL_PATH_LAYERS.includes(id) || s.allOn);
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  }
  keepTransitOnTop(map);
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
/** Draws every route's path (thin, STM colours) under the picked ones. Loads all.json once.
 *  Returns false if it couldn't be loaded. */
export async function setAllRoutesVisible(map: MapLibre, on: boolean): Promise<boolean> {
  const s = stateOf(map);
  s.allOn = on;
  if (on && !s.all) {
    const all = (await fetch("/stm-routes/all.json").then((r) => (r.ok ? r.json() : null)).catch(() => null)) as AllRoutes | null;
    if (all) s.all = {
      type: "FeatureCollection",
      features: all.flatMap((r) => r.lines.map((line) => ({
        type: "Feature", geometry: { type: "LineString", coordinates: line }, properties: { route: r.id, frequent: r.frequent },
      }))),
    };
  }
  apply(map);
  return !on || Boolean(s.all);
}

/** Called when a student picks a route from the map ("Show only this route's buses"). */
export function onRoutePicked(map: MapLibre, pick: (route: string) => void) {
  stateOf(map).onPick = pick;
}

let routeIndex: Promise<RouteInfo[]> | null = null;
/** Every STM bus route, for the picker. Loaded once. */
export function loadRouteIndex(): Promise<RouteInfo[]> {
  routeIndex ??= fetch("/stm-routes/index.json")
    .then((r) => (r.ok ? r.json() : []))
    .then((list: RouteInfo[]) => { list.forEach((r) => routeNames.set(r.id, r.name)); return list; })
    .catch(() => { routeIndex = null; return []; });
  return routeIndex;
}
