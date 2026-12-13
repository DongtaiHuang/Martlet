// Which bus routes a tap on the map's route paths hit (ADR 0076). Paths overlap on busy streets,
// so a tap lists every route under it, not just the top one.

export type RouteInfo = { id: string; name: string; frequent: boolean };
export type TappedRoute = RouteInfo & { picked: boolean };

/** At most this many routes are listed for one tap. */
export const MAX_TAPPED = 6;

/** Routes in the tapped features, once each: picked routes first (in pick order), then by number. */
export function routesUnderTap(features: { route?: unknown }[], picked: string[], index: RouteInfo[]): TappedRoute[] {
  const byId = new Map(index.map((r) => [r.id, r]));
  const ids = [...new Set(features.map((f) => (f.route == null ? "" : String(f.route))).filter(Boolean))];
  const rank = (id: string) => (picked.includes(id) ? picked.indexOf(id) : picked.length);
  ids.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, "en", { numeric: true }));
  return ids.slice(0, MAX_TAPPED).map((id) => ({
    id, name: byId.get(id)?.name ?? "", frequent: byId.get(id)?.frequent ?? false, picked: picked.includes(id),
  }));
}
