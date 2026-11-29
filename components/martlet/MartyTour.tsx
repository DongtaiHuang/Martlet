"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FlyingMartletSprite } from "./FlyingMartletSprite";
import { earn } from "@/components/achievements/earn";

/** Start the tour from anywhere: `window.dispatchEvent(new Event(MARTY_TOUR_EVENT))`. */
export const MARTY_TOUR_EVENT = "martlet:tour";
const SEEN_KEY = "martlet-tour-v1";

type Step = { target?: string; title: string; body: string };

/** The tour (ADR 0056). Targets are `data-tour` attributes on the real controls; the first visible one is used. */
const steps = (signedIn: boolean): Step[] => [
  { title: "Hi, I’m Marty! 👋", body: "Martlet is how McGill students meet up, explore Montréal and play together. Let me show you around: it takes a minute." },
  { target: "feed", title: "Feed", body: "Upcoming meetups from other students. Peck to join one, Flap to save it for later." },
  { target: "explore", title: "Explore", body: "One map with meetups (round badges), landmarks (towers) and places to eat and hang out (square badges). Tap 📍 to see where you are." },
  { target: "create", title: "Create", body: "Host a meetup in seconds. Pick a McGill building or a place right on the map." },
  { target: "landmarks", title: "Landmarks", body: "Photo challenges around campus and the city. Snap one to unlock it and grow its tower." },
  { target: "more", title: "More", body: "Places, the Campus board, the Marketplace, Creators, McGill News, and four games, including Drift races with friends." },
  signedIn
    ? { target: "account", title: "Your account", body: "Your profile, progress, achievements, light or dark mode, and Sign out. “Help & tour” in here brings me back." }
    : { target: "account", title: "Sign in", body: "Sign in with your McGill email to join meetups, save favourite places and race your friends." },
  { target: "marty", title: "That’s me!", body: "Tap me any time for a tip or to replay this tour. Have fun out there! 🐦" },
];

/** The first visible element for a tour target. */
function findTarget(name?: string): HTMLElement | null {
  if (!name) return null;
  const selector = name === "marty" ? "[data-marty]" : `[data-tour="${name}"]`;
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden") return el;
  }
  return null;
}

/**
 * Marty's guided tour: offered once to new visitors, and started any time from Marty or the
 * "Help & tour" menu items. Spotlights each main control with Marty explaining it.
 */
export function MartyTour() {
  const pathname = usePathname();
  const [step, setStep] = useState<number | null>(null);
  const [offer, setOffer] = useState(false);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const list = useMemo(() => steps(signedIn), [signedIn]);
  const current = step === null ? null : list[step];
  // Keyed by the target's name, so following it doesn't re-run on every render.
  const target = current ? (current.target ?? "") : null;

  // The account button says whether you're signed in (data-signed-in), so the last steps fit.
  const start = useCallback(() => { setSignedIn(findTarget("account")?.dataset.signedIn === "true"); setOffer(false); setStep(0); try { localStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ } }, []);
  const close = useCallback(() => setStep(null), []);

  // Start on request; offer once to new visitors (not in games, where the screen is busy).
  useEffect(() => {
    window.addEventListener(MARTY_TOUR_EVENT, start);
    return () => window.removeEventListener(MARTY_TOUR_EVENT, start);
  }, [start]);
  useEffect(() => {
    let seen = true;
    try { seen = Boolean(localStorage.getItem(SEEN_KEY)); } catch { /* private mode: never nag */ }
    if (seen || pathname.startsWith("/play") || pathname.startsWith("/login") || pathname.startsWith("/signup")) return;
    const t = setTimeout(() => setOffer(true), 2500);
    return () => clearTimeout(t);
  }, [pathname]);
  const later = () => { setOffer(false); try { localStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ } };

  // Follow the target as the page scrolls or resizes.
  useLayoutEffect(() => {
    if (target === null) return;
    const el = findTarget(target || undefined);
    el?.scrollIntoView({ block: "nearest" });
    const update = () => setRect(el ? el.getBoundingClientRect() : null);
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => { window.removeEventListener("resize", update); window.removeEventListener("scroll", update, true); };
  }, [target, step]);

  useEffect(() => { if (step !== null) card.current?.focus(); }, [step]);

  useEffect(() => {
    if (step === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setStep((s) => (s === null ? s : s < list.length - 1 ? s + 1 : null));
      if (e.key === "ArrowLeft") setStep((s) => (s === null || s === 0 ? s : s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, close, list.length]);

  const btn = "inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

  if (offer && step === null) {
    return (
      <div role="dialog" aria-labelledby={titleId} className="fixed right-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-[80] w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border-2 border-brand-line bg-surface p-4 text-ink shadow-xl sm:right-6 sm:bottom-6">
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="w-14 shrink-0"><FlyingMartletSprite /></span>
          <div>
            <p id={titleId} className="font-extrabold">New to Martlet?</p>
            <p className="mt-0.5 text-sm text-ink-2">I’m Marty. Want a quick tour of everything you can do here?</p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={start} className={`${btn} flex-1 bg-brand text-on-brand hover:bg-brand-hover`}>Show me around</button>
          <button type="button" onClick={later} className={`${btn} border border-line-strong text-ink-2 hover:border-brand`}>Maybe later</button>
        </div>
      </div>
    );
  }
  if (!current || step === null) return null;

  // Place the card next to the spotlight: below it in the top half of the screen, above it otherwise.
  const pad = 8;
  const vw = typeof window === "undefined" ? 400 : window.innerWidth;
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const width = Math.min(340, vw - 24);
  const style: React.CSSProperties = rect
    ? {
        width,
        left: Math.max(12, Math.min(vw - width - 12, rect.left + rect.width / 2 - width / 2)),
        ...(rect.top + rect.height / 2 < vh / 2 ? { top: rect.bottom + pad + 10 } : { bottom: vh - rect.top + pad + 10 }),
      }
    : { width, left: (vw - width) / 2, top: Math.max(24, vh / 2 - 150) };
  const last = step === list.length - 1;

  return (
    <div className="fixed inset-0 z-[80]" onClick={close}>
      {rect ? (
        <div aria-hidden="true" className="pointer-events-none fixed rounded-2xl ring-4 ring-amber-300 transition-all duration-300"
          style={{ left: rect.left - pad, top: rect.top - pad, width: rect.width + pad * 2, height: rect.height + pad * 2, boxShadow: "0 0 0 9999px rgb(0 0 0 / 0.55)" }} />
      ) : <div aria-hidden="true" className="fixed inset-0 bg-black/55" />}
      <div ref={card} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} onClick={(e) => e.stopPropagation()}
        className="fixed rounded-2xl border-2 border-brand-line bg-surface p-4 text-ink shadow-2xl outline-none" style={style}>
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="w-12 shrink-0"><FlyingMartletSprite /></span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink-muted">Marty’s tour · {step + 1} of {list.length}</p>
            <h2 id={titleId} className="text-lg font-extrabold">{current.title}</h2>
            <p className="mt-1 text-sm text-ink-2">{current.body}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={close} className={`${btn} mr-auto px-2 text-ink-muted hover:text-ink`}>Skip</button>
          {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className={`${btn} border border-line-strong text-ink-2 hover:border-brand`}>Back</button>}
          <button type="button" onClick={() => { if (last) { close(); void earn("guided-tour"); } else setStep(step + 1); }} className={`${btn} bg-brand text-on-brand hover:bg-brand-hover`}>{last ? "Done" : "Next"}</button>
        </div>
      </div>
    </div>
  );
}
