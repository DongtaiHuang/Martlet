"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { BookOpen, Check, Landmark, Map, PlusCircle, UserPlus, X } from "lucide-react";

const STORAGE_KEY = "martlet.getting-started";
const CHANGE_EVENT = "martlet:getting-started";

type Saved = { dismissed: boolean; done: string[] };
const EMPTY: Saved = { dismissed: false, done: [] };

function read(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function parse(raw: string): Saved {
  try {
    const value = JSON.parse(raw) as Partial<Saved>;
    return { dismissed: value.dismissed === true, done: Array.isArray(value.done) ? value.done.filter((id) => typeof id === "string") : [] };
  } catch {
    return EMPTY;
  }
}

function write(next: Saved) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: the checklist just won't remember anything.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const STEPS = [
  { id: "explore", href: "/explore", label: "Browse the campus map", hint: "See places and where meetups happen.", icon: Map },
  { id: "meetup", href: "/meetups/new", label: "Plan a meetup", hint: "Pick a spot from the approved places.", icon: PlusCircle },
  { id: "landmarks", href: "/landmarks", label: "Visit a landmark", hint: "Unlock McGill landmarks as you go.", icon: Landmark },
  { id: "guide", href: "/guide", label: "Read the Campus guide", hint: "Quick how-tos for McGill life.", icon: BookOpen },
] as const;

/** First-visit checklist on the feed (ADR 0068). Lives in this browser only; nothing is sent to the server. */
export function GettingStarted({ signedIn }: { signedIn: boolean }) {
  // The raw string is the snapshot, so React sees a stable value between changes. Server render shows nothing.
  const raw = useSyncExternalStore(subscribe, read, () => null);
  if (raw === null) return null;
  const saved = parse(raw);
  if (saved.dismissed) return null;

  const mark = (id: string) => {
    if (!saved.done.includes(id)) write({ ...saved, done: [...saved.done, id] });
  };
  const finished = STEPS.filter((step) => saved.done.includes(step.id)).length;

  return (
    <section aria-labelledby="getting-started-heading" className="mt-4 rounded-2xl border border-brand-line bg-brand-soft p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="getting-started-heading" className="text-lg font-bold text-ink">Getting started</h2>
          <p className="text-sm text-ink-2">{finished} of {STEPS.length} done</p>
        </div>
        <button
          type="button"
          onClick={() => write({ ...saved, dismissed: true })}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-ink-soft hover:bg-surface focus-visible:outline-2 focus-visible:outline-focus"
        >
          <X aria-hidden="true" size={16} />Dismiss
        </button>
      </div>
      {!signedIn && (
        <Link href="/signup" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          <UserPlus aria-hidden="true" size={16} />Create your account with a McGill email
        </Link>
      )}
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {STEPS.map(({ id, href, label, hint, icon: Icon }) => {
          const done = saved.done.includes(id);
          return (
            <li key={id}>
              <Link
                href={href}
                onClick={() => mark(id)}
                className="flex min-h-11 items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2 hover:border-brand focus-visible:outline-2 focus-visible:outline-focus"
              >
                <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full ${done ? "bg-brand text-on-brand" : "bg-surface-muted text-ink-muted"}`}>
                  {done ? <Check size={15} /> : <Icon size={15} />}
                </span>
                <span className="min-w-0">
                  <span className={`block text-sm font-bold ${done ? "text-ink-muted line-through" : "text-ink"}`}>{label}{done && <span className="sr-only"> (done)</span>}</span>
                  <span className="block text-xs text-ink-muted">{hint}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
