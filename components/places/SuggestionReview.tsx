"use client";

import { useState, useTransition } from "react";
import { reviewAction } from "@/app/places/actions";
import { PLACE_KIND_INFO } from "@/lib/place-kinds";
import type { PlaceSuggestion } from "@/lib/places";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/** One pending place suggestion with Approve / Decline (moderators, ADR 0054). */
export function SuggestionReview({ s }: { s: PlaceSuggestion }) {
  const [note, setNote] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const map = `https://www.openstreetmap.org/?mlat=${s.latitude}&mlon=${s.longitude}#map=18/${s.latitude}/${s.longitude}`;
  const review = (approve: boolean) => start(async () => {
    const error = await reviewAction(s.id, approve, note);
    setResult(error ?? (approve ? "Approved: it’s on the map." : "Declined."));
  });

  return (
    <li className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <p className="eyebrow text-ink-muted">Place suggestion · {PLACE_KIND_INFO[s.kind].label} · from {s.suggester}</p>
      <p className="mt-1 font-bold text-ink [overflow-wrap:anywhere]">{s.name}</p>
      {s.address && <p className="text-sm text-ink-muted">{s.address}</p>}
      {s.description && <p className="mt-1 text-sm text-ink-2 [overflow-wrap:anywhere]">{s.description}</p>}
      <a href={map} target="_blank" rel="noopener noreferrer" className={`mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-brand-ink underline ${focus}`}>Check the spot on OpenStreetMap</a>
      {result ? <p role="status" className="mt-2 text-sm font-semibold text-ink-2">{result}</p> : (
        <div className="mt-2 flex flex-wrap items-end gap-2">
          <label className="min-w-48 flex-1 text-sm font-semibold">Note to the student <span className="font-normal text-ink-muted">(optional)</span>
            <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} className="mt-1 w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm" />
          </label>
          <button type="button" disabled={pending} onClick={() => review(true)} className={`inline-flex min-h-11 items-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover disabled:opacity-60 ${focus}`}>Approve</button>
          <button type="button" disabled={pending} onClick={() => review(false)} className={`inline-flex min-h-11 items-center rounded-xl border border-line-strong px-4 text-sm font-bold hover:border-brand disabled:opacity-60 ${focus}`}>Decline</button>
        </div>
      )}
    </li>
  );
}
