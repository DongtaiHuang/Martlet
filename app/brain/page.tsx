import type { Metadata } from "next";
import { MartletNav } from "@/components/layout/MartletNav";
import { BrainChecklist } from "@/components/brain/BrainChecklist";
import { GameLink } from "@/components/brain/GameLink";
import { BRAIN_GROUPS, brainSet, brainWeek, STRETCH } from "@/lib/brain";

export const metadata: Metadata = { title: "Daily brain set · McGill Martlet" };
// The set depends on today's date, so the page can't be prerendered at build time.
export const dynamic = "force-dynamic";

const card = "rounded-2xl border border-line bg-surface p-5 shadow-sm";

export default function BrainPage() {
  const today = brainSet();
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Daily brain set</h1>
        <p className="mt-1 mb-5 text-ink-muted">Four short games a day: logic, knowledge, words and chess. A new set every midnight.</p>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section aria-labelledby="today-heading" className={card}>
            <h2 id="today-heading" className="text-lg font-bold">Today&apos;s set</h2>
            <p className="text-sm text-ink-muted">{today.weekday} · {today.theme}</p>
            <BrainChecklist day={today.day} games={today.games} />
            <h3 className="mt-4 border-t border-line-soft pt-3 text-sm font-bold">Want more? Pick one</h3>
            <ul>
              {STRETCH.map((game) => (
                <li key={game.name} className="flex flex-wrap items-center gap-x-3"><GameLink name={game.name} url={game.url} /><span className="text-sm text-ink-muted">{game.hint}</span></li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-muted">Most games are on other sites, which may ask for an account or a subscription. Your ticks stay on this device.</p>
          </section>
          <div className="space-y-6">
            <section aria-labelledby="week-heading" className={card}>
              <h2 id="week-heading" className="text-lg font-bold">This week</h2>
              <ul className="mt-2 space-y-2.5">
                {brainWeek().map((set) => (
                  <li key={set.weekday} aria-current={set.weekday === today.weekday ? "date" : undefined} className={`text-sm ${set.weekday === today.weekday ? "border-l-4 border-brand pl-3" : ""}`}>
                    <p className="font-semibold">{set.weekday} · {set.theme}</p>
                    <p className="text-ink-muted">{set.games.slice(0, 3).map((game) => game.name).join(", ")}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="tips-heading" className={card}>
              <h2 id="tips-heading" className="text-lg font-bold">Get more from it</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
                <li>Stop after the set. More rounds of one game mostly train that game.</li>
                <li>When you miss one, read why, then write down one fact.</li>
                <li>Review those facts on Sunday. Spaced recall is what makes them stick.</li>
              </ul>
            </section>
          </div>
        </div>
        <section aria-labelledby="all-heading" className="mt-8">
          <h2 id="all-heading" className="text-xl font-bold">All games</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRAIN_GROUPS.map((group) => (
              <div key={group.title} className={card}>
                <h3 className="font-bold">{group.title}</h3>
                <ul className="mt-1">{group.games.map((game) => <li key={game.id}><GameLink name={game.name} url={game.url} /></li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
