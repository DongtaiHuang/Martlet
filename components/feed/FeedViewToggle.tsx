import Link from "next/link";
import { CalendarDays, History, Link2 } from "lucide-react";

export type FeedView = "meetups" | "past";

const OPTIONS = [
  { view: "meetups" as const, href: "/meetups", label: "Upcoming", icon: CalendarDays },
  { view: "past" as const, href: "/meetups?view=past", label: "Past", icon: History },
  { view: "links" as const, href: "/guide/links", label: "McGill links", icon: Link2 },
];

export function FeedViewToggle({ view }: { view: FeedView | "links" }) {
  return (
    <nav aria-label="Choose what the feed shows" className="inline-flex w-full max-w-md rounded-2xl border border-line bg-surface p-1 shadow-sm sm:w-auto">
      {OPTIONS.map(({ view: option, href, label, icon: Icon }) => {
        const active = option === view;
        return (
          <Link
            key={option}
            href={href}
            scroll={view === "links" || option === "links"}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-1.5 text-sm sm:px-3 font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:flex-none sm:text-base ${active ? "bg-brand text-on-brand shadow-sm" : "text-ink-muted hover:bg-surface-muted hover:text-ink-soft"}`}
          >
            <Icon aria-hidden="true" size={17} className="max-[419px]:hidden" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
