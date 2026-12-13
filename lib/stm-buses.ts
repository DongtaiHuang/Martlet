// Live STM bus positions (ADR 0076). The STM publishes them as a GTFS-Realtime protobuf feed; this
// is a minimal decoder for just the fields the map needs, so no protobuf dependency is added.
// Field numbers: https://gtfs.org/documentation/realtime/proto/

export const STM_VEHICLES_URL = "https://api.stm.info/pub/od/gtfs-rt/ic/v2/vehiclePositions";
/** Positions older than this are dropped (bus out of service or lost signal). */
export const MAX_AGE_S = 300;

export type Bus = { id: string; route: string; lat: number; lng: number; bearing: number | null; at: number };

/** Montréal island and around: anything outside is a bad fix. */
const inMontreal = (lat: number, lng: number) => lat > 45.3 && lat < 45.8 && lng > -74.1 && lng < -73.4;

type Field = { no: number; wire: number; value: number | Uint8Array; at: number };

/** Reads the top-level fields of one protobuf message. Throws on truncated or malformed input. */
function* fields(buf: Uint8Array): Generator<Field> {
  let i = 0;
  const varint = () => {
    let result = 0, scale = 1;
    for (let n = 0; n < 10; n++) {
      if (i >= buf.length) throw new Error("truncated varint");
      const b = buf[i++];
      result += (b & 0x7f) * scale;
      if (b < 0x80) return result;
      scale *= 128;
    }
    throw new Error("varint too long");
  };
  while (i < buf.length) {
    const key = varint(), no = Math.floor(key / 8), wire = key % 8, at = i;
    if (wire === 0) yield { no, wire, value: varint(), at };
    else if (wire === 1) { i += 8; if (i > buf.length) throw new Error("truncated"); }
    else if (wire === 2) {
      const len = varint();
      if (i + len > buf.length) throw new Error("truncated bytes");
      yield { no, wire, value: buf.subarray(i, i + len), at };
      i += len;
    } else if (wire === 5) {
      if (i + 4 > buf.length) throw new Error("truncated fixed32");
      yield { no, wire, value: new DataView(buf.buffer, buf.byteOffset + i, 4).getFloat32(0, true), at };
      i += 4;
    } else throw new Error(`unsupported wire type ${wire}`);
  }
}

const text = (v: Field["value"]) => (v instanceof Uint8Array ? new TextDecoder().decode(v) : "");
const bytes = (v: Field["value"]) => (v instanceof Uint8Array ? v : new Uint8Array());

function vehiclePosition(buf: Uint8Array, entityId: string): Omit<Bus, "at"> & { at: number | null } | null {
  let route = "", id = entityId, lat: number | null = null, lng: number | null = null, bearing: number | null = null, at: number | null = null;
  for (const f of fields(buf)) {
    if (f.no === 1 && f.wire === 2) for (const t of fields(bytes(f.value))) { if (t.no === 5 && t.wire === 2) route = text(t.value); }
    else if (f.no === 2 && f.wire === 2) for (const p of fields(bytes(f.value))) {
      if (p.wire !== 5) continue;
      if (p.no === 1) lat = p.value as number;
      else if (p.no === 2) lng = p.value as number;
      else if (p.no === 3) bearing = p.value as number;
    }
    else if (f.no === 5 && f.wire === 0) at = f.value as number;
    else if (f.no === 8 && f.wire === 2) for (const v of fields(bytes(f.value))) { if (v.no === 1 && v.wire === 2) id = text(v.value) || id; }
  }
  if (lat === null || lng === null || !route) return null;
  return { id, route, lat, lng, bearing, at };
}

/** Buses with a fresh position in Montréal, from a GTFS-RT VehiclePositions feed. `now` in seconds.
 *  Returns null if the bytes aren't a readable feed. */
export function parseBusFeed(buf: Uint8Array, now: number): Bus[] | null {
  try {
    const buses: Bus[] = [];
    let headerAt: number | null = null;
    for (const f of fields(buf)) {
      if (f.no === 1 && f.wire === 2) for (const h of fields(bytes(f.value))) { if (h.no === 3 && h.wire === 0) headerAt = h.value as number; }
      if (f.no !== 2 || f.wire !== 2) continue;
      let entityId = "", vehicle: Uint8Array | null = null;
      for (const e of fields(bytes(f.value))) {
        if (e.no === 1 && e.wire === 2) entityId = text(e.value);
        else if (e.no === 4 && e.wire === 2) vehicle = bytes(e.value);
      }
      const bus = vehicle && vehiclePosition(vehicle, entityId);
      if (!bus || !inMontreal(bus.lat, bus.lng)) continue;
      const at = bus.at ?? headerAt;
      if (at === null || now - at > MAX_AGE_S) continue;
      buses.push({ ...bus, at, lat: round(bus.lat), lng: round(bus.lng), bearing: bus.bearing === null ? null : Math.round(bus.bearing) });
    }
    return buses;
  } catch {
    return null;
  }
}

const round = (n: number) => Math.round(n * 1e5) / 1e5;
