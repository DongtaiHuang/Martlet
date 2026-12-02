import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Lock, Users } from "lucide-react";
import { MartletNav } from "@/components/layout/MartletNav";
import { categories } from "@/components/feed/categories";
import { GroupControls, InviteCode } from "@/components/groups/GroupControls";
import { GroupForm } from "@/components/groups/GroupForm";
import { MemberList } from "@/components/groups/MemberList";
import { GROUP_ID_PATTERN } from "@/lib/group-validation";
import { getGroup } from "@/lib/groups";
import { listGroupMeetups } from "@/lib/meetups";
import { getGroupChat } from "@/lib/group-chat";
import { GroupChat } from "@/components/groups/GroupChat";
import { MeetupCard } from "@/components/feed/MeetupCard";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getDataMode } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

const load = async (id: string) => (GROUP_ID_PATTERN.test(id) ? getGroup(id) : null);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const page = await load((await params).id);
  return { title: `${page?.group.name ?? "Group"} · McGill Martlet` };
}

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const page = await load((await params).id);
  if (!page) notFound();
  const { group, members, code } = page;
  const user = getDataMode() === "live" ? await getCurrentUser().catch(() => null) : null;
  const signedIn = Boolean(user);
  const [meetups, chat] = await Promise.all([listGroupMeetups(group.id), group.myRole ? getGroupChat(group.id).catch(() => null) : null]);
  const { label, icon: Icon, color } = categories[group.category];
  const runs = group.myRole === "owner" || group.myRole === "admin";
  const card = "mt-5 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6";

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <MartletNav />
      <main className="mx-auto max-w-3xl px-4 py-7 sm:px-8 sm:py-10">
        <Link href="/groups" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><ArrowLeft aria-hidden="true" size={16} /> Groups</Link>
        <article className="mt-3 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-8">
          <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${color}`}><Icon aria-hidden="true" size={12} />{label}</span>
            {group.courseCode && <span className="rounded-full bg-surface-muted px-2 py-0.5 text-ink-soft">{group.courseCode}</span>}
            {group.access === "invite" && <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2 py-0.5 text-ink-soft"><Lock aria-hidden="true" size={12} />Invite-only</span>}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight [overflow-wrap:anywhere] sm:text-4xl">{group.name}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-ink-muted"><Users aria-hidden="true" size={16} />{group.memberCount} {group.memberCount === 1 ? "member" : "members"}</p>
          {group.description && <p className="mt-4 whitespace-pre-line text-ink-2 [overflow-wrap:anywhere]">{group.description}</p>}
          <div className="mt-5">
            {signedIn
              ? <GroupControls id={group.id} name={group.name} role={group.myRole} memberCount={group.memberCount} />
              : <p className="text-sm"><Link href={`/login?next=${encodeURIComponent(`/groups/${group.id}`)}`} className="font-semibold text-brand-ink underline">Sign in</Link> to join this group.</p>}
          </div>
        </article>

        <section aria-labelledby="meetups-heading" className={card}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="meetups-heading" className="text-lg font-bold">Meetups</h2>
            {group.myRole && <Link href={`/meetups/new?group=${group.id}`} className="inline-flex min-h-11 items-center rounded-xl bg-brand px-4 text-sm font-bold text-on-brand hover:bg-brand-hover">Host a meetup</Link>}
          </div>
          {meetups.length === 0
            ? <p className="text-sm text-ink-muted">{group.myRole ? "No meetups planned yet. Host the first one." : "No public meetups planned. Join the group to see members-only ones."}</p>
            : <ul className="grid gap-4">{meetups.map((m) => <li key={m.id}><MeetupCard meetup={m} viewerId={user?.id ?? null} /></li>)}</ul>}
        </section>

        {chat && (
          <section aria-labelledby="chat-heading" className={card}>
            <h2 id="chat-heading" className="mb-3 text-lg font-bold">Chat</h2>
            <GroupChat groupId={group.id} initial={chat} />
          </section>
        )}

        {group.myRole && code && (
          <section aria-labelledby="code-heading" className={card}>
            <h2 id="code-heading" className="text-lg font-bold">Invite code</h2>
            <p className="mt-1 mb-3 text-sm text-ink-muted">Share it with people you want in the group. They enter it on the Groups page.</p>
            <InviteCode id={group.id} code={code} canReset={runs} />
          </section>
        )}

        {group.myRole && (
          <section aria-labelledby="members-heading" className={card}>
            <h2 id="members-heading" className="mb-2 text-lg font-bold">Members</h2>
            <MemberList id={group.id} members={members} myRole={group.myRole} />
          </section>
        )}

        {runs && (
          <section aria-labelledby="edit-heading" className={card}>
            <h2 id="edit-heading" className="mb-4 text-lg font-bold">Edit group</h2>
            <GroupForm group={{ id: group.id, name: group.name, category: group.category, description: group.description, courseCode: group.courseCode, access: group.access }} />
          </section>
        )}
      </main>
    </div>
  );
}
