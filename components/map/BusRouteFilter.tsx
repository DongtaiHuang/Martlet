"use client";

import { useEffect, useId, useState } from "react";
import { X } from "lucide-react";
import { MAX_PICKED, STM_BLUE, STM_FREQUENT, loadRouteIndex, routeColour, type RouteInfo } from "./bus-layers";

/** Pick bus routes to show with their lines (ADR 0076). Empty = every bus. */
export function BusRouteFilter({ picked, onChange, nearby, allPaths, onAllPaths, allMissing }: {
  picked: string[]; onChange: (routes: string[]) => void; nearby: string[];
  allPaths: boolean; onAllPaths: (on: boolean) => void; allMissing: boolean;
}) {
  const [routes, setRoutes] = useState<RouteInfo[]>([]);
  const [query, setQuery] = useState("");
  const listId = useId();
  useEffect(() => { void loadRouteIndex().then(setRoutes); }, []);

  const byId = new Map(routes.map((r) => [r.id, r]));
  const full = picked.length >= MAX_PICKED;
  const add = (raw: string) => {
    const id = raw.trim().split(/\s/)[0];
    if (!byId.has(id) || picked.includes(id) || full) return;
    onChange([...picked, id]);
    setQuery("");
  };
  const suggestions = nearby.filter((id) => byId.has(id) && !picked.includes(id)).slice(0, 8);
  const chip = "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-focus";

  return (
    <div role="group" aria-label="Bus routes" className="mb-3 rounded-2xl border border-line bg-surface p-3">
      <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); add(query); }}>
        <label htmlFor={`${listId}-input`} className="text-sm font-semibold text-ink-muted">Bus routes:</label>
        <input
          id={`${listId}-input`} list={listId} value={query} disabled={full}
          onChange={(e) => { setQuery(e.target.value); if (byId.has(e.target.value.split(" ")[0]) && e.target.value.includes(" ")) add(e.target.value); }}
          placeholder={full ? `Up to ${MAX_PICKED} routes` : "Route number, e.g. 24"}
          className="min-h-9 w-56 rounded-full border border-line-strong bg-surface px-3 text-sm text-ink placeholder:text-ink-subtle"
        />
        <datalist id={listId}>
          {routes.map((r) => <option key={r.id} value={`${r.id} ${r.name}`} />)}
        </datalist>
        <button type="submit" disabled={full} className={`${chip} border-line-strong text-ink-soft hover:border-brand disabled:opacity-50`}>Show</button>
        {picked.map((id) => (
          <button key={id} type="button" onClick={() => onChange(picked.filter((r) => r !== id))} aria-label={`Stop showing route ${id}`}
            className={`${chip} border-transparent text-white`} style={{ background: routeColour(picked, id) }}>
            {id}{byId.get(id) ? ` ${byId.get(id)!.name}` : ""} <X size={14} aria-hidden />
          </button>
        ))}
        {picked.length > 0 && (
          <button type="button" onClick={() => onChange([])} className="text-sm font-semibold text-brand-ink underline">All buses</button>
        )}
        <button type="button" aria-pressed={allPaths} onClick={() => onAllPaths(!allPaths)}
          className={`${chip} ${allPaths ? "border-brand bg-brand text-on-brand" : "border-line-strong bg-surface text-ink-soft hover:border-brand"}`}>
          All route paths
        </button>
        {allMissing && <span role="status" className="text-sm text-ink-muted">Route paths aren&rsquo;t available right now.</span>}
      </form>
      {suggestions.length > 0 && !full && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-muted">Near campus now:</span>
          {suggestions.map((id) => (
            <button key={id} type="button" onClick={() => add(id)} className={`${chip} min-h-8 border-line-strong bg-surface text-ink-soft hover:border-brand`}>
              {id} {byId.get(id)?.name}{byId.get(id)?.frequent ? " · 10 min max" : ""}
            </button>
          ))}
        </div>
      )}
      {allPaths && !allMissing && (
        <ul aria-label="Route path colours" className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
          <li className="flex items-center gap-1.5"><span aria-hidden className="inline-block h-1 w-5 rounded-full" style={{ background: STM_BLUE }} />Regular route</li>
          <li className="flex items-center gap-1.5"><span aria-hidden className="inline-block h-1 w-5 rounded-full" style={{ background: STM_FREQUENT }} />10 min max</li>
        </ul>
      )}
      <p className="mt-2 text-xs text-ink-muted">{picked.length ? "Showing only these routes and their paths." : "Showing every bus. Pick routes to see their paths."}{allPaths ? " Thin lines are every route; tap one to see its number and pick it." : ""} Arrows point the way each bus is heading.</p>
    </div>
  );
}
