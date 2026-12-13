import assert from "node:assert/strict";
import test from "node:test";
import { OSM_STATIONS } from "../lib/reso-osm.ts";
import { distanceMetres, metroGeoJson, nearestStation, parseBixi } from "../lib/transit.ts";

test("distanceMetres is about 111 km per degree of latitude", () => {
  assert.ok(Math.abs(distanceMetres([-73.57, 45.5], [-73.57, 46.5]) - 111_195) < 100);
  assert.equal(distanceMetres([-73.57, 45.5], [-73.57, 45.5]), 0);
});

test("nearestStation finds McGill station from the Roddick Gates", () => {
  const near = nearestStation(45.50392, -73.57495, OSM_STATIONS);
  assert.equal(near?.station.id, "mcgill");
  assert.ok(near.metres > 100 && near.metres < 800, String(near.metres));
  assert.equal(near.walkMinutes, Math.max(1, Math.round((near.metres * 1.3) / 80)));
});

test("nearestStation is null beyond 2 km of any station", () => {
  assert.equal(nearestStation(45.4, -73.98, OSM_STATIONS), null);
  assert.equal(nearestStation(45.5, -73.57, []), null);
});

test("metroGeoJson colours lines and lists every station", () => {
  const { lines, stations } = metroGeoJson();
  assert.ok(lines.features.length >= 4);
  assert.ok(lines.features.every((f) => /^#[0-9a-f]{6}$/i.test(f.properties.colour)));
  assert.equal(stations.features.length, OSM_STATIONS.length);
  assert.deepEqual(stations.features[0].geometry.coordinates, OSM_STATIONS[0].at);
});

test("parseBixi joins information and status, dropping uninstalled stations", () => {
  const info = { data: { stations: [
    { station_id: "3", name: "Clark / Ontario", lat: 45.51, lon: -73.56, capacity: 19 },
    { station_id: "4", name: "Gone", lat: 45.52, lon: -73.57, capacity: 10 },
    { station_id: "5", name: "No status", lat: 45.53, lon: -73.58, capacity: 10 },
  ] } };
  const status = { data: { stations: [
    { station_id: "3", num_bikes_available: 4, num_ebikes_available: 1, num_docks_available: 15, is_installed: 1, is_renting: 1 },
    { station_id: "4", num_bikes_available: 0, num_ebikes_available: 0, num_docks_available: 0, is_installed: 0, is_renting: 0 },
  ] } };
  assert.deepEqual(parseBixi(info, status), [
    { id: "3", name: "Clark / Ontario", lat: 45.51, lng: -73.56, bikes: 4, ebikes: 1, docks: 15, renting: true },
  ]);
  assert.deepEqual(parseBixi({}, null), []);
});
