"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import { earn } from "@/components/achievements/earn";
import { useMapColorMode } from "@/components/map/map-mode";
import { Gamepad, HANDHELD_SCREEN, HANDHELD_SHELL, HandheldExit, useHandheld, type PadControl } from "@/components/pixel/Gamepad";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { passing, type NamedOutline } from "@/lib/drift-hud";
import { TRACK_IDS, TRACKS, signAt, type TrackId } from "@/lib/drift-tracks";
import { lngLatToWorld } from "@/lib/drift-map";
import { DriftMinimap } from "./DriftMinimap";
import { buildTrack, nearest, TRACK_WIDTH, type Track, driftAngle, forwardOf, onTrack as isOnTrack, RUN_SECONDS, speedOf, type Score } from "@/lib/drift";
import {
  createRaceAction, driftGhostsAction, finishRaceAction, joinRaceAction, leaveRaceAction, raceReplayAction, raceRoomAction, rematchRaceAction,
  startDriftRunAction, startRaceAction, submitDriftRunAction,
} from "@/app/play/drift/actions";
import type { RaceFinish, RaceRoom } from "@/lib/drift-race";
import { openRaceChannel, type RaceChannel, type RivalPose } from "@/lib/drift-race-channel";
import { DriftRacePanel } from "./DriftRacePanel";
import { ReplayControls } from "./ReplayControls";
import { ReplayRig, type ReplayMode } from "./ReplayRig";
import { clampOrbit, nextSeat, replayDuration, type Orbit, type Replay } from "@/lib/drift-replay";
import { GHOST_HZ, encodeSample, ghostAt, type Ghost } from "@/lib/drift-ghost";
import type { SubmitResult } from "@/lib/drift-scores";
import { Coupe, PAINTS, type Paint } from "./Coupe";
import { DriftEngine, SmokePool, type TouchKey } from "./engine";
import { DRIFT_SCORE_EVENT } from "./events";
import { TrackScene } from "./TrackScene";
import { PIXEL_CANVAS } from "@/components/pixel/pixel3d";
import type { Map as MapLibre } from "maplibre-gl";
import { DRIFT_FOV, createDriftMap, syncDriftMap } from "./drift-map";

// The tracks (ADR 0047, 0052), built once each.
const BUILT = Object.fromEntries(TRACK_IDS.map((id) => [id, buildTrack(TRACKS[id].loop)])) as Record<TrackId, Track>;
type Phase = "ready" | "countdown" | "running" | "paused" | "done";
interface Hud {
  score: number; current: number; multiplier: number; angle: number; speed: number; time: number; event: Score["lastEvent"]; offTrack: boolean;
  /** Where you are (ADR 0047): the street sign, the McGill building you're passing, and the car for the minimap. */
  street: string; passing: string | null; x: number; z: number; heading: number;
  /** The ghost you're racing (ADR 0050): its name, your lead in points, and where it is. */
  ghost: { name: string; lead: number; x: number; z: number; heading: number } | null;
  /** Friends in a live race (ADR 0053): where they are and their points so far. */
  rivals: { seat: number; score: number; x: number; z: number; heading: number; paint: number }[];
}
const emptyHud = (id: TrackId): Hud => ({
  score: 0, current: 0, multiplier: 1, angle: 0, speed: 0, time: RUN_SECONDS, event: "", offTrack: false,
  street: signAt(id, 0, BUILT[id].points.length), passing: null, x: BUILT[id].points[0].x, z: BUILT[id].points[0].z, heading: 0, ghost: null, rivals: [],
});
const SMOKE = 48, SKIDS = 1400;

/** Moves the car, wheels, camera, smoke and skid marks each frame, and advances the engine while running. */
/** A see-through coupe for the ghost: its own materials, made transparent once mounted. */
function GhostCoupe({ paint }: { paint: Paint }) {
  const group = useRef<THREE.Group>(null);
  useEffect(() => {
    group.current?.traverse((o) => {
      const mesh = o as THREE.Mesh;
      const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
      for (const m of mats) { m.transparent = true; m.opacity = 0.38; m.depthWrite = false; }
    });
  }, [paint]);
  return <group ref={group}><Coupe paint={paint} /></group>;
}

type Rival = RivalPose & { at: number };
const RIVAL_STALE_MS = 3000;

function World({ engine, trackId, phase, paint, onHud, onFinish, mapRef, buildingsRef, recordRef, ghost, rivalsRef, rivalPaints, onPose, replaying }: {
  engine: DriftEngine; trackId: TrackId; phase: Phase; paint: Paint; onHud: (h: Hud) => void; onFinish: () => void;
  mapRef: React.RefObject<MapLibre | null>; buildingsRef: React.RefObject<NamedOutline[]>; recordRef: React.RefObject<number[]>; ghost: Ghost | null;
  rivalsRef: React.RefObject<Map<number, Rival>>; rivalPaints: { seat: number; paint: number }[];
  onPose: (pose: { x: number; z: number; h: number; s: number; t: number }) => void;
  /** A finished race is being watched back (ADR 0067): ReplayRig owns the cars and the camera. */
  replaying: boolean;
}) {
  const rivalCars = useRef(new Map<number, THREE.Group>());
  const ghostCar = useRef<THREE.Group>(null);
  const TRACK = BUILT[trackId];
  const car = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Object3D[]>([]);
  const { camera } = useThree();
  const smoke = useMemo(() => new SmokePool(SMOKE), []);
  const skids = useRef<THREE.InstancedMesh>(null);
  const skidIndex = useRef(0);
  const timers = useRef({ skid: 0, smoke: 0, hud: -1 });
  const lap = useRef({ last: -1, progress: 0 });
  const temp = useMemo(() => new THREE.Object3D(), []);
  const reduce = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  useEffect(() => {
    // Find the wheels by name (front two first) and hide every skid mark to start.
    wheels.current = [0, 1, 2, 3].map((i) => car.current?.getObjectByName("wheel-" + i)).filter((w): w is THREE.Object3D => Boolean(w));
    const m = skids.current;
    if (!m) return;
    temp.position.set(0, -10, 0); temp.updateMatrix();
    for (let i = 0; i < SKIDS; i++) m.setMatrixAt(i, temp.matrix);
    m.instanceMatrix.needsUpdate = true;
  }, [temp]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (replaying) {
      if (car.current) car.current.visible = false;
      if (ghostCar.current) ghostCar.current.visible = false;
      for (const group of rivalCars.current.values()) group.visible = false;
      return;
    }
    if (car.current && !car.current.visible) car.current.visible = true;
    if (phase === "running" && engine.advance(dt)) onFinish();
    // Record the run for its ghost (ADR 0050): 10 samples a second, with the banked score so the
    // replay's score never goes down.
    if (phase === "running" && recordRef.current && engine.time * GHOST_HZ >= recordRef.current.length / 4) {
      recordRef.current.push(...encodeSample(engine.car.x, engine.car.z, engine.car.heading, engine.score.total));
    }
    // The ghost you're racing, see-through, at the same moment of its run.
    const ghostState = ghost && phase !== "ready" ? ghostAt(ghost.path, engine.time) : null;
    if (ghostCar.current) {
      ghostCar.current.visible = Boolean(ghostState);
      if (ghostState) { ghostCar.current.position.set(ghostState.x, 0, ghostState.z); ghostCar.current.rotation.y = ghostState.heading; }
    }
    // Friends' cars (ADR 0053), eased toward their latest position so 10 updates a second look smooth.
    const now = performance.now();
    for (const [seat, group] of rivalCars.current) {
      const r = rivalsRef.current?.get(seat);
      const fresh = Boolean(r && now - r.at < RIVAL_STALE_MS && phase !== "ready");
      group.visible = fresh;
      if (!r || !fresh) continue;
      const k = 1 - Math.exp(-dt * 12);
      group.position.x += (r.x - group.position.x) * k;
      group.position.z += (r.z - group.position.z) * k;
      if (Math.hypot(r.x - group.position.x, r.z - group.position.z) > 30) group.position.set(r.x, 0, r.z); // first sight or a jump
      let dh = r.h - group.rotation.y;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      group.rotation.y += dh * k;
    }

    // Achievements: a full lap driven on the road (progress along the track, wrapping at the
    // start line), and a x5 combo.
    if (phase === "ready" || phase === "countdown") lap.current = { last: -1, progress: 0 };
    if (phase === "running") {
      const near = nearest(TRACK, engine.car.x, engine.car.z);
      const n = TRACK.points.length;
      if (near.distance <= TRACK_WIDTH) {
        if (lap.current.last >= 0) {
          let d = near.index - lap.current.last;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          lap.current.progress += d;
          if (lap.current.progress >= n * 0.97) void earn(trackId === "campus" ? "campus-cruiser" : "round-the-block");
        }
        lap.current.last = near.index;
      }
      if (engine.score.multiplier >= 5) void earn("sideways-society");
    }

    const c = engine.car;
    const speed = speedOf(c);
    if (car.current) {
      car.current.position.set(c.x, 0, c.z);
      car.current.rotation.y = c.heading;
      car.current.rotation.z = Math.max(-0.06, Math.min(0.06, -c.yawRate * speed * 0.004)); // body roll
    }
    wheels.current.forEach((w, i) => {
      w.children[0].rotation.x += (speed / 0.36) * dt;
      if (i < 2) w.rotation.y = c.steer * 0.45;
    });

    // Chase camera, swung toward the direction of travel so drifts read clearly.
    const f = forwardOf(c.heading);
    const vdir = speed > 3 ? { x: c.vx / speed, z: c.vz / speed } : f;
    const bx = f.x * 0.55 + vdir.x * 0.45, bz = f.z * 0.55 + vdir.z * 0.45;
    camera.position.lerp(new THREE.Vector3(c.x - bx * 10.5, 4.4 + speed * 0.03, c.z - bz * 10.5), phase === "ready" ? 1 : 1 - Math.exp(-dt * 4.5));
    camera.lookAt(c.x + f.x * 4, 1, c.z + f.z * 4);
    // The real campus underneath follows the same camera.
    if (mapRef.current) syncDriftMap(mapRef.current, camera.position, { x: c.x + f.x * 4, y: 1, z: c.z + f.z * 4 });

    // Smoke and skid marks from the rear tyres while sliding.
    const angle = driftAngle(c);
    const t = timers.current;
    if (phase === "running" && speed > 6 && angle > 10) {
      const r = { x: Math.cos(c.heading), z: -Math.sin(c.heading) };
      const rear = [-1, 1].map((side) => ({ x: c.x - f.x * 1.4 + r.x * 0.9 * side, z: c.z - f.z * 1.4 + r.z * 0.9 * side }));
      t.skid += dt;
      if (t.skid > 0.025 && skids.current) {
        t.skid = 0;
        for (const p of rear) {
          temp.position.set(p.x, 0.02, p.z);
          temp.rotation.set(-Math.PI / 2, 0, -Math.atan2(c.vx, c.vz));
          temp.scale.set(1, Math.max(0.6, speed * 0.03), 1);
          temp.updateMatrix();
          skids.current.setMatrixAt(skidIndex.current, temp.matrix);
          skidIndex.current = (skidIndex.current + 1) % SKIDS;
        }
        skids.current.instanceMatrix.needsUpdate = true;
      }
      t.smoke += dt;
      if (!reduce && t.smoke > 0.035) {
        t.smoke = 0;
        for (const p of rear) smoke.emit(p.x, p.z, -c.vx * 0.08 + (Math.random() - 0.5), -c.vz * 0.08 + (Math.random() - 0.5));
      }
    }
    smoke.update(dt, camera.quaternion);

    // HUD at 10 Hz.
    if (engine.time - t.hud > 0.1 || phase !== "running") {
      t.hud = engine.time;
      if (phase === "running") onPose({ x: c.x, z: c.z, h: c.heading, s: engine.score.total + Math.round(engine.score.current), t: engine.time });
      const rivals = [...(rivalsRef.current?.values() ?? [])].filter((r) => now - r.at < RIVAL_STALE_MS || phase === "done")
        .map((r) => ({ seat: r.seat, score: r.s, x: r.x, z: r.z, heading: r.h, paint: r.p }));
      onHud({
        score: engine.score.total, current: Math.round(engine.score.current), multiplier: engine.score.multiplier, angle: Math.round(angle),
        speed: Math.round(speed * 3.6), time: Math.max(0, RUN_SECONDS - engine.time),
        event: engine.time - engine.eventAt < 1.6 ? engine.score.lastEvent : "", offTrack: phase === "running" && !isOnTrack(TRACK, c.x, c.z),
        street: signAt(trackId, nearest(TRACK, c.x, c.z).index, TRACK.points.length),
        passing: passing(c.x, c.z, buildingsRef.current ?? []), x: c.x, z: c.z, heading: c.heading,
        ghost: ghost && ghostState ? {
          name: ghost.me ? "Your best" : ghost.name, lead: engine.score.total + Math.round(engine.score.current) - ghostState.score,
          x: ghostState.x, z: ghostState.z, heading: ghostState.heading,
        } : null,
        rivals,
      });
    }
  });

  return (
    <>
      <TrackScene key={trackId} track={TRACK} scenery={false} />
      <instancedMesh ref={skids} args={[undefined, undefined, SKIDS]} frustumCulled={false}>
        <planeGeometry args={[0.28, 0.5]} />
        <meshBasicMaterial color="#1b1b1b" transparent opacity={0.55} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
      </instancedMesh>
      {Array.from({ length: SMOKE }, (_, i) => (
        <mesh key={i} ref={(m) => smoke.attach(i, m)} visible={false}>
          <circleGeometry args={[0.5, 16]} />
          <meshBasicMaterial color="#e8e8e8" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
      <group ref={car}>
        <Coupe paint={paint} />
      </group>
      {rivalPaints.map(({ seat, paint: p }) => (
        <group key={seat} visible={false} ref={(g) => { if (g) rivalCars.current.set(seat, g); else rivalCars.current.delete(seat); }}>
          <Coupe paint={PAINTS[p] ?? PAINTS[0]} />
        </group>
      ))}
      {ghost && (
        <group ref={ghostCar} visible={false}>
          <GhostCoupe paint={PAINTS[ghost.paint] ?? PAINTS[0]} />
        </group>
      )}
    </>
  );
}

const fmt = (n: number) => n.toLocaleString("en-CA");

/** Martlet Drift (issue #149, ADR 0037): a 90-second drift run on the campus loop. */
export default function DriftGame({ signedIn }: { signedIn: boolean }) {
  const [trackId, setTrackId] = useState<TrackId>("streets");
  const engine = useMemo(() => new DriftEngine(BUILT[trackId]), [trackId]);
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibre | null>(null);
  useMapColorMode(mapRef);
  useEffect(() => {
    if (!mapEl.current) return;
    const map = createDriftMap(mapEl.current);
    const ro = new ResizeObserver(() => map.resize());
    ro.observe(mapEl.current);
    mapRef.current = map;
    return () => { ro.disconnect(); map.remove(); mapRef.current = null; };
  }, []);
  const [phase, setPhase] = useState<Phase>("ready");
  const phaseRef = useRef<Phase>("ready");
  const [paint, setPaint] = useState<Paint>(PAINTS[0]);
  const [hud, setHud] = useState<Hud>(() => emptyHud("streets"));
  // McGill's building outlines (the same file the map highlights) for the minimap and "Passing".
  const [buildings, setBuildings] = useState<NamedOutline[]>([]);
  const buildingsRef = useRef<NamedOutline[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch("/data/mcgill-buildings.json").then((r) => r.json()).then((fc: { features: { properties: { name: string }; geometry: { coordinates: number[][][] } }[] }) => {
      if (cancelled) return;
      const outlines = fc.features.map((f) => ({ name: f.properties.name, points: f.geometry.coordinates[0].map(([lng, lat]) => lngLatToWorld(lng, lat)) }));
      buildingsRef.current = outlines.filter((o) => o.name);
      setBuildings(outlines);
    }).catch(() => { /* the HUD just has no building names */ });
    return () => { cancelled = true; };
  }, []);
  // Ghost races (ADR 0050): the ghosts to pick from, the one you're racing, and this run's replay.
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const [ghostIndex, setGhostIndex] = useState<number | null>(null);
  const recordRef = useRef<number[]>([]);
  useEffect(() => {
    if (!signedIn) return;
    let cancelled = false;
    void driftGhostsAction(trackId).then((list) => { if (!cancelled) setGhosts(list); });
    return () => { cancelled = true; };
  }, [signedIn, trackId]);
  const ghost = ghostIndex === null ? null : ghosts[ghostIndex] ?? null;
  const [count, setCount] = useState(3);
  const [result, setResult] = useState<{ score: number; saved: SubmitResult | null } | null>(null);
  const runId = useRef<string | null>(null);
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const box = useRef<HTMLDivElement>(null);

  const go = (p: Phase) => { phaseRef.current = p; setPhase(p); };
  // Phones: full screen with the gamepad underneath from the countdown until you exit.
  const handheld = useHandheld(phase !== "ready");

  // Live races with friends (ADR 0053). The room comes from the database; cars come over Realtime.
  const [room, setRoom] = useState<RaceRoom | null>(null);
  const [raceError, setRaceError] = useState<string | null>(null);
  const [raceBusy, setRaceBusy] = useState(false);
  const [raceFinish, setRaceFinish] = useState<RaceFinish | null>(null);
  const [rivalPaints, setRivalPaints] = useState<{ seat: number; paint: number }[]>([]);
  const rivalsRef = useRef(new Map<number, Rival>());
  // Watching a finished race back (ADR 0067).
  const [replay, setReplay] = useState<Replay | null>(null);
  const [replayMode, setReplayMode] = useState<ReplayMode>("follow");
  const [followSeat, setFollowSeat] = useState<number | null>(null);
  const [replayPlaying, setReplayPlaying] = useState(true);
  const [replaySpeed, setReplaySpeed] = useState(1);
  const [replayT, setReplayT] = useState(0);
  const [replayBusy, setReplayBusy] = useState(false);
  const [replayError, setReplayError] = useState<string | null>(null);
  const replayClock = useRef(0);
  const orbitRef = useRef<Orbit>(clampOrbit({ yaw: 0, pitch: 0.7, dist: 30, target: [0, 0] }));
  const reduceMotion = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const channelRef = useRef<RaceChannel | null>(null);
  const offsetRef = useRef(0); // server clock minus this browser's
  const racing = useRef(false); // the current run is a race
  const raceStartedFor = useRef<string | null>(null);
  const mySeat = room?.players.find((p) => p.me)?.seat ?? 0;
  const mySeatRef = useRef(0);
  const paintIndex = Math.max(0, PAINTS.findIndex((p) => p.name === paint.name));
  const paintRef = useRef(0);
  useEffect(() => { mySeatRef.current = mySeat; paintRef.current = paintIndex; }, [mySeat, paintIndex]);
  // A replay belongs to the race that just finished: gone once the room moves on.
  const activeReplay = replay && room?.status === "done" && replay.code === room.code ? replay : null;
  const replayPaints = useMemo(() => {
    const m = new Map<number, Paint>();
    for (const r of rivalPaints) m.set(r.seat, PAINTS[r.paint] ?? PAINTS[0]);
    if (mySeat) m.set(mySeat, paint);
    return m;
  }, [rivalPaints, mySeat, paint]);
  async function watchReplay() {
    setReplayBusy(true); setReplayError(null);
    const reply = await raceReplayAction();
    setReplayBusy(false);
    if (reply.error) { setReplayError(reply.error); return; }
    if (!reply.replay || reply.replay.players.length === 0) { setReplayError("No replay for that race: none of the runs could be checked."); return; }
    replayClock.current = 0; setReplayT(0); setReplayPlaying(true); setReplaySpeed(1); setReplayMode("follow");
    setFollowSeat(reply.replay.players.find((p) => p.seat === mySeat)?.seat ?? reply.replay.players[0].seat);
    setReplay(reply.replay);
  }
  const togglePlay = () => {
    if (!activeReplay) return;
    if (!replayPlaying && replayClock.current >= replayDuration(activeReplay.players)) { replayClock.current = 0; setReplayT(0); }
    setReplayPlaying(!replayPlaying);
  };
  const swapSeat = (dir: 1 | -1) => {
    if (!activeReplay) return;
    setReplayMode("follow");
    setFollowSeat((cur) => nextSeat(activeReplay.players.map((p) => p.seat), cur, dir));
  };
  // Replay keys: Space plays or pauses, [ and ] swap the driver being followed.
  useEffect(() => {
    if (!activeReplay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("button, input, select, textarea")) return;
      if (e.key === " ") { e.preventDefault(); togglePlay(); }
      else if (e.key === "[") swapSeat(-1);
      else if (e.key === "]") swapSeat(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // togglePlay and swapSeat only read the values listed here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeReplay, replayPlaying]);
  // Mirrors racing.current for rendering.
  const [inRace, setInRace] = useState(false);
  const setRacing = (on: boolean) => { racing.current = on; setInRace(on); };

  const applyRoom = useCallback((reply: { room: RaceRoom | null; error?: string }) => {
    if (reply.error) setRaceError(reply.error); else setRaceError(null);
    if (reply.room) offsetRef.current = Date.parse(reply.room.server_now) - Date.now();
    if (!reply.error || reply.room) setRoom(reply.room);
  }, []);
  const refreshRoom = useCallback(() => raceRoomAction().then((r) => { if (!r.error) applyRoom(r); }), [applyRoom]);
  const raceCall = async (work: () => Promise<{ room: RaceRoom | null; error?: string }>) => {
    setRaceBusy(true);
    try { applyRoom(await work()); channelRef.current?.nudge(); } finally { setRaceBusy(false); }
  };

  // Rejoin your room after a reload, then keep it fresh: every 2 s, and at once when someone nudges.
  const roomCode = room?.code ?? null;
  useEffect(() => {
    if (!signedIn) return;
    void refreshRoom();
  }, [signedIn, refreshRoom]);
  useEffect(() => {
    if (!roomCode) return;
    const id = setInterval(() => { if (!(racing.current && phaseRef.current === "running")) void refreshRoom(); }, 2000);
    return () => clearInterval(id);
  }, [roomCode, refreshRoom]);
  useEffect(() => {
    if (!roomCode) return;
    const known = new Map<number, number>();
    const rivals = rivalsRef.current;
    const channel = openRaceChannel(roomCode, (pose) => {
      if (pose.seat === mySeatRef.current) return;
      rivalsRef.current.set(pose.seat, { ...pose, at: performance.now() });
      if (known.get(pose.seat) !== pose.p) {
        known.set(pose.seat, pose.p);
        setRivalPaints([...known].map(([seat, p]) => ({ seat, paint: p })));
      }
    }, () => void refreshRoom());
    channelRef.current = channel;
    return () => { channel.close(); channelRef.current = null; rivals.clear(); setRivalPaints([]); };
  }, [roomCode, refreshRoom]);
  const sendPose = useCallback((pose: { x: number; z: number; h: number; s: number; t: number }) => {
    if (racing.current) channelRef.current?.pose({ ...pose, seat: mySeatRef.current, p: paintRef.current });
  }, []);

  // The room picks the track.
  const roomTrack = room?.track ?? null;
  useEffect(() => {
    if (roomTrack && roomTrack !== trackId && phaseRef.current !== "running" && phaseRef.current !== "countdown") {
      setTrackId(roomTrack); setGhostIndex(null); setHud(emptyHud(roomTrack));
    }
  }, [roomTrack, trackId]);

  // Keyboard: arrows/WASD, Space = handbrake, P/Escape = pause.
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if ((key === "p" || key === "escape") && !racing.current && (phaseRef.current === "running" || phaseRef.current === "paused")) {
        go(phaseRef.current === "running" ? "paused" : "running");
        return;
      }
      if (phaseRef.current === "running" && engine.key(key, true)) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => { engine.key(e.key, false); };
    const away = () => { engine.release(); if (phaseRef.current === "running" && !racing.current) go("paused"); };
    const hidden = () => { if (document.hidden) away(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", away);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("keydown", down); window.removeEventListener("keyup", up);
      window.removeEventListener("blur", away); document.removeEventListener("visibilitychange", hidden);
    };
  }, [engine]);

  async function start() {
    setRacing(false);
    engine.reset();
    setResult(null);
    setHud(emptyHud(trackId));
    recordRef.current = [];
    runId.current = signedIn ? await startDriftRunAction(trackId) : null;
    go("countdown");
    box.current?.focus();
    for (const n of [3, 2, 1]) { setCount(n); await new Promise((r) => setTimeout(r, 700)); }
    go("running");
  }

  async function finish() {
    if (phaseRef.current !== "running") return;
    go("done");
    const score = engine.final();
    setResult({ score, saved: null });
    // Ahead of the ghost you were racing at the end (ADR 0050).
    if (ghost && score > ghost.score) void earn("ghost-buster");
    if (racing.current) {
      const path = [...recordRef.current, ...encodeSample(engine.car.x, engine.car.z, engine.car.heading, score)];
      setRaceFinish(await finishRaceAction(score, path));
      channelRef.current?.nudge();
      void refreshRoom();
      return;
    }
    if (runId.current) {
      // The replay ends on the final score.
      const path = [...recordRef.current, ...encodeSample(engine.car.x, engine.car.z, engine.car.heading, score)];
      const paintIndex = Math.max(0, PAINTS.findIndex((p) => p.name === paint.name));
      const saved = await submitDriftRunAction(runId.current, score, paintIndex, path);
      runId.current = null;
      setResult({ score, saved });
      window.dispatchEvent(new Event(DRIFT_SCORE_EVENT));
      if (saved === "new-best") void driftGhostsAction(trackId).then(setGhosts);
    }
  }

  // A live race you won outright against at least one friend with a score (ADR 0061).
  useEffect(() => {
    if (!room || room.status !== "done" || !inRace) return;
    const scored = room.players.filter((p) => p.score !== null);
    const me = scored.find((p) => p.me);
    if (me && scored.length >= 2 && scored.every((p) => p.me || (p.score ?? 0) < (me.score ?? 0))) void earn("photo-finish");
  }, [room, inRace]);

  // Everyone's run starts at the same server time.
  async function raceStart(startsAt: string) {
    raceStartedFor.current = startsAt;
    setRacing(true);
    const startsLocal = Date.parse(startsAt) - offsetRef.current;
    engine.reset();
    setResult(null); setRaceFinish(null); setReplay(null); setReplayError(null);
    setHud(emptyHud(trackId));
    recordRef.current = [];
    runId.current = null;
    setGhostIndex(null);
    go("countdown");
    box.current?.focus();
    while (Date.now() < startsLocal) {
      setCount(Math.ceil((startsLocal - Date.now()) / 1000));
      await new Promise((r) => setTimeout(r, 100));
    }
    go("running");
  }

  useEffect(() => {
    if (!room?.starts_at || (room.status !== "countdown" && room.status !== "racing")) return;
    if (raceStartedFor.current === room.starts_at || engine.track !== BUILT[room.track]) return;
    if (phaseRef.current === "running" || phaseRef.current === "countdown") return;
    // Too late to join this one (e.g. after a reload mid-race): wait for the next.
    if (Date.now() > Date.parse(room.starts_at) - offsetRef.current + 2000) return;
    void raceStart(room.starts_at);
    // raceStart only reads refs and the engine, which is in the deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room, engine]);

  // The gamepad (phones): D-pad steers (up gas, down brake), A is gas, B is the handbrake.
  const PAD: Record<PadControl, TouchKey> = { left: "left", right: "right", up: "gas", down: "brake", a: "gas", b: "drift" };
  const onPad = (c: PadControl, on: boolean) => engine.setTouch(PAD[c], on);

  const exitHandheld = () => { engine.release(); setRacing(false); go("ready"); };

  return (
    <div className={handheld ? HANDHELD_SHELL : undefined}>
    <div ref={box} tabIndex={-1} className={`relative w-full overflow-hidden rounded-3xl bg-[#86b0d8] outline-none ${handheld ? HANDHELD_SCREEN : "aspect-square sm:aspect-[16/10]"}`}>
      {/* The real campus (MapLibre) under a transparent three.js layer for the car and the road. */}
      <div className="absolute inset-0" style={{ imageRendering: "pixelated" }} aria-hidden="true">
        <div ref={mapEl} className="size-full" />
      </div>
      <Canvas camera={{ fov: DRIFT_FOV, near: 0.5, far: 900, position: [0, 6, -150] }} dpr={PIXEL_CANVAS.dpr} gl={{ ...PIXEL_CANVAS.gl, alpha: true }}
        style={{ ...PIXEL_CANVAS.style, position: "absolute", inset: 0 }} aria-hidden="true">
        <hemisphereLight args={["#ffffff", "#4b6b3a", 1.1]} />
        <directionalLight position={[80, 120, 40]} intensity={1.6} />
        <World engine={engine} trackId={trackId} phase={phase} paint={paint} onHud={setHud} onFinish={() => void finish()} mapRef={mapRef} buildingsRef={buildingsRef} recordRef={recordRef} ghost={ghost}
          rivalsRef={rivalsRef} rivalPaints={rivalPaints} onPose={sendPose} replaying={Boolean(activeReplay)} />
        {activeReplay && (
          <ReplayRig replay={activeReplay} clockRef={replayClock} playing={replayPlaying} speed={replaySpeed} mode={replayMode} followSeat={followSeat}
            orbitRef={orbitRef} paints={replayPaints} mapRef={mapRef} reduceMotion={reduceMotion} onSeat={setFollowSeat}
            onTick={(t, ended) => { setReplayT(t); if (ended) setReplayPlaying(false); }} />
        )}
      </Canvas>

      {/* HUD */}
      {(phase === "running" || phase === "paused") && (
        <div className="pointer-events-none absolute inset-0 p-3 text-white sm:p-4" aria-hidden="true">
          <div className="flex items-start justify-between gap-2">
            <div className="rounded-xl bg-black/45 px-3 py-1.5 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">Score</p>
              <p className="text-2xl font-extrabold tabular-nums">{fmt(hud.score)}</p>
            </div>
            <div className={`rounded-xl px-3 py-1.5 text-center backdrop-blur-sm transition ${hud.current > 0 ? "bg-amber-400/90 text-neutral-900" : "bg-black/30"}`}>
              {hud.current > 0 ? (
                <>
                  <p className="text-xl font-extrabold tabular-nums">+{fmt(hud.current)} <span className="text-base">×{hud.multiplier}</span></p>
                  <p className="text-[11px] font-bold">{hud.angle}° drift</p>
                </>
              ) : <p className="text-xs font-semibold text-white/80">Handbrake into a corner to drift</p>}
            </div>
            <div className="rounded-xl bg-black/45 px-3 py-1.5 text-right backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">Time</p>
              <p className={`text-2xl font-extrabold tabular-nums ${hud.time < 10 ? "text-amber-300" : ""}`}>{hud.time.toFixed(1)}</p>
            </div>
          </div>
          {inRace && room && (
            <ol className="mt-2 w-fit min-w-36 rounded-xl bg-black/45 px-3 py-1.5 text-xs font-bold backdrop-blur-sm">
              {[{ seat: mySeat, score: hud.score + hud.current }, ...hud.rivals.map((r) => ({ seat: r.seat, score: r.score }))]
                .sort((a, b) => b.score - a.score)
                .map((r, i) => (
                  <li key={r.seat} className={`flex justify-between gap-3 tabular-nums ${r.seat === mySeat ? "text-amber-300" : ""}`}>
                    <span className="max-w-28 truncate">{i + 1}. {r.seat === mySeat ? "You" : room.players.find((p) => p.seat === r.seat)?.name ?? "Driver"}</span>
                    <span>{fmt(r.score)}</span>
                  </li>
                ))}
            </ol>
          )}
          {hud.ghost && (
            <p className={`mx-auto mt-2 w-fit rounded-lg px-3 py-1 text-xs font-bold tabular-nums ${hud.ghost.lead >= 0 ? "bg-emerald-600/80" : "bg-black/50"}`}>
              vs {hud.ghost.name}: {hud.ghost.lead >= 0 ? "+" : "−"}{fmt(Math.abs(hud.ghost.lead))}
            </p>
          )}
          {(hud.event || hud.offTrack) && (
            <p key={hud.event + hud.offTrack} className="bj-land mx-auto mt-4 w-fit rounded-xl bg-black/55 px-4 py-2 text-lg font-extrabold">
              {hud.offTrack ? "Off track!" : hud.event === "banked" ? "Combo banked!" : hud.event === "lost" ? "Combo lost" : "Spun out!"}
            </p>
          )}
          <p className="absolute bottom-3 left-3 rounded-lg bg-black/45 px-2.5 py-1 text-sm font-bold tabular-nums sm:bottom-4 sm:left-4">{hud.speed} km/h</p>
          {/* Where you are: a Montréal-style street sign, and the McGill building you're passing. */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 sm:bottom-4">
            {hud.passing && <p key={hud.passing} className="bj-land rounded-md bg-[#a6192e] px-2.5 py-0.5 text-xs font-bold whitespace-nowrap shadow">Passing {hud.passing}</p>}
            <p className="rounded-sm border-2 border-white bg-[#1f4e9a] px-3 py-0.5 font-mono text-sm font-black tracking-wide whitespace-nowrap shadow-[0_2px_0_rgb(0_0_0/0.35)]">{hud.street}</p>
          </div>
          <div className="absolute top-32 right-3 size-24 overflow-hidden rounded-lg border-2 border-black/50 sm:top-36 sm:right-4 sm:size-32">
            <DriftMinimap track={BUILT[trackId]} buildings={buildings} car={hud} ghost={hud.ghost}
              rivals={hud.rivals.map((r) => ({ x: r.x, z: r.z, heading: r.heading, color: (PAINTS[r.paint] ?? PAINTS[0]).color }))} />
          </div>
        </div>
      )}

      {(phase === "running" || phase === "paused") && !inRace && (
        <button type="button" onClick={() => go(phase === "running" ? "paused" : "running")}
          className="absolute top-20 right-3 rounded-lg bg-black/45 px-3 py-1.5 text-xs font-bold text-white focus-visible:outline-2 focus-visible:outline-white sm:top-24 sm:right-4">
          {phase === "running" ? "Pause" : "Resume"}
        </button>
      )}

      {activeReplay && (
        <ReplayControls replay={activeReplay} t={replayT} playing={replayPlaying} speed={replaySpeed} mode={replayMode} followSeat={followSeat} paints={replayPaints}
          onPlay={togglePlay} onSeek={(t) => { replayClock.current = t; setReplayT(t); }} onSpeed={setReplaySpeed}
          onMode={setReplayMode} onSeat={(seat) => { setFollowSeat(seat); setReplayMode("follow"); }} onClose={() => setReplay(null)} />
      )}

      {/* Overlays */}
      {phase === "countdown" && (
        <p key={count} className="bj-land absolute inset-0 grid place-items-center text-8xl font-extrabold text-white drop-shadow-lg" aria-live="assertive">
          {count > 3 ? <span className="text-3xl">Get ready… {count}</span> : count}
        </p>
      )}
      {(phase === "ready" || phase === "paused" || phase === "done") && !activeReplay && (
        <div className="absolute inset-0 z-20 overflow-y-auto overscroll-contain bg-black/35 p-3 sm:p-4">
          {handheld && <HandheldExit onExit={exitHandheld} />}
          <div className="grid min-h-full place-items-center">
          <div className="w-full max-w-sm rounded-2xl bg-surface p-4 text-ink shadow-xl sm:p-5">
            {room && phase === "done" && result && inRace ? (
              <div aria-live="polite">
                <h2 className="text-xl font-extrabold">Race complete</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  You scored <span className="font-bold text-ink tabular-nums">{fmt(result.score)}</span>.{" "}
                  {raceFinish === null ? "Sending…" : raceFinish === "rejected" || raceFinish === "error" ? "Your run couldn’t be checked, so it doesn’t count." : raceFinish === "late" ? "Too late to count." : ""}
                </p>
                <ol className="mt-3 divide-y divide-line-soft text-sm">
                  {[...room.players].sort((a, b) => (b.score ?? -1) - (a.score ?? -1)).map((p, i) => (
                    <li key={p.seat} className={`flex items-center justify-between gap-3 py-1.5 ${p.me ? "font-bold text-brand-ink" : ""}`}>
                      <span className="min-w-0 truncate">{room.status === "done" && p.score !== null ? ["🥇", "🥈", "🥉"][i] ?? `${i + 1}.` : "·"} {p.name}{p.me ? " (you)" : ""}</span>
                      <span className="tabular-nums">{p.score !== null ? fmt(p.score) : p.finished ? "—" : "driving…"}</span>
                    </li>
                  ))}
                </ol>
                {room.status !== "done" && <p className="mt-2 text-xs text-ink-muted">Waiting for everyone to finish…</p>}
                {room.status === "done" && (
                  <button type="button" disabled={replayBusy} onClick={() => void watchReplay()}
                    className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-line-strong px-4 text-sm font-bold hover:border-brand disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                    <Play aria-hidden="true" size={16} /> {replayBusy ? "Loading…" : "Watch replay"}
                  </button>
                )}
                {replayError && <p role="alert" className="mt-2 text-sm font-semibold text-brand-ink">{replayError}</p>}
              </div>
            ) : room && phase !== "paused" ? (
              <>
                <h2 className="text-xl font-extrabold">Race · <span className="font-mono tracking-widest">{room.code}</span></h2>
                <p className="mt-1 text-sm text-ink-2">
                  {room.status === "lobby" ? `${room.players.length} of 4 drivers on the ${TRACKS[room.track].name.toLowerCase()}. ${room.host ? "Start when everyone’s in." : "Waiting for the host to start."}`
                    : room.status === "done" ? "That race is over." : "A race is under way. You’ll be in the next one."}
                </p>
              </>
            ) : phase === "done" && result ? (
              <div aria-live="polite">
                <h2 className="text-xl font-extrabold">Run complete</h2>
                <p className="mt-1 text-4xl font-extrabold tabular-nums">{fmt(result.score)}</p>
                <p className="mt-1 text-sm text-ink-muted">
                  {!signedIn ? "Sign in to put your score on the leaderboard."
                    : result.saved === null ? "Saving…"
                    : result.saved === "new-best" ? "New personal best!"
                    : result.saved === "saved" ? "Saved. Your best is still higher."
                    : "This run couldn’t be saved."}
                </p>
              </div>
            ) : phase === "paused" ? (
              <h2 className="text-xl font-extrabold">Paused</h2>
            ) : (
              <>
                <h2 className="text-xl font-extrabold">Drift run · {RUN_SECONDS} s</h2>
                <p className="mt-1 text-sm text-ink-2 max-sm:hidden">Slide round Sherbrooke, University, Pine and McTavish. Longer, wider, faster drifts score more, and chaining them builds a combo up to ×5. Leave the track or spin out and the combo’s gone.</p>
              </>
            )}
            {phase !== "paused" && !room && (
              <fieldset className="mt-4">
                <legend className="text-sm font-bold">Track</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {TRACK_IDS.map((id) => (
                    <label key={id} className="cursor-pointer">
                      <input type="radio" name="track" className="peer sr-only" checked={trackId === id}
                        onChange={() => { setTrackId(id); setGhostIndex(null); setHud(emptyHud(id)); }} />
                      <span className="block rounded-xl border border-line-strong p-3 text-sm peer-checked:border-brand peer-checked:bg-brand-soft peer-focus-visible:outline-2 peer-focus-visible:outline-focus">
                        <span className="block font-bold text-ink">{TRACKS[id].name}</span>
                        <span className="block text-xs text-ink-muted max-sm:hidden">{TRACKS[id].blurb}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {phase !== "paused" && (
              <fieldset className="mt-4">
                <legend className="text-sm font-bold">Paint</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PAINTS.map((p) => (
                    <label key={p.name} className="cursor-pointer" title={p.name}>
                      <input type="radio" name="paint" className="peer sr-only" checked={paint.name === p.name} onChange={() => setPaint(p)} />
                      <span className="sr-only">{p.name}</span>
                      <span aria-hidden="true" className="block size-9 rounded-full border-2 border-line ring-offset-2 ring-offset-surface peer-checked:ring-2 peer-checked:ring-brand peer-focus-visible:outline-2 peer-focus-visible:outline-focus" style={{ background: p.color }} />
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {phase !== "paused" && !room && ghosts.length > 0 && (
              <fieldset className="mt-4">
                <legend className="text-sm font-bold">Race a ghost</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[null, ...ghosts.map((_, i) => i)].map((i) => {
                    const g = i === null ? null : ghosts[i];
                    return (
                      <label key={i ?? "none"} className="cursor-pointer">
                        <input type="radio" name="ghost" className="peer sr-only" checked={ghostIndex === i} onChange={() => setGhostIndex(i)} />
                        <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-3 text-sm font-semibold text-ink-2 peer-checked:border-brand peer-checked:bg-brand-soft peer-checked:text-brand-ink-strong peer-focus-visible:outline-2 peer-focus-visible:outline-focus">
                          {g ? <>{g.me ? "Your best" : g.name} <span className="tabular-nums text-ink-muted">{fmt(g.score)}</span></> : "No ghost"}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              {phase === "paused" && (
                <button type="button" onClick={() => go("running")} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Resume</button>
              )}
              {room && room.host && (room.status === "lobby" || room.status === "done") && (
                <button type="button" disabled={raceBusy || room.players.length < 2}
                  onClick={() => void raceCall(async () => {
                    if (room.status === "done") { const r = await rematchRaceAction(room.track); if (r.error) return r; }
                    return startRaceAction();
                  })}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                  {room.players.length < 2 ? "Waiting for a friend…" : room.status === "done" ? "Race again" : "Start the race"}
                </button>
              )}
              {!room && <button type="button" onClick={() => void start()} className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${phase === "paused" ? "border border-line-strong text-ink-2 hover:border-brand" : "bg-brand text-on-brand hover:bg-brand-hover"}`}>
                {phase === "ready" ? "Start" : phase === "paused" ? "Restart" : "Drive again"}
              </button>}
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              {touch ? "Hold A for gas, steer with the D-pad, tap B to drift into a corner." : "W/↑ gas · S/↓ brake · A D/← → steer · Space handbrake · P pause"}
            </p>
          </div>
          </div>
        </div>
      )}
    </div>
    <Gamepad onChange={onPad} a="Gas" b="Drift" title="Martlet Drift" handheld={handheld} />
    {!handheld && <DriftRacePanel signedIn={signedIn} room={room} error={raceError} busy={raceBusy} track={trackId}
      onCreate={() => void raceCall(() => createRaceAction(trackId))}
      onJoin={(code) => void raceCall(() => joinRaceAction(code))}
      onLeave={() => void raceCall(async () => { const r = await leaveRaceAction(); setRacing(false); raceStartedFor.current = null; go("ready"); return r; })}
      onStart={() => void raceCall(startRaceAction)}
      onTrack={(t) => void raceCall(() => rematchRaceAction(t))} />}
    </div>
  );
}
