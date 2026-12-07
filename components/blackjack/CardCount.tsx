"use client";

import { useSyncExternalStore } from "react";
import { liveCount, SHOE_DECKS, type ShoeMark } from "@/lib/blackjack-engine";

// Hi-Lo card counting aid (ADR 0071). Off by default; the choice is kept on this device and
// shared by the solo, practice and multiplayer tables.
const PREF = "martlet:bj-count";
const PREF_EVENT = "martlet:bj-count-pref";

function subscribe(onChange: () => void) {
  window.addEventListener(PREF_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => { window.removeEventListener(PREF_EVENT, onChange); window.removeEventListener("storage", onChange); };
}
function readPref() {
  try { return localStorage.getItem(PREF) === "on"; } catch { return false; }
}
function setPref(on: boolean) {
  try { localStorage.setItem(PREF, on ? "on" : "off"); } catch { /* private mode: this page only */ }
  window.dispatchEvent(new Event(PREF_EVENT));
}

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

/** The switch and, when on, the running count, true count and decks left for the cards shown. */
export function CardCount({ mark, shown }: { mark: ShoeMark | null; shown: readonly number[] }) {
  const on = useSyncExternalStore(subscribe, readPref, () => false);
  const c = liveCount(mark, shown);
  const tc = Math.round(c.trueCount * 10) / 10;
  return (
    <div className="mt-4 rounded-xl bg-black/20 px-3 py-1 text-sm">
      <label className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-white/90">
        <input type="checkbox" role="switch" checked={on} onChange={(e) => setPref(e.target.checked)} className="size-5 accent-amber-300" />
        Show card count
        <span className="font-normal text-white/75">Hi-Lo, {SHOE_DECKS}-deck shoe</span>
      </label>
      {on && (
        <div className="pb-2">
          <dl className="flex flex-wrap gap-x-5 gap-y-1 tabular-nums">
            <div className="flex gap-1.5"><dt className="text-white/75">Running</dt><dd className="font-bold">{signed(c.running)}</dd></div>
            <div className="flex gap-1.5"><dt className="text-white/75">True</dt><dd className="font-bold">{signed(tc)}</dd></div>
            <div className="flex gap-1.5"><dt className="text-white/75">Decks left</dt><dd className="font-bold">{c.decksLeft.toFixed(1)}</dd></div>
          </dl>
          <p className="mt-1 text-xs text-white/75">2–6 count +1 · 7–9 count 0 · 10s and aces count −1. True count = running ÷ decks left. The shoe is reshuffled with 1.5 decks left.</p>
        </div>
      )}
    </div>
  );
}
