# 0060. Meetup durations and past meetups

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0038](0038-meetup-cleanup.md) (cleanup), [0025](0025-guest-browsing.md) (guest browsing)

## Context

A meetup was just a start time. It disappeared from the feed the moment it began, and nobody could join a study session already under way. Past meetups were hard to find.

## Decision

- **Durations (migration 043):** `duration_minutes` (15 to 720; the form offers 30 min to 12 h, default 1 h). A trigger keeps `ends_at = starts_at + duration`. Existing meetups get 1 hour.
- **Join until it ends:** the join (Peck) and Flap rules allow `now() < ends_at`. Ongoing meetups stay in the feed, Explore and the guest view, with a **"Happening now · until …"** badge. Editing and cancelling are still only allowed before the start.
- **Past meetups:** a **Past** tab on the feed lists meetups that ended in the last 30 days, grouped by day, linking to each meetup's page and album. Guests see it through `guest_past_meetups()`.
- **Cleanup** (024) now counts the 30 days from the end.

## Consequences

- Run 043 before deploying: the app reads `duration_minutes` and `ends_at`.
- A 12-hour meetup is joinable all day. Hosts pick a realistic length.
