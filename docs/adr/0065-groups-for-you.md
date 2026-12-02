# 0065. Groups for you: matching open groups to your courses

- **Status:** Proposed
- **Date:** 2026-12-01
- **Builds on:** [0063](0063-groups.md) (groups), [0064](0064-group-meetups.md) (group meetups)

## Context

Groups can carry a McGill course code (ADR 0063) and students list their own courses (issue #25). Students taking COMP 202 should find the COMP 202 study group without searching.

## Decision

- The meetup feed shows a "Groups for your courses" card to signed-in students: up to 3 open groups whose course code is one of theirs, biggest first, leaving out groups they're already in. It's hidden when there is no match.
- It uses existing reads only (no migration): `groups` RLS already shows only open groups to non-members, and a student reads only their own `user_courses`. Invite-only groups never appear.
- `listGroupsForYou(courseCodes)` in `lib/groups.ts` takes the codes from the caller's own course list. It does nothing in preview mode or when signed out.

## Consequences

- Course-matched groups get discovered with no new data and no extra privacy exposure.
- A group whose owner blocked you (or you blocked) can still be listed; joining it is refused as in ADR 0063.
- Next: group chat.
