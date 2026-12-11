import Link from "next/link";
import { TrainFront } from "lucide-react";
import { LINE_COLOURS, LINE_NAMES } from "@/lib/reso-data";
import { STM_STATUS_PAGE, disrupted, getMetroStatus, type LineStatus } from "@/lib/stm";

const label = (s: LineStatus) => (s.normal === true ? "Normal service" : s.normal === false ? s.message ?? "Service disruption" : "No update");

/** Live status of the four metro lines, above the RÉSO map (ADR 0074). Renders nothing without data. */
export async function MetroStatus() {
  const status = await getMetroStatus();
  if (!status) return null;
  return (
    <section aria-label="Metro status" className="mb-5 rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <h2 className="flex items-center gap-2 text-sm font-bold text-ink"><TrainFront size={16} aria-hidden /> Metro right now</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {status.map((s) => (
          <li key={s.line} className={`flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${s.normal === false ? "border border-warn-line bg-warn-soft text-warn-ink" : "bg-surface-muted text-ink-2"}`}>
            <span aria-hidden className="mt-1 size-3 shrink-0 rounded-full" style={{ background: LINE_COLOURS[s.line] }} />
            <span><span className="font-semibold text-ink">{LINE_NAMES[s.line]}</span>: {label(s)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-ink-muted">Source: <a href={STM_STATUS_PAGE} target="_blank" rel="noreferrer" className="underline">STM service status</a>, updated every few minutes.</p>
    </section>
  );
}

/** Feed card, only while a metro line is disrupted. */
export async function MetroAlertCard() {
  const status = await getMetroStatus();
  const down = status ? disrupted(status) : [];
  if (!down.length) return null;
  return (
    <section aria-label="Metro disruption" className="mt-4 rounded-2xl border border-warn-line bg-warn-soft p-3 text-sm text-warn-ink shadow-sm">
      <p className="flex items-center gap-2 font-bold"><TrainFront size={16} aria-hidden /> Metro disruption</p>
      <ul className="mt-1 space-y-1">
        {down.map((s) => (
          <li key={s.line} className="flex items-start gap-2">
            <span aria-hidden className="mt-1 size-3 shrink-0 rounded-full" style={{ background: LINE_COLOURS[s.line] }} />
            <span><span className="font-semibold">{LINE_NAMES[s.line]}</span>: {label(s)}</span>
          </li>
        ))}
      </ul>
      <Link href="/reso" className="mt-1 inline-block font-semibold underline">All lines and the RÉSO map</Link>
    </section>
  );
}
