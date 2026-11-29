# 0058. Notification auto-delete

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0021](0021-notifications.md) (notifications), [0038](0038-meetup-cleanup.md) (meetup cleanup)

## Context

Notifications pile up forever. Separately, a notification of a kind the app didn't list (`place_suggestion`, added with Places) made the whole list fail to load.

## Decision

- **Auto-delete (migration 041):** a daily pg_cron job (`purge-old-notifications`) deletes read notifications 14 days after they were read, and unread ones 60 days after they arrived. The page says so.
- **Resilient reading:** the app checks notifications row by row and skips a kind it doesn't know, instead of failing the list. A new kind still needs a label and icon to show.

## Consequences

- Old notifications disappear. Anything that matters lives on its own page anyway (the meetup, listing, request or place).
- Adding a notification kind in a migration can no longer break the page, but it stays hidden until the app learns it.
