"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Trophy } from "lucide-react";
import { resoLeaderboardAction, startResoPlayAction, submitResoGuessAction } from "@/app/play/reso/actions";
import { ResoMap } from "@/components/map/ResoMap";
import { BUILDINGS, STATIONS } from "@/lib/reso-data";
import { connectionsFor, inGuessArea } from "@/lib/reso";
import type { Leaderboard, ResoPlay, ResoReveal } from "@/lib/reso-guess";

type Pin = [number, number];
type Load = "loading" | "guest" | "soon" | "error" | ResoPlay;
const ROUNDS = 5;
const MEDALS = ["🥇", "🥈", "🥉"];

/** Same flat-earth metres as migration 052; plenty for a few kilometres downtown. */
const metres = (a: Pin, b: Pin) => Math.hypot((a[0] - b[0]) * 78700, (a[1] - b[1]) * 111200);
const nearestStation = (at: Pin) => STATIONS.reduce((best, s) => (metres(s.at, at) < metres(best.at, at) ? s : best));
const firstOpenRound = (reveals: ResoReveal[]) => {
  for (let r = 1; r <= ROUNDS; r++) if (!reveals.some((g) => g.round === r)) return r;
  return ROUNDS + 1;
};
const distanceText = (m: number) => (m < 1000 ? `${m} m away` : `${(m / 1000).toFixed(1)} km away`);

function RevealCard({ reveal, last, onNext }: { reveal: ResoReveal; last: boolean; onNext: () => void }) {
  const { answer } = reveal;
  const at: Pin = [answer.lng, answer.lat];
  const building = BUILDINGS.find((b) => b.id === answer.building_id);
  const station = nearestStation(at);
  const links = building ? connectionsFor(building.id) : [];
  const nextRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { nextRef.current?.focus(); }, []); // the Guess button just unmounted; keep keyboard focus here
  return (
    <div role="status" className="mt-4 rounded-2xl border border-line bg-surface p-4 text-sm text-ink-2 shadow-sm">
      <p className="text-lg font-bold text-ink">{reveal.points.toLocaleString("en-CA")} points · {distanceText(reveal.distance_m)}</p>
      <p className="mt-1 font-semibold text-ink">{answer.title}</p>
      {answer.note && <p className="mt-1">{answer.note}</p>}
      <p className="mt-1">Nearest metro: {station.name}{metres(station.at, at) > 30 ? ` (${Math.round(metres(station.at, at))} m)` : ""}</p>
      {building && links.length > 0 && <p className="mt-1">{building.name} connects indoors to {links.map((l) => l.name).join(", ")}.</p>}
      {answer.source_url && <p className="mt-1"><a href={answer.source_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-ink underline">Photo source on Wikimedia Commons</a></p>}
      <button ref={nextRef} type="button" onClick={onNext} className="mt-3 inline-flex min-h-11 items-center rounded-full bg-brand px-5 font-bold text-on-brand focus-visible:outline-2 focus-visible:outline-focus">
        {last ? "See your score" : "Next photo"}
      </button>
    </div>
  );
}

function ResoLeaderboard() {
  const [board, setBoard] = useState<Leaderboard | null | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    resoLeaderboardAction(10).then((b) => { if (alive) setBoard(b); }, () => { if (alive) setBoard(null); });
    return () => { alive = false; };
  }, []);
  return (
    <section aria-labelledby="reso-board-heading" className="mt-6 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
      <h2 id="reso-board-heading" className="flex items-center gap-2 text-lg font-bold text-ink"><Trophy aria-hidden="true" size={18} className="text-amber-500" /> Today&apos;s best explorers</h2>
      {board === undefined ? <p role="status" className="mt-2 text-sm text-ink-muted">Loading scores…</p>
        : board === null ? <p className="mt-2 text-sm text-ink-muted">The leaderboard isn&apos;t available right now.</p>
        : (
          <>
            <ol className="mt-2 divide-y divide-line-soft">
              {board.top.map((r) => (
                <li key={`${r.rank}-${r.name}`} className={`flex items-center gap-3 py-2 text-sm ${r.me ? "font-bold text-brand-ink" : "text-ink-2"}`}>
                  <span className="w-7 shrink-0 text-center tabular-nums">{MEDALS[r.rank - 1] ?? r.rank}</span>
                  <span className="min-w-0 flex-1 truncate">{r.name}{r.me && <span className="sr-only"> (you)</span>}</span>
                  <span className="font-bold tabular-nums text-ink">{r.score.toLocaleString("en-CA")}</span>
                </li>
              ))}
            </ol>
            {board.me && <p className="mt-2 text-xs text-ink-muted">You&apos;re #{board.me.rank} of {board.players} today.</p>}
          </>
        )}
    </section>
  );
}

/** RÉSO Guess (ADR 0073): five photos a day; drop a pin where each was taken. The database scores every guess. */
export function ResoGuess({ signedIn }: { signedIn: boolean }) {
  const [load, setLoad] = useState<Load>(signedIn ? "loading" : "guest");
  const [reveals, setReveals] = useState<ResoReveal[]>([]);
  const [total, setTotal] = useState(0);
  const [round, setRound] = useState(1);
  const [pick, setPick] = useState<Pin | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const start = useCallback(async (dayBefore?: string) => {
    const play = await startResoPlayAction().catch(() => "error" as const);
    setLoad(play);
    setPick(null);
    if (typeof play === "string") return;
    if (dayBefore) setNotice(dayBefore !== play.day ? "A new day started, so here are today's photos." : "That photo was already scored, so your game was reloaded.");
    setReveals(play.guesses);
    setTotal(play.total);
    setRound(firstOpenRound(play.guesses));
  }, []);

  useEffect(() => {
    if (!signedIn) return;
    let alive = true;
    startResoPlayAction().catch(() => "error" as const).then((play) => {
      if (!alive) return;
      setLoad(play);
      if (typeof play === "string") return;
      setReveals(play.guesses);
      setTotal(play.total);
      setRound(firstOpenRound(play.guesses));
    });
    return () => { alive = false; };
  }, [signedIn]);

  if (load === "loading") return <p role="status" className="text-ink-muted">Loading today&apos;s photos…</p>;
  if (load === "guest") return <p className="rounded-2xl border border-line bg-surface p-5 text-ink-2 shadow-sm"><Link href="/login?next=%2Fplay%2Freso" className="font-semibold text-brand-ink underline">Sign in</Link> to play today&apos;s five photos and join the leaderboard.</p>;
  if (load === "soon") return <p className="rounded-2xl border border-line bg-surface p-5 text-ink-2 shadow-sm">Coming soon: we&apos;re still collecting photos.</p>;
  if (load === "error") return <p role="alert" className="rounded-2xl border border-line bg-surface p-5 text-ink-2 shadow-sm">Couldn&apos;t load today&apos;s photos. Try again in a moment.</p>;

  const play = load;
  if (round > ROUNDS) {
    return (
      <div>
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
          <p className="text-3xl font-extrabold text-ink">{total.toLocaleString("en-CA")} <span className="text-lg font-semibold text-ink-muted">/ 5,000</span></p>
          <ol className="mt-3 space-y-1 text-sm text-ink-2">
            {[...reveals].sort((a, b) => a.round - b.round).map((r) => (
              <li key={r.round} className="flex gap-2"><span className="w-6 tabular-nums">{r.round}.</span><span className="flex-1">{r.answer.title}{r.answer.source_url && <> · <a href={r.answer.source_url} target="_blank" rel="noopener noreferrer" className="text-brand-ink underline">photo source</a></>}</span><span className="tabular-nums">{r.points}</span></li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-ink-muted">New photos tomorrow. Meanwhile, the <Link href="/reso" className="font-semibold text-brand-ink underline">RÉSO map</Link> shows every indoor link.</p>
        </div>
        <ResoLeaderboard />
      </div>
    );
  }

  const photo = play.rounds.find((r) => r.round === round)!;
  const reveal = reveals.find((r) => r.round === round) ?? null;

  async function guess() {
    if (!pick || busy) return;
    if (!inGuessArea(pick[0], pick[1])) { setNotice("Pick a spot in downtown Montréal."); return; }
    setBusy(true);
    setNotice(null);
    const result = await submitResoGuessAction(round, pick[0], pick[1]).catch(() => "error" as const);
    if (result === "rejected") await start(play.day);
    setBusy(false);
    if (result === "rejected") return;
    if (result === "guest" || result === "error") { setNotice("Couldn't send that guess. Try again."); return; }
    setReveals((rs) => [...rs.filter((r) => r.round !== result.round), result]);
    setTotal(result.total);
  }

  function next() {
    setPick(null);
    setRound(firstOpenRound(reveals));
  }

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm text-ink-muted">
        <span className="font-semibold text-ink">Photo {round} of {ROUNDS}</span>
        <span className="tabular-nums">{total.toLocaleString("en-CA")} points</span>
      </div>
      <figure>
        <div className="relative h-[45vh] max-h-[440px] min-h-56 overflow-hidden rounded-2xl bg-black">
          <Image src={photo.image} alt={`Round ${round} photo: somewhere in the underground city`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" priority />
        </div>
        <figcaption className="mt-1 text-xs text-ink-subtle">Photo: {photo.author} · {photo.licence}</figcaption>
      </figure>
      {notice && <p role="status" className="mt-3 text-sm font-semibold text-brand-ink">{notice}</p>}
      <p className="mt-4 mb-2 text-sm text-ink-2">{reveal ? "Here's where it was." : pick ? "Move the pin if you like, then lock it in." : "Tap the map where you think this photo was taken."}</p>
      <ResoMap picking={!reveal} onPick={reveal ? () => {} : setPick} guess={reveal ? [reveal.guess.lng, reveal.guess.lat] : pick} answer={reveal ? [reveal.answer.lng, reveal.answer.lat] : null} />
      {reveal ? <RevealCard key={reveal.round} reveal={reveal} last={firstOpenRound(reveals) > ROUNDS} onNext={next} /> : (
        <button type="button" onClick={guess} disabled={!pick || busy}
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-bold text-on-brand disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-focus">
          <MapPin aria-hidden="true" size={16} /> {busy ? "Checking…" : "Guess"}
        </button>
      )}
    </div>
  );
}
