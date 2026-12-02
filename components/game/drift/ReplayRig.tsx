"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Map as MapLibre } from "maplibre-gl";
import { ghostAt, type GhostState } from "@/lib/drift-ghost";
import {
  advanceClock, clampOrbit, followPose, nextSeat, orbitPose, overviewPose, replayDuration,
  type CamPose, type Orbit, type Replay,
} from "@/lib/drift-replay";
import { Coupe, PAINTS, type Paint } from "./Coupe";
import { syncDriftMap } from "./drift-map";

export type ReplayMode = "follow" | "free" | "overview";

const TICK_S = 0.1;

/**
 * A finished race played back inside the game's Canvas (ADR 0067): every driver's car at the
 * replay clock, and the camera in one of three modes. Replaces the live chase camera; the campus
 * map under the canvas follows the same camera.
 */
export function ReplayRig({ replay, clockRef, playing, speed, mode, followSeat, orbitRef, paints, mapRef, reduceMotion, onTick, onSeat }: {
  replay: Replay; clockRef: React.RefObject<number>; playing: boolean; speed: number; mode: ReplayMode;
  followSeat: number | null; orbitRef: React.RefObject<Orbit>; paints: Map<number, Paint>;
  mapRef: React.RefObject<MapLibre | null>; reduceMotion: boolean;
  onTick: (t: number, ended: boolean) => void; onSeat: (seat: number) => void;
}) {
  const { camera, gl } = useThree();
  const cars = useRef(new Map<number, THREE.Group>());
  const look = useRef<THREE.Vector3 | null>(null);
  const lastTick = useRef(0);
  const previousMode = useRef<ReplayMode>(mode);
  const duration = replayDuration(replay.players);

  // Free camera input: drag to orbit, Shift-drag or right-drag to pan, wheel or pinch to zoom.
  const modeRef = useRef(mode);
  useEffect(() => { modeRef.current = mode; }, [mode]);
  useEffect(() => {
    const el = gl.domElement;
    const pointers = new Map<number, { x: number; y: number }>();
    let pinch = 0;
    const set = (o: Orbit) => { orbitRef.current = clampOrbit(o); };
    const down = (e: PointerEvent) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      el.setPointerCapture?.(e.pointerId);
      if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    };
    const move = (e: PointerEvent) => {
      const before = pointers.get(e.pointerId);
      if (!before || modeRef.current !== "free") { if (before) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); return; }
      const dx = e.clientX - before.x, dy = e.clientY - before.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const o = orbitRef.current;
      if (pointers.size >= 2) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch > 0 && d > 0) set({ ...o, dist: o.dist * (pinch / d) });
        pinch = d;
        pan(o, dx / 2, dy / 2);
      } else if (e.shiftKey || e.buttons === 2) {
        pan(o, dx, dy);
      } else {
        set({ ...o, yaw: o.yaw - dx * 0.008, pitch: o.pitch + dy * 0.008 });
      }
    };
    // Panning slides the target along the ground, relative to where the camera faces.
    const pan = (o: Orbit, dx: number, dy: number) => {
      const k = o.dist * 0.0022;
      const sx = Math.cos(o.yaw), sz = -Math.sin(o.yaw); // screen right on the ground
      const fx = -Math.sin(o.yaw), fz = -Math.cos(o.yaw); // screen up on the ground
      set({ ...o, target: [o.target[0] - sx * dx * k + fx * dy * k, o.target[1] - sz * dx * k + fz * dy * k] });
    };
    const up = (e: PointerEvent) => { pointers.delete(e.pointerId); pinch = 0; };
    const wheel = (e: WheelEvent) => {
      if (modeRef.current !== "free") return;
      e.preventDefault();
      const o = orbitRef.current;
      set({ ...o, dist: o.dist * Math.exp(e.deltaY * 0.0012) });
    };
    const menu = (e: Event) => e.preventDefault();
    el.classList.add("touch-none");
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("contextmenu", menu);
    return () => {
      el.classList.remove("touch-none");
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("contextmenu", menu);
    };
  }, [gl, orbitRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (playing) {
      const next = advanceClock(clockRef.current, dt, speed, duration);
      clockRef.current = next.t;
      if (next.ended) onTick(next.t, true);
    }
    const t = clockRef.current;

    // Every car at the replay clock; a driver without a path has no car.
    const states = new Map<number, GhostState>();
    for (const p of replay.players) {
      const s = ghostAt(p.path, t);
      const group = cars.current.get(p.seat);
      if (!s || !group) continue;
      states.set(p.seat, s);
      group.visible = true;
      group.position.set(s.x, 0, s.z);
      group.rotation.y = s.heading;
    }

    // Following a seat that has no car moves on to the next one that does.
    let seat = followSeat;
    if (mode === "follow" && (seat === null || !states.has(seat))) {
      seat = nextSeat([...states.keys()], seat, 1);
      if (seat !== null && seat !== followSeat) onSeat(seat);
    }

    let pose: CamPose;
    if (mode === "follow" && seat !== null && states.has(seat)) pose = followPose(states.get(seat)!);
    else if (mode === "free") {
      // Entering Free picks up where the camera already is, so there's no jump.
      if (previousMode.current !== "free" && look.current) {
        const off = camera.position.clone().sub(look.current);
        const dist = off.length() || 25;
        orbitRef.current = clampOrbit({ yaw: Math.atan2(off.x, off.z), pitch: Math.asin(Math.max(-1, Math.min(1, off.y / dist))), dist, target: [look.current.x, look.current.z] });
      }
      pose = orbitPose(orbitRef.current);
    } else pose = overviewPose([...states.values()]);
    previousMode.current = mode;

    const wantPos = new THREE.Vector3(...pose.position), wantLook = new THREE.Vector3(...pose.look);
    const k = reduceMotion || !look.current ? 1 : 1 - Math.exp(-dt * 4.5);
    camera.position.lerp(wantPos, k);
    if (!look.current) look.current = wantLook.clone(); else look.current.lerp(wantLook, k);
    camera.lookAt(look.current);
    if (mapRef.current) syncDriftMap(mapRef.current, camera.position, look.current);

    // The controls only need the time about 10 times a second.
    if (t - lastTick.current >= TICK_S || t < lastTick.current) { lastTick.current = t; onTick(t, false); }
  });

  return (
    <>
      {replay.players.map((p) => (
        <group key={p.seat} visible={false} ref={(g) => { if (g) cars.current.set(p.seat, g); else cars.current.delete(p.seat); }}>
          <Coupe paint={paints.get(p.seat) ?? PAINTS[(p.seat - 1) % PAINTS.length]} />
        </group>
      ))}
    </>
  );
}
