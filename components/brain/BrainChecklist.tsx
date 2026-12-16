"use client";

import { useSyncExternalStore } from "react";
import { parseTicks, serializeTicks, TICKS_KEY, toggleTick, type SetGame } from "@/lib/brain";
import { GameLink } from "./GameLink";

const CHANGE_EVENT = "martlet:brain";

function read(): string {
  try {
    return localStorage.getItem(TICKS_KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Today's games with "Done" boxes. Ticks stay in this browser and reset with the set (ADR 0078). */
export function BrainChecklist({ day, games, hints = true }: { day: number; games: SetGame[]; hints?: boolean }) {
  // The raw string is the snapshot, so React sees a stable value. Server render shows nothing ticked.
  const done = parseTicks(useSyncExternalStore(subscribe, read, () => ""), day);
  const finished = games.filter((game) => done.includes(game.id)).length;

  function toggle(id: string) {
    try {
      localStorage.setItem(TICKS_KEY, serializeTicks(day, toggleTick(done, id)));
    } catch {
      // Storage blocked: ticks just won't be remembered.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <>
      <ul className="divide-y divide-line-soft">
        {games.map((game) => (
          <li key={game.id} className="flex items-center gap-3 py-1.5">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-ink-muted">{game.skill}</p>
              <GameLink name={game.name} url={game.url} />
              {hints && <p className="text-sm text-ink-muted">{game.hint}</p>}
            </div>
            <label className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm text-ink-soft">
              <input type="checkbox" checked={done.includes(game.id)} onChange={() => toggle(game.id)} aria-label={`${game.name} done`} className="size-4 accent-[var(--m-brand)]" />
              Done
            </label>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-sm text-ink-muted">{finished === games.length ? "Set complete. See you tomorrow!" : `${finished} of ${games.length} done`}</p>
    </>
  );
}
