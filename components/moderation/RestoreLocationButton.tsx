"use client";

import { useState, useTransition } from "react";
import { restoreLocationAction } from "@/app/moderation/location-actions";

export function RestoreLocationButton({ type, id, name }: { type: "landmark" | "place"; id: string; name: string }) {
  const [done, setDone] = useState<string | null>(null);
  const [pending, start] = useTransition();
  if (done) return <span role="status" className="text-sm font-semibold text-ink-2">{done}</span>;
  return (
    <button type="button" disabled={pending} aria-label={`Restore ${name}`}
      onClick={() => start(async () => { const e = await restoreLocationAction(type, id); setDone(e ?? "Restored"); })}
      className="inline-flex min-h-11 items-center rounded-xl border border-line-strong px-4 text-sm font-bold hover:border-brand disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
      {pending ? "Restoring…" : "Restore"}
    </button>
  );
}
