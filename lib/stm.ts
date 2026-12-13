// Live metro line status from the STM i3 service-status API (ADR 0074). Fetched on the server with
// the server-only STM_API_KEY; one shared cached request serves every student. No user data is sent.
import type { MetroLine } from "./reso-data.ts";

export const STM_STATUS_URL = "https://api.stm.info/pub/od/i3/v2/messages/etatservice";
export const STM_STATUS_PAGE = "https://www.stm.info/en/info/service-updates";

/** STM route_short_name → metro line. */
const ROUTE_LINES: Record<string, MetroLine> = { "1": "green", "2": "orange", "4": "yellow", "5": "blue" };
/** The exact restore phrases STM sends; "service will return to normal" must stay a disruption. */
const NORMAL_FR = /^service normal du m[ée]tro\.?$/i, NORMAL_EN = /^normal m[ée]tro service\.?$/i;
export const LINE_ORDER: MetroLine[] = ["green", "orange", "yellow", "blue"];

/** `normal: null` means the feed said nothing about this line. */
export interface LineStatus { line: MetroLine; normal: boolean | null; message: string | null }

const rec = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

/** Plain text from an STM message: tags removed, whitespace collapsed. Never render it as HTML. */
export function plainText(s: string): string {
  return s.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

function text(list: unknown, lang: string): string | null {
  const t = arr(list).map(rec).find((x) => x.language === lang)?.text;
  return typeof t === "string" && t.trim() ? plainText(t) : null;
}

/** One status per metro line, from line-level alerts active at `now` (epoch ms). */
export function parseMetroStatus(json: unknown, now: number): LineStatus[] | null {
  const alerts = rec(json).alerts;
  if (!Array.isArray(alerts)) return null;
  const nowS = now / 1000;
  const best = new Map<MetroLine, { start: number; normal: boolean; message: string | null }>();
  for (const a of alerts.map(rec)) {
    const entities = arr(a.informed_entities).map(rec);
    if (entities.some((e) => "stop_code" in e)) continue; // station entrances, not the line
    const lines = entities.map((e) => ROUTE_LINES[String(e.route_short_name)]).filter(Boolean);
    if (!lines.length) continue;
    const period = rec(a.active_periods), start = num(period.start) ?? 0, end = num(period.end);
    if (start > nowS || (end !== null && end <= nowS)) continue;
    const en = text(a.description_texts, "en"), fr = text(a.description_texts, "fr");
    const normal = NORMAL_FR.test(fr ?? "") || NORMAL_EN.test(en ?? "");
    for (const line of lines) {
      const prev = best.get(line);
      if (!prev || start > prev.start) best.set(line, { start, normal, message: en ?? fr });
    }
  }
  return LINE_ORDER.map((line) => {
    const b = best.get(line);
    return b ? { line, normal: b.normal, message: b.normal ? null : b.message } : { line, normal: null, message: null };
  });
}

export const disrupted = (status: LineStatus[]) => status.filter((s) => s.normal === false);

/** The disrupted lines among a station's own lines, in line order; empty without status. */
export const disruptedLines = (lines: MetroLine[], status: LineStatus[] | null) =>
  (status ?? []).filter((s) => s.normal === false && lines.includes(s.line));

/** Live status describes right now, so it only matters from 3 hours before a meetup until it ends. */
export const liveStatusMatters = (startsAtMs: number, endsAtMs: number, now = Date.now()) =>
  now >= startsAtMs - 3 * 60 * 60_000 && now < endsAtMs;

/** Metro status now, or null without a key or when the STM API fails. Shared cache, 2 minutes. */
export async function getMetroStatus(): Promise<LineStatus[] | null> {
  const key = process.env.STM_API_KEY?.trim();
  if (!key) return null;
  try {
    const res = await fetch(STM_STATUS_URL, {
      headers: { accept: "application/json", apiKey: key },
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return parseMetroStatus(await res.json(), Date.now());
  } catch (error) {
    console.warn("Metro status unavailable", error);
    return null;
  }
}
