# 0056. Marty's guided tour

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** Marty the mascot (`components/martlet/FlyingMartlet.tsx`), [0054](0054-places.md) (places)

## Context

Martlet has grown to many features: meetups, Explore, landmarks, places, the board, the marketplace, creators and games. New students don't know where things are. Marty already gives random tips.

## Decision

- **A short guided tour by Marty** (`components/martlet/MartyTour.tsx`) with 8 steps. Each step spotlights a real control, marked with `data-tour` (Feed, Explore, Create, Landmarks, More, your account or Sign in), and Marty explains it. The last step points at Marty himself. It works with the header on larger screens and the bottom tabs on phones. There are Back, Next and Skip buttons, and Escape and the arrow keys work.
- **When it's offered:** once, to new visitors. After a couple of seconds Marty asks "New to Martlet?". Either answer is remembered in the browser (`localStorage`), so it never nags. It isn't offered in games or on the sign-in pages.
- **On request:** tapping Marty shows a tip with **Show me around**. There's also **Help & tour** in the account and More menus.
- Nothing is stored on the server.

## Consequences

- New controls should get a `data-tour` mark and a tour step when they're important enough.
- Clearing site data brings the first-visit offer back; that's harmless.
