// Dev-only: pulls a draft of the downtown RÉSO tunnels and the Montreal metro from OpenStreetMap
// (© OpenStreetMap contributors, ODbL) through the public Overpass API, and writes it as JSON for
// hand-curation into lib/reso-data.ts. Never imported by the app.
// Usage: node scripts/import-reso.mjs > reso-draft.json   (raw draft, for curating lib/reso-data.ts)
//        node scripts/import-reso.mjs --ts > lib/reso-osm.ts (regenerates the metro and tunnel geometry)
//        node scripts/import-reso.mjs --from reso-draft.json > lib/reso-osm.ts (same, from a saved draft)
import { readFileSync } from "node:fs";
const CORE = "45.495,-73.582,45.511,-73.562"; // south,west,north,east (matches CORE_BBOX)
const CORE_BBOX = [-73.582, 45.495, -73.562, 45.511];
const CITY = "45.40,-73.80,45.70,-73.45";

// Connected buildings and landmarks whose centres we look up (curated by hand afterwards).
const PLACES = "Centre Eaton|Cours Mont-Royal|Montréal Trust|Place Ville Marie|Gare Centrale|Place Bonaventure|Complexe Desjardins|Place des Arts|Centre Bell|Gare Windsor|Promenades Cathédrale|Christ Church|Place des Arts|1000 de La Gauchetière|La Gauchetière|René-Lévesque|Time Out|Cathcart|Musée d'art contemporain|Reine Elizabeth|Queen Elizabeth";

const query = `[out:json][timeout:90];
(
  way["highway"~"^(footway|corridor|steps|pedestrian|elevator)$"]["tunnel"~"^(yes|building_passage)$"](${CORE});
  way["highway"="corridor"](${CORE});
  way["highway"]["level"~"^-"](${CORE});
  way["indoor"="corridor"](${CORE});
)->.tunnels;
.tunnels out geom;
relation["route"="subway"](${CITY})->.metro;
.metro out geom;
node["railway"="station"]["station"="subway"](${CITY});
out;
nwr["name"~"${PLACES}"](${CORE});
out center tags;
`;

const round = (n) => Math.round(n * 1e5) / 1e5;

// The public server asks for exponential backoff when it is busy.
async function overpass(q, wait = 5000) {
  for (let attempt = 0; attempt < 5; attempt++, wait *= 2) {
    const res = await fetch(process.env.OVERPASS_URL ?? "https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "martlet-reso-import/1.0" },
      body: "data=" + encodeURIComponent(q),
    });
    if (res.ok) return res.json();
    if (res.status !== 429 && res.status < 500) throw new Error(`Overpass ${res.status}: ${await res.text()}`);
    console.error(`Overpass ${res.status}, retrying in ${wait / 1000}s`);
    await new Promise((r) => setTimeout(r, wait));
  }
  throw new Error("Overpass still busy; try again later");
}

async function main() {
  const from = process.argv.indexOf("--from");
  if (from > 0) {
    // Rebuild from a saved draft without asking Overpass again.
    const { tunnels, metro, stations } = JSON.parse(readFileSync(process.argv[from + 1], "utf8"));
    return void process.stdout.write(toTs(tunnels, metro, stations));
  }
  const { elements } = await overpass(query);

  const tunnels = elements
    .filter((e) => e.type === "way" && e.geometry)
    .map((e) => ({ osm: e.id, name: e.tags?.name ?? null, level: e.tags?.level ?? null, coords: e.geometry.map((p) => [round(p.lon), round(p.lat)]) }));

  const metro = elements
    .filter((e) => e.type === "relation" && e.members)
    .map((e) => ({
      name: e.tags?.name, colour: e.tags?.colour, ref: e.tags?.ref,
      ways: e.members.filter((m) => m.type === "way" && m.geometry).map((m) => m.geometry.map((p) => [round(p.lon), round(p.lat)])),
    }));

  const stations = elements
    .filter((e) => e.type === "node" && e.tags?.station === "subway")
    .map((e) => ({ name: e.tags?.name, at: [round(e.lon), round(e.lat)] }));

  const places = elements
    .filter((e) => (e.center || (e.type === "node" && e.tags?.station !== "subway")) && e.tags?.name)
    .filter((e) => !e.tags.highway && !e.tags.public_transport && e.tags.amenity !== "bicycle_rental" && e.tags.railway !== "stop")
    .map((e) => ({ name: e.tags?.name, kind: e.tags?.shop ?? e.tags?.building ?? e.tags?.amenity ?? e.tags?.railway ?? null, at: [round(e.center?.lon ?? e.lon), round(e.center?.lat ?? e.lat)] }));

  if (process.argv.includes("--ts")) process.stdout.write(toTs(tunnels, metro, stations));
  else process.stdout.write(JSON.stringify({ fetched: new Date().toISOString(), tunnels, metro, stations, places }, null, 1));
}

const LINE_BY_REF = { 1: "green", 2: "orange", 4: "yellow", 5: "blue" };
const metres = (a, b) => Math.hypot((a[0] - b[0]) * 78_700, (a[1] - b[1]) * 111_200); // fine at Montreal's latitude
function toSegment(p, a, b) {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len)) : 0;
  return metres(p, [a[0] + t * dx, a[1] + t * dy]);
}
const inCore = ([lng, lat]) => lng >= CORE_BBOX[0] && lng <= CORE_BBOX[2] && lat >= CORE_BBOX[1] && lat <= CORE_BBOX[3];
const slug = (s) => s.replace(/^Station /, "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function toTs(tunnels, metro, stations) {
  // One direction per line is enough to draw it.
  const lines = new Map();
  for (const r of metro) {
    const line = LINE_BY_REF[r.ref];
    if (line && (!lines.has(line) || lines.get(line).length < r.ways.length)) lines.set(line, r.ways);
  }
  const near = (at, ways) => ways.some((w) => w.some((p, i) => i > 0 && toSegment(at, w[i - 1], p) < 120));
  const stationRows = stations
    .map((s) => ({ id: slug(s.name), name: s.name.replace(/^Station /, ""), lines: [...lines].filter(([, ways]) => near(s.at, ways)).map(([l]) => l).sort(), at: s.at }))
    .filter((s) => s.lines.length)
    .sort((a, b) => a.id.localeCompare(b.id));
  // Underground only: a negative level, or no level (matched by tunnel/corridor tags), wholly inside the core.
  const tunnelRows = tunnels.filter((t) => (t.level == null || /-/.test(t.level)) && t.coords.every(inCore)).map((t) => t.coords);
  const j = (v) => JSON.stringify(v);
  return `// Generated by scripts/import-reso.mjs on ${new Date().toISOString().slice(0, 10)}; do not edit by hand.
// © OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright).
import type { LngLat, MetroLine, ResoStation } from "./reso-data.ts";

export const OSM_METRO_LINES: { line: MetroLine; ways: LngLat[][] }[] = [
${[...lines].sort().map(([line, ways]) => `  { line: ${j(line)}, ways: ${j(ways)} },`).join("\n")}
];

export const OSM_STATIONS: ResoStation[] = [
${stationRows.map((s) => `  ${j(s)},`).join("\n")}
];

export const OSM_TUNNELS: LngLat[][] = [
${tunnelRows.map((t) => `  ${j(t)},`).join("\n")}
];
`;
}

main().catch((err) => { console.error(err); process.exit(1); });
