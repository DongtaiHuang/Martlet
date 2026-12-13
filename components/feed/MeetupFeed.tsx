"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, GraduationCap, LayoutGrid, List } from "lucide-react";
import { mentionsAnyCourse } from "@/lib/course-codes";
import { filterMeetupsByCategory } from "@/lib/meetup-categories";
import type { FeedLayout } from "@/lib/meetup-calendar";
import type { MeetupCategory, MeetupSummary } from "@/types/meetup";
import { categories, categoryValues } from "./categories";
import { MeetupCalendar } from "./MeetupCalendar";
import { MeetupCard } from "./MeetupCard";
import { Pagination, usePagination } from "./Pagination";

export function MeetupFeed({ meetups, viewerId = null, myCourses = [], layout: initialLayout = "list" }: { meetups: MeetupSummary[]; viewerId?: string | null; myCourses?: string[]; layout?: FeedLayout }) {
  const [layout, setLayout] = useState<FeedLayout>(initialLayout);
  const [category, setCategory] = useState<MeetupCategory | "all">("all");
  const [onlyMyCourses, setOnlyMyCourses] = useState(true);
  // Study meetups for the student's courses: the meetup's course, or a course code in its title or description (issue #25).
  const courseFilter = category === "study" && myCourses.length > 0 && onlyMyCourses;
  const inCategory = filterMeetupsByCategory(meetups, category);
  const visible = courseFilter ? inCategory.filter((meetup) => mentionsAnyCourse(`${meetup.course_code ?? ""} ${meetup.title} ${meetup.description}`, myCourses)) : inCategory;
  const { page, pageCount, pageItems, firstShown, lastShown, goToPage, resetPage, listTop } = usePagination(visible);

  function chooseCategory(value: MeetupCategory | "all") {
    setCategory(value);
    resetPage();
  }

  // List or calendar. Kept in the URL (?layout=calendar) without reloading the meetups.
  function chooseLayout(next: FeedLayout) {
    setLayout(next);
    const url = new URL(window.location.href);
    if (next === "calendar") url.searchParams.set("layout", "calendar");
    else url.searchParams.delete("layout");
    window.history.replaceState(null, "", url);
  }
  const layouts = [
    { value: "list" as const, label: "List", icon: List },
    { value: "calendar" as const, label: "Calendar", icon: CalendarDays },
  ];

  const filters = [
    { value: "all" as const, label: "All", icon: LayoutGrid },
    ...categoryValues.map((value) => ({ value, ...categories[value] })),
  ];

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mt-4 mb-5 flex flex-wrap gap-2">
        {filters.map(({ value, label, icon: Icon }) => (
          <button key={value} type="button" aria-pressed={category === value} onClick={() => chooseCategory(value)} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${category === value ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-ink-2 hover:border-brand-line hover:text-brand-ink-strong"}`}>
            <Icon aria-hidden="true" size={16} />
            {label}
          </button>
        ))}
      </div>
      {category === "study" && myCourses.length > 0 && (
        <button type="button" aria-pressed={onlyMyCourses} onClick={() => { setOnlyMyCourses((on) => !on); resetPage(); }} className={`mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${onlyMyCourses ? "border-brand bg-brand-soft text-brand-ink-strong" : "border-line bg-surface text-ink-2 hover:border-brand-line"}`}>
          <GraduationCap aria-hidden="true" size={16} />
          My courses only ({myCourses.join(", ")})
        </button>
      )}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <p ref={listTop} role="status" className="scroll-mt-4 text-sm font-medium text-ink-muted">{visible.length} {visible.length === 1 ? "meetup" : "meetups"}{category === "all" ? "" : ` · ${categories[category].label}`}{courseFilter ? " · my courses" : ""}{layout === "list" && pageCount > 1 ? ` · showing ${firstShown}–${lastShown}` : ""}</p>
        <div role="group" aria-label="Show meetups as" className="inline-flex rounded-xl border border-line bg-surface p-0.5">
          {layouts.map(({ value, label, icon: Icon }) => (
            <button key={value} type="button" aria-pressed={layout === value} onClick={() => chooseLayout(value)} className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus ${layout === value ? "bg-brand text-on-brand" : "text-ink-muted hover:text-ink-soft"}`}>
              <Icon aria-hidden="true" size={16} />
              {label}
            </button>
          ))}
        </div>
      </div>
      {visible.length > 0 && layout === "calendar" ? (
        <MeetupCalendar meetups={visible} viewerId={viewerId} />
      ) : visible.length > 0 ? (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {pageItems.map((meetup) => <MeetupCard key={meetup.id} meetup={meetup} viewerId={viewerId} />)}
          </div>
          <Pagination page={page} pageCount={pageCount} onChange={goToPage} label="Meetup pages" />
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-5 py-10 text-center">
          <CalendarDays aria-hidden="true" className="mx-auto mb-3 text-brand-ink" />
          <h3 className="text-lg font-bold text-ink-soft">{courseFilter ? "No study meetups for your courses yet" : category === "all" ? "No upcoming meetups" : `No ${categories[category].label.toLowerCase()} meetups yet`}</h3>
          <p className="mt-1 text-sm text-ink-muted">{courseFilter ? "Start one and pick your course, so classmates find it." : category === "all" ? "Start something near campus." : "Try another category to see what’s happening."}</p>
          {category === "all" ? (
            <Link href="/meetups/new" className="mt-4 inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-bold text-brand-ink hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-focus">Create a meetup</Link>
          ) : (
            <button type="button" onClick={() => chooseCategory("all")} className="mt-4 min-h-11 rounded-lg px-3 text-sm font-bold text-brand-ink hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-focus">Clear filter</button>
          )}
        </div>
      )}
    </>
  );
}

