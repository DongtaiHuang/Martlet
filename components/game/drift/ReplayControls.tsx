"use client";

import { useState } from "react";
import { ChevronDown, Pause, Play, X } from "lucide-react";
import { REPLAY_SPEEDS, replayDuration, type Replay } from "@/lib/drift-replay";
import { PAINTS, type Paint } from "./Coupe";
import type { ReplayMode } from "./ReplayRig";

const MODES: { id: ReplayMode; label: string; hint: string }[] = [
  { id: "follow", label: "Follow", hint: "Locks onto one driver. [ and ] swap." },
  { id: "free", label: "Free", hint: "Drag to orbit, Shift-drag to pan, scroll or pinch to zoom." },
  { id: "overview", label: "Overview", hint: "Every car from above." },
];
const btn = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold focus-visible:outline-2 focus-visible:outline-white";
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Play, pause, scrub, speed, camera and racer choices for a replay (ADR 0067). */
export function ReplayControls({ replay, t, playing, speed, mode, followSeat, paints, onPlay, onSeek, onSpeed, onMode, onSeat, onClose }: {
  replay: Replay; t: number; playing: boolean; speed: number; mode: ReplayMode; followSeat: number | null; paints: Map<number, Paint>;
  onPlay: () => void; onSeek: (t: number) => void; onSpeed: (s: number) => void; onMode: (m: ReplayMode) => void; onSeat: (seat: number) => void; onClose: () => void;
}) {
  const duration = replayDuration(replay.players);
  // Phones: the speed, camera and driver rows fold away so the cars stay in view.
  const [more, setMore] = useState(false);
  const on = "bg-white text-neutral-900", off = "bg-black/55 text-white hover:bg-black/70";
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-3 text-white sm:p-4">
      <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2">
        <p className="rounded-lg bg-black/55 px-3 py-1.5 text-sm font-bold">Replay · <span className="font-mono tracking-widest">{replay.code}</span></p>
        <button type="button" onClick={onClose} className={`${btn} ${off}`}><X aria-hidden="true" size={16} /> Close</button>
      </div>

      <div className="pointer-events-auto space-y-2 rounded-2xl bg-black/60 p-2.5 backdrop-blur-sm sm:p-3">
        <div className="flex items-center gap-2">
          <button type="button" onClick={onPlay} aria-label={playing ? "Pause replay" : "Play replay"} className={`${btn} ${on} min-w-11`}>
            {playing ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
          </button>
          <span className="w-10 text-right text-xs tabular-nums">{mmss(t)}</span>
          <input type="range" min={0} max={Math.max(duration, 0.1)} step={0.1} value={Math.min(t, duration)} aria-label="Replay position"
            aria-valuetext={`${mmss(t)} of ${mmss(duration)}`} onChange={(e) => onSeek(Number(e.target.value))} className="min-w-0 flex-1 accent-white" />
          <span className="w-10 text-xs tabular-nums">{mmss(duration)}</span>
          <button type="button" aria-expanded={more} aria-controls="replay-options" aria-label="Speed, camera and driver options" onClick={() => setMore(!more)} className={`${btn} ${off} min-w-11 sm:hidden`}>
            <ChevronDown aria-hidden="true" size={18} className={more ? "rotate-180" : ""} />
          </button>
        </div>

        <div id="replay-options" className={`${more ? "flex" : "hidden"} flex-wrap items-center gap-1.5 sm:flex`}>
          <div role="group" aria-label="Speed" className="flex gap-1">
            {REPLAY_SPEEDS.map((s) => (
              <button key={s} type="button" aria-pressed={speed === s} onClick={() => onSpeed(s)} className={`${btn} ${speed === s ? on : off}`}>{s}×</button>
            ))}
          </div>
          <div role="group" aria-label="Camera" className="flex gap-1">
            {MODES.map((m) => (
              <button key={m.id} type="button" aria-pressed={mode === m.id} title={m.hint} onClick={() => onMode(m.id)} className={`${btn} ${mode === m.id ? on : off}`}>{m.label}</button>
            ))}
          </div>
          <div role="group" aria-label="Driver to follow" className="flex flex-wrap gap-1">
            {replay.players.map((p) => (
              <button key={p.seat} type="button" aria-pressed={mode === "follow" && followSeat === p.seat} onClick={() => onSeat(p.seat)}
                className={`${btn} ${mode === "follow" && followSeat === p.seat ? on : off}`}>
                <span aria-hidden="true" className="size-3 rounded-full border border-white/70" style={{ background: (paints.get(p.seat) ?? PAINTS[(p.seat - 1) % PAINTS.length]).color }} />
                <span className="max-w-24 truncate">{p.name}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="hidden text-[11px] text-white/70 sm:block">{MODES.find((m) => m.id === mode)?.hint} Space plays or pauses.</p>
      </div>
    </div>
  );
}
