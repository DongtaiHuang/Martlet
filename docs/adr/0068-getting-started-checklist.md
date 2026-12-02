# 0068. Getting-started checklist

- **Status:** Proposed
- **Date:** 2026-12-02
- **Builds on:** [0008](0008-client-side-locate-me.md) (keep user data in the browser)

## Context

With the photo hero limited to guests and first visits (feed reorder), new students land on the feed with no hint of what to do first.

## Decision

- **A dismissible checklist on the feed**: browse the map, plan a meetup, visit a landmark, read the guide. Guests also get a "Create your account" button.
- **Browser-only state.** Done steps and the dismissal live in `localStorage` on this device. No migration, no server call, no user id. A step counts as done when its link is clicked.
- **Rename "Student guide" to "Campus guide"** in the page title, the More menu and the README. The `/guide` URL stays.

## Consequences

- Progress doesn't follow a student to another device, and clearing site data brings the list back. Acceptable for a hint.
- Steps are not verified against real activity. A synced or verified checklist would need a new ADR.
