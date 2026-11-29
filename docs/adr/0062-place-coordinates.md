# 0062. Rounded place coordinates, and place meetups copy the place

- **Status:** Accepted
- **Date:** 2026-11-29
- **Amends:** [0055](0055-meetups-at-places.md)

## Context

A meetup at a place must match the place's id, name and coordinates exactly (ADR 0055). Places approved from suggestions kept the full precision of a map tap, 15 to 17 significant digits. The API returns coordinates rounded to 15 significant digits, so the app sent back a value one bit off, and the database refused the meetup ("That place changed or was removed"). 46 of 83 live places were affected.

## Decision

- **Places are stored at 6 decimals** (about 10 cm). A trigger rounds every insert and update, for places and suggestions. Migration 044 rounds the existing rows, and meetups at those places follow through the cascading key.
- **A meetup at a place copies the place's name and position in the database** (a `meetups_copy_place` trigger), so the copy sent by the browser can't mismatch. The key still refuses a place that doesn't exist.

## Consequences

- No more exact-match failures from floating-point round trips.
- Moving or renaming a place still carries its meetups along.
