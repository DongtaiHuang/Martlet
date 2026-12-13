import { Suspense } from "react";
import { TrainFront } from "lucide-react";
import { LINE_COLOURS, LINE_NAMES } from "@/lib/reso-data";
import { nearestStation } from "@/lib/transit";
import { NearestMetroStatus } from "./NearestMetroStatus";

/** "Nearest metro: Peel (Green line), about 5 min walk" for a meetup or place's own coordinates.
 *  With `live`, a disruption on the station's lines right now is shown under it. */
export function NearestMetro({ latitude, longitude, live = false, className = "" }: { latitude: number; longitude: number; live?: boolean; className?: string }) {
  const near = nearestStation(latitude, longitude);
  if (!near) return null;
  const { station, walkMinutes } = near;
  return (
    <>
    <p className={`flex flex-wrap items-center gap-x-1.5 text-sm text-ink-2 ${className}`}>
      <TrainFront aria-hidden="true" size={16} className="text-brand-ink" />
      <span>Nearest metro: <strong className="font-semibold text-ink-soft">{station.name}</strong></span>
      {station.lines.map((line) => (
        <span key={line} title={LINE_NAMES[line]} className="inline-flex items-center gap-1 text-xs text-ink-muted">
          <span aria-hidden="true" className="inline-block size-2.5 rounded-full" style={{ backgroundColor: LINE_COLOURS[line] }} />
          {LINE_NAMES[line]}
        </span>
      ))}
      <span>· about {walkMinutes} min walk</span>
    </p>
    {live && <Suspense fallback={null}><NearestMetroStatus lines={station.lines} /></Suspense>}
    </>
  );
}
