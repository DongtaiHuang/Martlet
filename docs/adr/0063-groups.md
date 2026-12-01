# 0063. Groups: open or invite-only, with an owner and admins

- **Status:** Proposed
- **Date:** 2026-12-01
- **Builds on:** [0051](0051-blocking.md) (blocking), [0053](0053-drift-live-races.md) (room codes)

## Context

Issue #42: students want ongoing groups (a course study group, a coffee crew, a food club, a game night), not just one-off meetups. The issue asks that only members see member-only details, that only the creator or admins edit a group, and that the page works at 375px and in preview mode. Group meetups, discovery and chat build on this, in later PRs.

## Decision

- **A group** has a name, one meetup category, a description, an optional course code (the `public.courses` format, so it can match profile courses later, issue #25) and an access setting chosen by its creator:
  - **Open:** listed on `/groups`, visible to guests, and anyone signed in can join.
  - **Invite-only:** not listed and invisible to non-members. A member shares a 6-character code (the Drift room alphabet, no 0/O/1/I). The owner or an admin can replace the code; the old one stops working.
- **Roles:** the creator is the **owner**. The owner makes members **admins**. The owner and admins edit the group and remove members; admins can't remove other admins or the owner. Only the owner deletes the group. An owner who leaves hands it to the longest-serving admin, else the longest-serving member; the last one out deletes it.
- **Authorization is in the database (migration 045).** RLS is read-only: open groups for everyone, invite-only groups, member lists and codes for members only. Every change goes through `security definer` functions that take the user from the session. The member count is kept by a trigger.
- **Blocking (ADR 0051):** you can't join a group whose owner you've blocked or who blocked you, even with a code. The member list leaves out people in a blocked pair with you.
- **Limits:** 200 members per group, 30 groups per student, 5 owned groups, 3 new groups a day.
- **Navigation:** More → Community → Groups (first), and "Your groups" in the account menu. The five phone tabs stay as they are.

## Consequences

- Study groups, clubs and game nights have a home, and invite-only groups stay private.
- Member user ids reach members' browsers (to remove or promote someone). They aren't secret, and the functions check the caller's role.
- Group names and descriptions can't be reported yet; adding a `group` report target and a moderator hide is follow-up work (`groups.hidden` already exists).
- Next: group meetups with "Everyone" or "Members only" visibility (tightens the meetup read policy), the "Groups for you" feed card with course matching, and group chat.
