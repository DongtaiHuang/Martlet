import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MartletNav } from "@/components/layout/MartletNav";
import { ResoGuess } from "@/components/game/reso/ResoGuess";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getDataMode } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "RÉSO Guess · McGill Martlet" };
export const dynamic = "force-dynamic";

export default async function ResoGuessPage() {
  const signedIn = getDataMode() === "live" && Boolean(await getCurrentUser().catch(() => null));
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
        <Link href="/play" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><ArrowLeft aria-hidden="true" size={16} /> Games</Link>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">RÉSO Guess</h1>
        <p className="mt-1 mb-5 text-ink-muted">Five photos from Montréal&apos;s underground city, new every day. Drop a pin where you think each one was taken, and learn where the tunnels and metro lines meet.</p>
        <ResoGuess signedIn={signedIn} />
        <section aria-labelledby="how-heading" className="mt-6 rounded-2xl border border-line bg-surface p-5 text-sm text-ink-2 shadow-sm">
          <h2 id="how-heading" className="text-lg font-bold text-ink">How it works</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Everyone gets the same five photos each day, and you play them once.</li>
            <li>Up to 1,000 points a photo: about 500 at 100 m off, and fewer the farther you are.</li>
            <li>After each guess you see where it was, the nearest metro and what it connects to indoors.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
