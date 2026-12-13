import assert from "node:assert/strict";
import test from "node:test";
import { MAX_AGE_S, parseBusFeed } from "../lib/stm-buses.ts";

// A tiny protobuf encoder, enough to build GTFS-RT VehiclePositions fixtures.
const varint = (n) => { const out = []; while (n >= 0x80) { out.push((n % 128) | 0x80); n = Math.floor(n / 128); } out.push(n); return out; };
const key = (no, wire) => varint(no * 8 + wire);
const vint = (no, n) => [...key(no, 0), ...varint(n)];
const msg = (no, bytes) => [...key(no, 2), ...varint(bytes.length), ...bytes];
const str = (no, s) => msg(no, [...new TextEncoder().encode(s)]);
const f32 = (no, x) => { const b = new Uint8Array(4); new DataView(b.buffer).setFloat32(0, x, true); return [...key(no, 5), ...b]; };
const f64 = (no) => [...key(no, 1), 0, 0, 0, 0, 0, 0, 0, 0];

const now = 1_800_000_000;
const vehicle = ({ id = "40064", route = "24", lat = 45.5048, lng = -73.5772, bearing = 31, at = now - 20 } = {}) =>
  msg(4, [
    ...msg(1, [...str(1, "trip-1"), ...str(5, route), ...vint(6, 0)]),
    ...msg(2, [...f32(1, lat), ...f32(2, lng), ...f32(3, bearing), ...f64(4), ...f32(5, 7.5)]),
    ...vint(3, 41),
    ...(at === null ? [] : vint(5, at)),
    ...str(7, "51951"),
    ...msg(8, str(1, id)),
    ...vint(9, 1),
  ]);
const entity = (id, body) => msg(2, [...str(1, id), ...body]);
const feed = (...entities) => new Uint8Array([...msg(1, [...str(1, "2.0"), ...vint(3, now - 5)]), ...entities.flat()]);

test("decodes route, position, bearing and time for each bus", () => {
  const buses = parseBusFeed(feed(entity("e1", vehicle()), entity("e2", vehicle({ id: "40100", route: "144", lat: 45.51, lng: -73.57, bearing: 270.4 }))), now);
  assert.deepEqual(buses, [
    { id: "40064", route: "24", lat: 45.5048, lng: -73.5772, bearing: 31, at: now - 20 },
    { id: "40100", route: "144", lat: 45.51, lng: -73.57, bearing: 270, at: now - 20 },
  ]);
});

test("drops stale, out-of-town and route-less positions", () => {
  const buses = parseBusFeed(feed(
    entity("old", vehicle({ at: now - MAX_AGE_S - 1 })),
    entity("far", vehicle({ lat: 46.8, lng: -71.2 })),
    entity("noroute", vehicle({ route: "" })),
    entity("nopos", msg(4, msg(1, str(5, "80")))),
    entity("ok", vehicle({ id: "ok" })),
  ), now);
  assert.deepEqual(buses.map((b) => b.id), ["ok"]);
});

test("falls back to the feed time when a vehicle has none", () => {
  assert.equal(parseBusFeed(feed(entity("e", vehicle({ at: null }))), now)[0].at, now - 5);
});

test("rejects truncated or malformed bytes", () => {
  assert.equal(parseBusFeed(new Uint8Array([0x12, 0x05, 1]), now), null);
  assert.equal(parseBusFeed(new Uint8Array([0x0b]), now), null); // wire type 3 is not supported
  assert.deepEqual(parseBusFeed(new Uint8Array(), now), []);
});
