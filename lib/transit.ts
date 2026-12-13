// Getting around Montréal: the nearest metro station to a meetup or place, the metro as a map
// layer, and BIXI bike-share stations. Distances are from a meetup's or place's own coordinates,
// never the viewer's position (ADR 0008). Pure, so node --test can import it.
import { LINE_COLOURS, type LngLat, type ResoStation } from "./reso-data.ts";
import { OSM_METRO_LINES, OSM_STATIONS } from "./reso-osm.ts";

const EARTH_RADIUS_M = 6_371_000;
/** Beyond this, "nearest metro" isn't useful advice. */
const MAX_STATION_METRES = 2000;
/** Streets aren't straight lines: walking ≈ 1.3 × the direct distance, at 80 m a minute. */
const WALK_FACTOR = 1.3;
const WALK_METRES_PER_MINUTE = 80;

export function distanceMetres([lng1, lat1]: LngLat, [lng2, lat2]: LngLat): number {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

export type NearestStation = { station: ResoStation; metres: number; walkMinutes: number };

export function nearestStation(lat: number, lng: number, stations: readonly ResoStation[] = OSM_STATIONS): NearestStation | null {
  let best: NearestStation | null = null;
  for (const station of stations) {
    const metres = distanceMetres([lng, lat], station.at);
    if (metres <= MAX_STATION_METRES && (!best || metres < best.metres)) {
      best = { station, metres, walkMinutes: Math.max(1, Math.round((metres * WALK_FACTOR) / WALK_METRES_PER_MINUTE)) };
    }
  }
  return best;
}

type Feature<G> = { type: "Feature"; geometry: G; properties: Record<string, string> };
type Collection<G> = { type: "FeatureCollection"; features: Feature<G>[] };

/** The metro network as GeoJSON for MapLibre: line strings with a `colour`, and named stations. */
export function metroGeoJson(): {
  lines: Collection<{ type: "LineString"; coordinates: LngLat[] }>;
  stations: Collection<{ type: "Point"; coordinates: LngLat }>;
} {
  return {
    lines: {
      type: "FeatureCollection",
      features: OSM_METRO_LINES.flatMap(({ line, ways }) => ways.map((coordinates) => ({
        type: "Feature" as const, geometry: { type: "LineString" as const, coordinates }, properties: { line, colour: LINE_COLOURS[line] },
      }))),
    },
    stations: {
      type: "FeatureCollection",
      features: OSM_STATIONS.map((s) => ({
        type: "Feature" as const, geometry: { type: "Point" as const, coordinates: s.at }, properties: { id: s.id, name: s.name, colour: LINE_COLOURS[s.lines[0]] },
      })),
    },
  };
}

export type BixiStation = { id: string; name: string; lat: number; lng: number; bikes: number; ebikes: number; docks: number; renting: boolean };

type GbfsFeed<T> = { data?: { stations?: T[] } } | null | undefined;
type GbfsInfo = { station_id: string; name: string; lat: number; lon: number };
type GbfsStatus = { station_id: string; num_bikes_available: number; num_ebikes_available?: number; num_docks_available: number; is_installed: number; is_renting: number };

/** Joins BIXI's GBFS station_information and station_status feeds; installed stations only. */
export function parseBixi(info: GbfsFeed<GbfsInfo>, status: GbfsFeed<GbfsStatus>): BixiStation[] {
  const byId = new Map((status?.data?.stations ?? []).map((s) => [s.station_id, s]));
  return (info?.data?.stations ?? []).flatMap((s) => {
    const st = byId.get(s.station_id);
    if (!st || !st.is_installed) return [];
    return [{
      id: s.station_id, name: s.name, lat: s.lat, lng: s.lon,
      bikes: st.num_bikes_available, ebikes: st.num_ebikes_available ?? 0, docks: st.num_docks_available, renting: st.is_renting === 1,
    }];
  });
}
