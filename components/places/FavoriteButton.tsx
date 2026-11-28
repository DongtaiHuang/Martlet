"use client";

import { useState, useTransition } from "react";
import { Star } from "lucide-react";
import { favoriteAction } from "@/app/places/actions";

export function FavoriteButton({ id, name, initial }: { id: string; name: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <div>
      <button type="button" aria-pressed={on} disabled={pending}
        onClick={() => {
          const next = !on;
          setOn(next); setError(null);
          start(async () => { const e = await favoriteAction(id, next); if (e) { setOn(!next); setError(e); } });
        }}
        className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${on ? "border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200" : "border-line-strong text-ink-2 hover:border-brand"}`}>
        <Star aria-hidden="true" size={16} className={on ? "fill-amber-400 text-amber-500" : ""} />
        {on ? "Favourite" : "Add to favourites"}
        <span className="sr-only"> ({name})</span>
      </button>
      {error && <p role="alert" className="mt-1 text-sm text-brand-ink">{error}</p>}
    </div>
  );
}
