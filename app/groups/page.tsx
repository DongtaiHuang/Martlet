import type { Metadata } from "next";
import Link from "next/link";
import { MartletNav } from "@/components/layout/MartletNav";
import { GroupCard } from "@/components/groups/GroupCard";
import { GroupForm } from "@/components/groups/GroupForm";
import { GroupsExplorer } from "@/components/groups/GroupsExplorer";
import { JoinByCodeForm } from "@/components/groups/JoinByCodeForm";
import { listGroups } from "@/lib/groups";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getDataMode } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Groups · McGill Martlet" };
export const dynamic = "force-dynamic";

const section = "mt-8 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-6";

export default async function GroupsPage() {
  const signedIn = getDataMode() === "live" && Boolean(await getCurrentUser().catch(() => null));
  const { open, mine } = await listGroups();
  const signIn = (what: string) => (
    <p className="text-sm"><Link href="/login?next=%2Fgroups" className="font-semibold text-brand-ink underline">Sign in</Link> to {what}.</p>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Groups</h1>
        <p className="mt-1 mb-5 text-ink-muted">Study groups, coffee crews, food clubs and game nights that keep meeting. Join one, or start your own.</p>

        {signedIn && (
          <section id="yours" aria-labelledby="yours-heading" className="mb-8 scroll-mt-24">
            <h2 id="yours-heading" className="text-xl font-bold">Your groups</h2>
            {mine.length > 0
              ? <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{mine.map((g) => <GroupCard key={g.id} group={g} />)}</ul>
              : <p className="mt-2 text-ink-muted">You’re not in any groups yet.</p>}
          </section>
        )}

        <section aria-labelledby="open-heading">
          <h2 id="open-heading" className="mb-3 text-xl font-bold">Open groups</h2>
          <GroupsExplorer groups={open} />
        </section>

        <section aria-labelledby="code-heading" className={section}>
          <h2 id="code-heading" className="text-lg font-bold">Got an invite code?</h2>
          <p className="mt-1 mb-4 text-sm text-ink-muted">Invite-only groups aren’t listed. Enter the code a member shared with you.</p>
          {signedIn ? <JoinByCodeForm /> : signIn("join with a code")}
        </section>

        <section id="new" aria-labelledby="new-heading" className={`${section} scroll-mt-24`}>
          <h2 id="new-heading" className="text-lg font-bold">Start a group</h2>
          <p className="mt-1 mb-4 text-sm text-ink-muted">You’ll be the owner. You can make members admins to help run it.</p>
          {signedIn ? <GroupForm /> : signIn("start a group")}
        </section>
      </main>
    </div>
  );
}
