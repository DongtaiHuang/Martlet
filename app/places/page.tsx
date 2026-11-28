import type { Metadata } from "next";
import Link from "next/link";
import { MartletNav } from "@/components/layout/MartletNav";
import { PlacesExplorer } from "@/components/places/PlacesExplorer";
import { SuggestPlaceForm } from "@/components/places/SuggestPlaceForm";
import { PLACE_KIND_INFO } from "@/lib/place-kinds";
import { listMySuggestions, listPlaces } from "@/lib/places";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getDataMode } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Places · McGill Martlet" };
export const dynamic = "force-dynamic";

const STATUS = { pending: "Waiting for review", approved: "On the map", declined: "Not added" } as const;

export default async function PlacesPage() {
  const signedIn = getDataMode() === "live" && Boolean(await getCurrentUser().catch(() => null));
  const [places, mine] = await Promise.all([listPlaces(), signedIn ? listMySuggestions() : Promise.resolve([])]);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Places</h1>
        <p className="mt-1 mb-5 text-ink-muted">Where students eat, study, play and hang out around McGill. Tap 📍 on the map to see where you are; ⭐ the places you love.</p>
        <PlacesExplorer places={places} signedIn={signedIn} />

        <section aria-labelledby="suggest-heading" className="mt-8 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-6">
          <h2 id="suggest-heading" className="text-lg font-bold">Suggest a place</h2>
          <p className="mt-1 mb-4 text-sm text-ink-muted">Know a great spot we’re missing? Suggest it and a moderator will add it to the map.</p>
          {signedIn ? <SuggestPlaceForm /> : (
            <p className="text-sm"><Link href="/login?next=%2Fplaces" className="font-semibold text-brand-ink underline">Sign in</Link> to suggest a place.</p>
          )}
          {mine.length > 0 && (
            <>
              <h3 className="mt-6 text-sm font-bold">Your suggestions</h3>
              <ul className="mt-2 divide-y divide-line text-sm">
                {mine.map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span><span className="font-semibold">{s.name}</span> <span className="text-ink-muted">· {PLACE_KIND_INFO[s.kind].label}</span></span>
                    <span className="text-ink-muted">
                      {s.status === "approved" && s.place_id ? <Link href={`/places/${s.place_id}`} className="font-semibold text-ok-ink underline">{STATUS.approved}</Link> : STATUS[s.status]}
                      {s.review_note && ` · “${s.review_note}”`}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
