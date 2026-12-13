// Dev-only: turns the STM's static GTFS (https://www.stm.info/en/about/developers, CC BY 4.0) into
// the bus route files the Explore map loads on demand (ADR 0076). Never imported by the app.
// Usage: download gtfs_stm.zip, unzip routes.txt, trips.txt and shapes.txt into a folder, then
//        node scripts/import-stm-routes.mjs <folder>
// Writes public/stm-routes/index.json (every bus route), public/stm-routes/<route>.json (its
// most-used shape per direction, simplified to ~5 m) and public/stm-routes/all.json (every route's
// paths at ~10 m, for the "All route paths" view). Re-run when the STM changes its network.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) { console.error("Usage: node scripts/import-stm-routes.mjs <unzipped GTFS folder>"); process.exit(1); }
const OUT = "public/stm-routes";
const TOLERANCE = 0.00005; // degrees, about 5 m
const ALL_TOLERANCE = 0.0001; // about 10 m, for all.json

/** Rows of a GTFS CSV as objects. Handles quoted fields and a UTF-8 BOM. */
function csv(file) {
  const text = readFileSync(join(dir, file), "utf8").replace(/^﻿/, "");
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

/** Douglas–Peucker on [lng, lat] points. */
function simplify(points, tol) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a], [bx, by] = points[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-12;
    let worst = -1, at = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * points[i][0] - dx * points[i][1] + bx * ay - by * ax) / len;
      if (d > worst) { worst = d; at = i; }
    }
    if (worst > tol) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return points.filter((_, i) => keep[i]);
}

const round = (n) => Math.round(n * 1e5) / 1e5;

const routes = csv("routes.txt").filter((r) => r.route_type === "3"); // buses only; metro is ADR 0072/0075
const busIds = new Set(routes.map((r) => r.route_id));

// Most-used shape (and its headsign) per route and direction.
const counts = new Map();
for (const t of csv("trips.txt")) {
  if (!busIds.has(t.route_id) || !t.shape_id) continue;
  const key = `${t.route_id}|${t.direction_id}`;
  const byShape = counts.get(key) ?? new Map();
  const entry = byShape.get(t.shape_id) ?? { n: 0, headsign: t.trip_headsign };
  entry.n++;
  byShape.set(t.shape_id, entry);
  counts.set(key, byShape);
}
const wanted = new Map(); // shape_id -> { route, direction, headsign }
for (const [key, byShape] of counts) {
  const [route, direction] = key.split("|");
  const [shapeId, { headsign }] = [...byShape].sort((a, b) => b[1].n - a[1].n)[0];
  wanted.set(shapeId, { route, direction: Number(direction), headsign });
}

const points = new Map();
for (const p of csv("shapes.txt")) {
  if (!wanted.has(p.shape_id)) continue;
  const list = points.get(p.shape_id) ?? [];
  list.push([Number(p.shape_pt_sequence), Number(p.shape_pt_lon), Number(p.shape_pt_lat)]);
  points.set(p.shape_id, list);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const index = [];
const all = [];
let bytes = 0;
for (const r of routes) {
  const shapes = [...wanted]
    .filter(([, w]) => w.route === r.route_id)
    .sort((a, b) => a[1].direction - b[1].direction)
    .map(([shapeId, w]) => ({ headsign: w.headsign, raw: (points.get(shapeId) ?? []).sort((a, b) => a[0] - b[0]).map(([, lng, lat]) => [lng, lat]) }));
  const line = (raw, tol) => simplify(raw, tol).map(([lng, lat]) => [round(lng), round(lat)]);
  const directions = shapes.map((d) => ({ headsign: d.headsign, line: line(d.raw, TOLERANCE) })).filter((d) => d.line.length > 1);
  if (!directions.length) continue;
  const json = JSON.stringify({ id: r.route_id, name: r.route_long_name, directions });
  bytes += json.length;
  writeFileSync(join(OUT, `${r.route_id}.json`), json);
  // 781B7D is the STM colour for its "10 minutes max" frequent routes.
  const frequent = r.route_color.toUpperCase() === "781B7D";
  index.push({ id: r.route_id, name: r.route_long_name, frequent });
  all.push({ id: r.route_id, frequent, lines: shapes.map((d) => line(d.raw, ALL_TOLERANCE)).filter((l) => l.length > 1) });
}
index.sort((a, b) => Number(a.id) - Number(b.id) || a.id.localeCompare(b.id));
writeFileSync(join(OUT, "index.json"), JSON.stringify(index));
writeFileSync(join(OUT, "all.json"), JSON.stringify(all));
console.error(`${index.length} routes, ${(bytes / 1024).toFixed(0)} KB of shapes`);
