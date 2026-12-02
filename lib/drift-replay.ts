// Watching a finished Drift race back (ADR 0067): the replay clock, the camera modes and the
// check on the server's payload. Pure, so node --test can import it.
import { GHOST_HZ, type GhostState } from "./drift-ghost.ts";
import { TRACK_IDS, type TrackId } from "./drift-tracks.ts";

export type ReplayDriver = { seat: number; name: string; score: number | null; path: number[] };
export type Replay = { code: string; track: TrackId; players: ReplayDriver[] };

export const REPLAY_SPEEDS = [0.5, 1, 2] as const;

const MAX_PATH = 4000;

/** Reads `get_drift_replay()`'s JSON. Drivers with a malformed path or seat are dropped. */
export function readReplay(raw: unknown): Replay | null {
  const r = raw as { code?: unknown; track?: unknown; players?: unknown } | null;
  if (!r || typeof r !== "object" || typeof r.code !== "string") return null;
  if (!(TRACK_IDS as readonly unknown[]).includes(r.track) || !Array.isArray(r.players)) return null;
  const players: ReplayDriver[] = [];
  for (const p of r.players as Partial<ReplayDriver>[]) {
    if (!p || !Number.isInteger(p.seat) || p.seat! < 1 || p.seat! > 4) continue;
    const path = p.path;
    if (!Array.isArray(path) || path.length === 0 || path.length % 4 !== 0 || path.length > MAX_PATH) continue;
    if (!path.every((v) => typeof v === "number" && Number.isFinite(v))) continue;
    players.push({ seat: p.seat!, name: typeof p.name === "string" ? p.name : "Martlet Student", score: typeof p.score === "number" ? p.score : null, path });
  }
  return { code: r.code, track: r.track as TrackId, players };
}

/** Seconds from the first sample to the last of the longest path. */
export function replayDuration(players: readonly ReplayDriver[]): number {
  const samples = Math.max(0, ...players.map((p) => Math.floor(p.path.length / 4)));
  return samples > 1 ? (samples - 1) / GHOST_HZ : 0;
}

/** Moves the replay clock on by `dt` seconds of real time at `speed`, staying within the replay. */
export function advanceClock(t: number, dt: number, speed: number, duration: number): { t: number; ended: boolean } {
  const next = Math.min(duration, Math.max(0, t + dt * speed));
  return { t: next, ended: next >= duration };
}

/** The next (or previous) seat in the list, wrapping round; the first one if `current` isn't in it. */
export function nextSeat(seats: readonly number[], current: number | null, dir: 1 | -1): number | null {
  if (seats.length === 0) return null;
  const i = current === null ? -1 : seats.indexOf(current);
  if (i < 0) return seats[0];
  return seats[(i + dir + seats.length) % seats.length];
}

export type CamPose = { position: [number, number, number]; look: [number, number, number] };

/** Behind the car and a little above it, looking down the road like the live chase camera, aimed a bit low so the car sits clear of the controls. */
export function followPose(s: GhostState): CamPose {
  const fx = Math.sin(s.heading), fz = Math.cos(s.heading);
  return { position: [s.x - fx * 10.5, 4.4, s.z - fz * 10.5], look: [s.x + fx * 4, -3, s.z + fz * 4] };
}

export type Orbit = { yaw: number; pitch: number; dist: number; target: [number, number] };

export const ORBIT_LIMITS = { minPitch: 0.15, maxPitch: 1.3, minDist: 6, maxDist: 120 } as const;

/** Keeps the free camera above the ground and close enough that the map layer still lines up. */
export function clampOrbit(o: Orbit): Orbit {
  const { minPitch, maxPitch, minDist, maxDist } = ORBIT_LIMITS;
  return { ...o, pitch: Math.min(maxPitch, Math.max(minPitch, o.pitch)), dist: Math.min(maxDist, Math.max(minDist, o.dist)) };
}

/** A point on a sphere around the target, looking at it. */
export function orbitPose(o: Orbit): CamPose {
  const [tx, tz] = o.target;
  const flat = Math.cos(o.pitch) * o.dist;
  return {
    position: [tx + Math.sin(o.yaw) * flat, 1 + Math.sin(o.pitch) * o.dist, tz + Math.cos(o.yaw) * flat],
    look: [tx, 1, tz],
  };
}

/** High above the middle of all the cars, high enough to fit them in. */
export function overviewPose(states: readonly GhostState[]): CamPose {
  if (states.length === 0) return { position: [0, 60, -9], look: [0, 0, 0] };
  const xs = states.map((s) => s.x), zs = states.map((s) => s.z);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
  const height = Math.max(40, span * 1.25);
  return { position: [cx, height, cz - height * 0.15], look: [cx, 0, cz] };
}
