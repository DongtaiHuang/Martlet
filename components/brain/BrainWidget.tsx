import Link from "next/link";
import { ArrowRight, Brain } from "lucide-react";
import { brainSet } from "@/lib/brain";
import { BrainChecklist } from "./BrainChecklist";

/** Feed widget: today's brain set, with a link to /brain (ADR 0078). */
export function BrainWidget() {
  const { day, theme, games } = brainSet();
  return (
    <section aria-labelledby="brain-widget-heading" className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="brain-widget-heading" className="flex items-center gap-2 text-lg font-bold text-ink"><Brain aria-hidden="true" size={18} className="text-brand-ink" />Daily brain set</h2>
        <Link href="/brain" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">All games <ArrowRight aria-hidden="true" size={14} /></Link>
      </div>
      <p className="text-sm text-ink-muted">Today: {theme}</p>
      <BrainChecklist day={day} games={games} hints={false} />
    </section>
  );
}
