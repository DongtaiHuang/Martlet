import { BUILDINGS, CORE_BBOX, LANDMARKS, STATIONS, TUNNELS, type LngLat, type ResoBuilding, type ResoLandmark, type ResoStation } from "./reso-data.ts";

export type ResoData = { stations: ResoStation[]; buildings: ResoBuilding[]; tunnels: LngLat[][]; landmarks: ResoLandmark[] };

const SHIPPED: ResoData = { stations: STATIONS, buildings: BUILDINGS, tunnels: TUNNELS, landmarks: LANDMARKS };

const inCore = ([lng, lat]: LngLat) => lng >= CORE_BBOX[0] && lng <= CORE_BBOX[2] && lat >= CORE_BBOX[1] && lat <= CORE_BBOX[3];

/** Problems with the data, one message each; empty when it is consistent. */
export function validateReso(data: ResoData = SHIPPED): string[] {
  const errors: string[] = [];
  const names = new Map<string, string>();
  for (const { id, name } of [...data.stations, ...data.buildings, ...data.landmarks]) {
    if (names.has(id)) errors.push(`duplicate id: ${id}`);
    names.set(id, name);
  }
  for (const b of data.buildings) {
    if (!inCore(b.at)) errors.push(`building ${b.id} is outside the core`);
    for (const to of b.connects) {
      if (!names.has(to)) errors.push(`building ${b.id} connects to unknown ${to}`);
    }
  }
  data.tunnels.forEach((t, i) => {
    if (!t.every(inCore)) errors.push(`tunnel ${i} leaves the core`);
  });
  for (const l of data.landmarks) {
    if (!inCore(l.at)) errors.push(`landmark ${l.id} is outside the core`);
    if (!data.buildings.some((b) => b.id === l.buildingId)) errors.push(`landmark ${l.id} is in unknown building ${l.buildingId}`);
  }
  return errors;
}

/** Buildings and stations reachable indoors from `id`, in both directions, sorted by name. */
export function connectionsFor(id: string, data: ResoData = SHIPPED): { id: string; name: string }[] {
  const ids = new Set<string>();
  for (const b of data.buildings) {
    if (b.id === id) b.connects.forEach((to) => ids.add(to));
    else if (b.connects.includes(id)) ids.add(b.id);
  }
  const named = [...data.stations, ...data.buildings];
  return [...ids]
    .map((to) => ({ id: to, name: named.find((n) => n.id === to)?.name ?? to }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** The area RÉSO Guess accepts guesses in; migration 052's submit_reso_guess enforces the same box. */
export const GUESS_AREA: [number, number, number, number] = [-73.60, 45.48, -73.54, 45.53];

export function inGuessArea(lng: number, lat: number): boolean {
  const [w, s, e, n] = GUESS_AREA;
  return lng >= w && lng <= e && lat >= s && lat <= n;
}
