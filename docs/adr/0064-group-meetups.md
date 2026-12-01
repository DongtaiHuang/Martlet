# 0064. Group meetups: everyone or members only

- **Status:** Proposed
- **Date:** 2026-12-01
- **Builds on:** [0063](0063-groups.md) (groups), [0051](0051-blocking.md) (blocking)

## Context

Groups (ADR 0063) need meetups of their own. The host chooses per meetup whether the whole campus sees it or only the group (issue #42). Until now every signed-in student could read every meetup, peck and flap (migration 001), and guests read meetups through `guest_meetups` (ADR 0025).

## Decision

- **Two columns on `meetups` (migration 047):** `group_id` (nullable, deletes with the group) and `visibility` (`everyone` default, or `members`). `members` requires a group.
- **Who can host for a group:** a member, never for a hidden group (a trigger checks it on insert). The group and visibility are fixed at creation; editing a meetup doesn't change them.
- **Everyone:** an ordinary feed meetup that carries the group's name as a badge, when you can see the group. Group members get a new-meetup notice.
- **Members only:** the "Read meetups" policy lets only the host and the group's members read it. Polls and photos already read through `exists (... from meetups)`, so they follow. The pecks and flaps read policies now do the same, so attendee data of a members-only meetup stays inside the group. Non-members can't peck or flap it, and the new-meetup notice goes to members only.
- **Leaving or being removed** deletes that student's pecks and flaps on the group's members-only meetups.
- **Guests** see "Everyone" meetups only. The group badge shows to guests only for an open, listed group, so an invite-only group's name never leaks.
- **Blocking** still applies to joining the group; this change adds no new blocking rule.

## Consequences

- The feed, explore map and detail page show members-only meetups only to people allowed to see them, with no change to those queries: RLS filters them.
- Members-only meetups are not moderated differently from others; reports reach the same moderators.
- Next: "Groups for you" discovery by course code, then group chat.
