import { TriangleAlert } from "lucide-react";
import { LINE_COLOURS, LINE_NAMES, type MetroLine } from "@/lib/reso-data";
import { STM_STATUS_PAGE, disruptedLines, getMetroStatus } from "@/lib/stm";

/** A warning under "Nearest metro" when one of the station's lines is disrupted right now (ADR 0074).
 *  Renders nothing without the STM key, when the feed fails, or when service is normal. */
export async function NearestMetroStatus({ lines }: { lines: MetroLine[] }) {
  const down = disruptedLines(lines, await getMetroStatus());
  if (!down.length) return null;
  return (
    <div role="status" className="mt-1.5 rounded-xl border border-warn-line bg-warn-soft px-3 py-2 text-sm text-warn-ink">
      {down.map((s) => (
        <p key={s.line} className="flex items-start gap-2">
          <TriangleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />
          <span>
            <span aria-hidden className="mr-1 inline-block size-2.5 rounded-full align-middle" style={{ backgroundColor: LINE_COLOURS[s.line] }} />
            <span className="font-semibold">{LINE_NAMES[s.line]}</span>: {s.message ?? "Service disruption"}
          </span>
        </p>
      ))}
      <a href={STM_STATUS_PAGE} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-semibold underline">STM service status</a>
    </div>
  );
}
