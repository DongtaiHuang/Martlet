// Montréal events beyond campus (ADR 0077): the Ville de Montréal's open events dataset (no key,
// CC BY 4.0) and Ticketmaster's Discovery API (server-only TICKETMASTER_API_KEY). Fetched on the
// server, cached for an hour and shared by every student. Distances use a fixed campus point,
// never a student's position (ADR 0008).

import { addDays } from "./meetup-calendar.ts";

export type EventSource = "city" | "ticketmaster";
export interface MtlEvent {
  id: string;
  source: EventSource;
  title: string;
  url: string;
  /** "YYYY-MM-DD" (all-day, city events) or an ISO date-time (Ticketmaster). */
  start: string;
  /** Last day for multi-day city events, "YYYY-MM-DD"; null otherwise. */
  end: string | null;
  venue: string | null;
  area: string | null;
  kind: string | null;
  free: boolean | null;
  online: boolean;
  near: boolean;
}

export const CITY_EVENTS_PAGE = "https://montreal.ca/evenements";
export const CITY_DATASET = "https://www.donneesquebec.ca/recherche/dataset/vmtl-evenements";
const CITY_SQL_URL = "https://www.donneesquebec.ca/recherche/api/3/action/datastore_search_sql";
const CITY_RESOURCE = "6decf611-6f11-4f34-bb36-324d804c9bad";
const TM_URL = "https://app.ticketmaster.com/discovery/v2/events.json";

const CAMPUS = { lat: 45.5048, lng: -73.5772 };
export const NEAR_KM = 3;
/** Boroughs a walk or a short metro ride from campus, for events without coordinates. */
const NEAR_AREAS = new Set(["Ville-Marie", "Le Plateau-Mont-Royal"]);
/** City audiences worth showing students; the rest are children's and seniors' programmes. */
const AUDIENCES = ["Pour tous", "Adultes"];
export const WINDOW_DAYS = 14;

const rec = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const str = (v: unknown): string | null => {
  if (typeof v !== "string") return null;
  const t = v.replace(/\s+/g, " ").trim();
  return t && t.toLowerCase() !== "nan" ? t : null;
};
const coord = (v: unknown): number | null => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v) : NaN;
  return Number.isFinite(n) ? n : null;
};
const isDay = (s: string | null): s is string => Boolean(s && /^\d{4}-\d{2}-\d{2}$/.test(s));
const httpsOn = (url: string | null, hosts: RegExp) => {
  try { return url && new URL(url).protocol === "https:" && hosts.test(new URL(url).hostname) ? url : null; } catch { return null; }
};

export function distanceKm(lat: number, lng: number): number {
  const rad = Math.PI / 180, dLat = (lat - CAMPUS.lat) * rad, dLng = (lng - CAMPUS.lng) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(CAMPUS.lat * rad) * Math.cos(lat * rad) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

function isNear(lat: number | null, lng: number | null, area: string | null): boolean {
  if (lat !== null && lng !== null && lat > 45 && lat < 46 && lng > -74.5 && lng < -73) return distanceKm(lat, lng) <= NEAR_KM;
  return area !== null && NEAR_AREAS.has(area);
}

/** The city dataset's SQL query for events overlapping [from, to]; both "YYYY-MM-DD". */
export function cityEventsUrl(from: string, to: string): string {
  if (!isDay(from) || !isDay(to)) throw new Error("dates must be YYYY-MM-DD");
  const audiences = AUDIENCES.map((a) => `'${a.replace(/'/g, "''")}'`).join(",");
  const sql = `SELECT * FROM "${CITY_RESOURCE}" WHERE date_fin >= '${from}' AND date_debut <= '${to}' AND public_cible IN (${audiences}) ORDER BY date_debut LIMIT 1000`;
  return `${CITY_SQL_URL}?${new URLSearchParams({ sql })}`;
}

export function parseCityEvents(json: unknown): MtlEvent[] | null {
  const root = rec(json);
  if (root.success !== true) return null;
  const events: MtlEvent[] = [];
  for (const r of arr(rec(root.result).records).map(rec)) {
    const title = str(r.titre), url = httpsOn(str(r.url_fiche), /(^|\.)montreal\.ca$/), start = str(r.date_debut), end = str(r.date_fin);
    if (!title || !url || !isDay(start)) continue;
    const area = str(r.arrondissement), place = str(r.emplacement), cost = str(r.cout);
    events.push({
      id: `city-${str(String(r._id ?? "")) ?? url}`,
      source: "city", title, url, start,
      end: isDay(end) && end > start ? end : null,
      venue: str(r.titre_adresse),
      area, kind: str(r.type_evenement),
      free: cost === null ? null : /^gratuit/i.test(cost),
      online: place === "En ligne",
      near: place !== "En ligne" && isNear(coord(r.lat), coord(r.long), area),
    });
  }
  return events;
}

export function ticketmasterUrl(apiKey: string, fromIso: string, toIso: string): string {
  return `${TM_URL}?${new URLSearchParams({ apikey: apiKey, city: "Montreal", countryCode: "CA", startDateTime: fromIso, endDateTime: toIso, size: "200", sort: "date,asc", locale: "*" })}`;
}

export function parseTicketmaster(json: unknown): MtlEvent[] | null {
  const root = rec(json);
  if (!("page" in root) && !("_embedded" in root)) return null;
  const events: MtlEvent[] = [];
  for (const e of arr(rec(root._embedded).events).map(rec)) {
    const title = str(e.name), url = httpsOn(str(e.url), /(^|\.)ticketmaster\.(ca|com)$/), id = str(e.id);
    const start = rec(rec(e.dates).start), when = str(start.dateTime) ?? str(start.localDate);
    if (!title || !url || !id || !when || Number.isNaN(Date.parse(when))) continue;
    const venue = rec(arr(rec(e._embedded).venues)[0]), loc = rec(venue.location);
    const cls = rec(arr(e.classifications)[0]), genre = str(rec(cls.genre).name), segment = str(rec(cls.segment).name);
    // "Miscellaneous" is add-ons: arena restaurant packages, suites, tours.
    if (segment === "Miscellaneous") continue;
    events.push({
      id: `tm-${id}`, source: "ticketmaster", title, url, start: when, end: null,
      venue: str(venue.name), area: str(rec(venue.city).name),
      kind: genre && genre !== "Undefined" ? genre : segment && segment !== "Undefined" ? segment : null,
      free: null, online: false,
      near: isNear(coord(loc.latitude), coord(loc.longitude), null),
    });
  }
  return events;
}

/** "YYYY-MM-DD" in Montréal for a moment. */
export function montrealDay(at: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Montreal", year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}

/** The Montréal day an event starts on (Ticketmaster times are UTC). */
export const startDay = (e: MtlEvent) => (isDay(e.start) ? e.start : montrealDay(Date.parse(e.start)));

/** Started before `today` and still running (city exhibitions and the like). */
export const isOngoing = (e: MtlEvent, today: string) => startDay(e) < today;

/** Ongoing events last; the rest by start, timed events in time order within a day. */
export function sortEvents(events: MtlEvent[], today: string): MtlEvent[] {
  return [...events].sort((a, b) => {
    const ao = isOngoing(a, today), bo = isOngoing(b, today);
    if (ao !== bo) return ao ? 1 : -1;
    return startDay(a).localeCompare(startDay(b)) || a.start.localeCompare(b.start) || a.title.localeCompare(b.title);
  });
}

export type EventDay = { starting: MtlEvent[]; running: MtlEvent[] };

/** Each day from `first` to `last`: the events starting that day (by start time), and the longer
 *  ones already running (multi-day until their end; one that started earlier without an end, only
 *  on `first`). The calendar view draws the starting ones and lists the running ones apart. */
export function eventsByDay(events: MtlEvent[], first: string, last: string): Record<string, EventDay> {
  const days: Record<string, EventDay> = {};
  for (let d = first; d <= last; d = addDays(d, 1)) days[d] = { starting: [], running: [] };
  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
  for (const e of sorted) {
    const start = startDay(e);
    if (days[start]) days[start].starting.push(e);
    const until = e.end ?? (start < first ? first : start);
    for (let d = start < first ? first : addDays(start, 1); d <= until && d <= last; d = addDays(d, 1)) days[d].running.push(e);
  }
  return days;
}

export type EventsResult = { events: MtlEvent[]; city: boolean; ticketmaster: boolean | null; now: number; today: string };

/** Events for the next two weeks from both sources. A failed source is reported, not thrown;
 *  `ticketmaster` is null when no key is configured. Shared cache, one hour. */
export async function getMontrealEvents(now = Date.now()): Promise<EventsResult> {
  const today = montrealDay(now), last = montrealDay(now + WINDOW_DAYS * 86_400_000);
  const get = async (url: string) => {
    const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`${res.status}`);
    return res.json();
  };
  const key = process.env.TICKETMASTER_API_KEY?.trim();
  const [city, tm] = await Promise.all([
    get(cityEventsUrl(today, last)).then(parseCityEvents).catch(() => null),
    key
      ? get(ticketmasterUrl(key, new Date(now).toISOString().replace(/\.\d+Z$/, "Z"), `${last}T23:59:59Z`)).then(parseTicketmaster).catch(() => null)
      : Promise.resolve(undefined),
  ]);
  if (city === null) console.warn("Montréal city events unavailable");
  if (tm === null) console.warn("Ticketmaster events unavailable");
  return { now, today, events: sortEvents([...(city ?? []), ...(tm ?? [])], today), city: city !== null, ticketmaster: tm === undefined ? null : tm !== null };
}
