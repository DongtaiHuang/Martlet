# 0070. Library study rooms: link out, don't book

- **Status:** Proposed
- **Date:** 2026-12-05

## Context

Students want an easier way to book McGill library rooms. Booking runs on a third-party system (LibCal) behind McGill sign-in, and we saw no public API or embed on its pages.

## Decision

- **`/study-rooms`** links to the library's booking page per room category, lists its limits, and offers a study meetup afterwards.
- **No booking, scraping or McGill credentials in Martlet.**

## Considered

- Showing live availability: needs scraping that breaks when the page changes, without the library's permission.
- Booking on the student's behalf: would mean handling McGill passwords.

## Consequences

- The category ids and limits are hard-coded and must be re-checked if the library changes them.
