import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, FlaskConical, Gamepad2, LogIn } from "lucide-react";
import { FeedUnavailable } from "@/components/feed/FeedUnavailable";
import { FeedViewToggle, type FeedView } from "@/components/feed/FeedViewToggle";
import { MeetupFeed } from "@/components/feed/MeetupFeed";
import { HeroCarousel } from "@/components/feed/HeroCarousel";
import { MarkVisited, VISITED_COOKIE } from "@/components/feed/MarkVisited";
import { GettingStarted } from "@/components/feed/GettingStarted";
import { TodayStrip } from "@/components/feed/TodayStrip";
import { MetroAlertCard } from "@/components/reso/MetroStatus";
import { DailyCard } from "@/components/news/DailyCard";
import { NewsPreview } from "@/components/news/NewsPreview";
import { MontrealWidget } from "@/components/events/MontrealWidget";
import { FlightLeaderboard } from "@/components/game/FlightLeaderboard";
import { MartletFlightLoader } from "@/components/game/MartletFlightLoader";
import { MartletNav } from "@/components/layout/MartletNav";
import { BrainWidget } from "@/components/brain/BrainWidget";
import { DashboardWidgets } from "@/components/feed/DashboardWidgets";
import { DASHBOARD_COOKIE, parseLayout, visibleWidgets, type WidgetId } from "@/lib/dashboard";
import { WeatherWidget, WeatherWidgetLoading } from "@/components/weather/WeatherWidget";
import { TrendPanel, TrendPanelLoading } from "@/components/trends/TrendPanel";
import { listMyCourses } from "@/lib/courses";
import { listGroupsForYou } from "@/lib/groups";
import { GroupsForYou } from "@/components/groups/GroupsForYou";
import { listMeetups, listPastMeetups } from "@/lib/meetups";
import { endsAtMs } from "@/lib/meetup-window";
import { feedLayout, type FeedLayout } from "@/lib/meetup-calendar";
import { PastMeetupList } from "@/components/feed/PastMeetupList";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getDataMode } from "@/lib/supabase/env";
import { isValidTrendType } from "@/lib/trend-validation";
import type { TrendType } from "@/types/trend";

export const dynamic = "force-dynamic";

async function loadUpcomingMeetups() {
  try {
    const meetups = await listMeetups();
    const now = Date.now();
    return meetups
      // Happening now or later (ADR 0060): a meetup stays until it ends.
      .filter((meetup) => meetup.status === "open" && endsAtMs(meetup) > now)
      .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at));
  } catch (error) {
    console.error("Failed to load the meetup feed", error);
    return null;
  }
}

/** Guests can browse; joining, liking and posting need an account (ADR 0025). */
function GuestBanner() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-brand-line bg-brand-soft px-4 py-3">
      <LogIn aria-hidden="true" size={18} className="shrink-0 text-brand-ink" />
      <p className="min-w-0 flex-1 text-sm text-ink-2"><strong className="text-ink">You’re browsing as a guest.</strong> Sign in with your McGill email to join meetups, like them and unlock landmarks.</p>
      <div className="flex flex-wrap gap-2">
        <Link href="/login?next=%2Fmeetups" className="inline-flex min-h-11 items-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Sign in</Link>
        <Link href="/signup" className="inline-flex min-h-11 items-center rounded-xl border border-line-strong bg-surface px-4 text-sm font-bold text-ink-soft hover:border-brand focus-visible:outline-2 focus-visible:outline-focus">Create account</Link>
      </div>
    </div>
  );
}

async function PastMeetups() {
  let past;
  try {
    past = await listPastMeetups();
  } catch (error) {
    console.error("Failed to load past meetups", error);
    return <FeedUnavailable />;
  }
  return <PastMeetupList meetups={past} />;
}

async function UpcomingMeetups({ layout }: { layout: FeedLayout }) {
  const live = getDataMode() === "live";
  const viewer = live ? await getCurrentUser().catch(() => null) : null;


  const [upcoming, myCourses] = await Promise.all([
    loadUpcomingMeetups(),
    // Used by the Study filter; an empty list just hides "My courses".
    viewer ? listMyCourses().then((courses) => courses.map((course) => course.code)).catch(() => []) : [],
  ]);
  // "Groups for your courses" (ADR 0065); nothing if you have no courses or no matching group.
  const groupsForYou = viewer ? await listGroupsForYou(myCourses).catch(() => []) : [];
  if (!upcoming) return <FeedUnavailable />;

  return (
    <>
      {!live && (
        <p className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-warn-line bg-warn-soft px-3 py-2 text-sm text-warn-ink">
          <FlaskConical aria-hidden="true" size={15} />
          <span><strong>Preview:</strong> sample meetups, not real events. Joining and liking need Supabase. See <code>docs/SUPABASE_SETUP.md</code>.</span>
        </p>
      )}
      {live && !viewer && <GuestBanner />}
      <GroupsForYou groups={groupsForYou} />
      <MeetupFeed meetups={upcoming} viewerId={viewer?.id ?? null} myCourses={myCourses} layout={layout} />
    </>
  );
}

function FeedLoading({ subject }: { subject: FeedView }) {
  return (
    <div className="mt-5">
      <p role="status" className="mb-4 text-sm text-ink-muted">Loading {subject}…</p>
      <div aria-hidden="true" className="grid gap-4 motion-safe:animate-pulse md:grid-cols-2">
        {[1, 2].map((card) => (
          <div key={card} className="space-y-4 rounded-2xl border border-line bg-surface p-5">
            <div className="h-6 w-20 rounded-full bg-surface-muted" />
            <div className="h-5 w-2/3 rounded bg-line" />
            <div className="h-4 w-1/2 rounded bg-surface-muted" />
            <div className="h-4 w-4/5 rounded bg-surface-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function MeetupsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string | string[]; trend?: string | string[]; layout?: string | string[] }>;
}) {
  const params = await searchParams;
  // Landmarks left the feed toggle; old links go to their own page.
  if (params.view === "landmarks") redirect("/landmarks");
  const view: FeedView = params.view === "past" ? "past" : "meetups";
  const trendParam = Array.isArray(params.trend) ? params.trend[0] : params.trend;
  const trend: TrendType | null = isValidTrendType(trendParam) ? trendParam : null;
  // The student's widget order (issue #46, ADR 0031). Only visible widgets are rendered, so
  // hidden ones don't fetch anything.
  const cookieStore = await cookies();
  const layout = parseLayout(cookieStore.get(DASHBOARD_COOKIE)?.value);
  // The photo hero is for guests and first visits; signed-in returning students go straight to meetups.
  const viewer = getDataMode() === "live" ? await getCurrentUser().catch(() => null) : null;
  const showHero = layout.hero && (!viewer || !cookieStore.get(VISITED_COOKIE));
  const shown = new Set(visibleWidgets(layout));
  const widgets: Record<WidgetId, () => React.ReactNode> = {
    weather: () => <Suspense fallback={<WeatherWidgetLoading />}><WeatherWidget /></Suspense>,
    trends: () => (
      // key: show the loading state again when switching trend tabs
      <Suspense key={trend ?? "all"} fallback={<TrendPanelLoading />}>
        <TrendPanel view={view} activeType={trend} />
      </Suspense>
    ),
    daily: () => <DailyCard />,
    news: () => <Suspense fallback={null}><NewsPreview /></Suspense>,
    montreal: () => <Suspense fallback={null}><MontrealWidget /></Suspense>,
    brain: () => <BrainWidget />,
    flight: () => (
      <section aria-labelledby="flight-heading" className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 id="flight-heading" className="flex items-center gap-2 text-lg font-bold text-ink"><Gamepad2 aria-hidden="true" size={18} className="text-brand-ink" />Martlet Flight</h2>
          <Link href="/play" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">Full screen <ArrowRight aria-hidden="true" size={14} /></Link>
        </div>
        <MartletFlightLoader embedded />
        <FlightLeaderboard limit={3} compact />
      </section>
    ),
  };
  const slots = Object.fromEntries([...shown].map((id) => [id, widgets[id]()]));
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-8 sm:pt-8">
        <MarkVisited />
        {showHero ? <HeroCarousel /> : <h1 className="sr-only">McGill Martlet</h1>}
        <GettingStarted signedIn={Boolean(viewer)} />
        <Suspense fallback={null}><TodayStrip /></Suspense>
        <Suspense fallback={null}><MetroAlertCard /></Suspense>
        <div className="mt-6 gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
          <section aria-labelledby="feed-heading">
            <h2 id="feed-heading" className="sr-only">{view === "past" ? "Past meetups" : "Upcoming meetups"}</h2>
            <FeedViewToggle view={view} />
            {/* key: show the loading state again when switching views */}
            <Suspense key={view} fallback={<FeedLoading subject={view} />}>
              {view === "past" ? <PastMeetups /> : <UpcomingMeetups layout={feedLayout(params.layout)} />}
            </Suspense>
          </section>
          <aside aria-label="Campus widgets" className="mt-8 min-w-0 lg:mt-0">
            <DashboardWidgets initial={layout} slots={slots} />
          </aside>
        </div>
      </main>
    </div>
  );
}
