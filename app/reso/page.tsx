import { MartletNav } from "@/components/layout/MartletNav";
import { Suspense } from "react";
import { ResoMap } from "@/components/map/ResoMap";
import { MetroStatus } from "@/components/reso/MetroStatus";

export const metadata = { title: "RÉSO map · McGill Martlet" };

export default function ResoPage() {
  return <div className="min-h-screen bg-canvas text-ink-soft"><MartletNav />
    <main className="mx-auto max-w-5xl px-5 py-9">
      <h1 className="text-3xl font-bold">RÉSO map</h1>
      <p className="mt-2 mb-5 text-ink-muted">The underground city near campus: what&apos;s connected, and where the metro runs. Tap a dot to see where you can walk without going outside.</p>
      <Suspense fallback={null}><MetroStatus /></Suspense>
      <ResoMap />
    </main>
  </div>;
}
