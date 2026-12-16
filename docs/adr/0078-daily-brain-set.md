# 0078. Daily brain set: links to outside games, ticks on the device

- **Status:** Proposed
- **Date:** 2026-12-16

## Context

Students like short daily puzzles, and Martlet already has one daily game (RÉSO Guess). We want to find out cheaply whether a daily set belongs in the app before building streaks or our own quiz.

## Decision

- **Links only:** `lib/brain.ts` holds seven weekday sets (logic, knowledge, words, chess) and the full list by skill. No API, no scraping, no migration. Outside games open on their own site in a new tab.
- **Same set for everyone:** picked by the Montréal date (`montrealDayNumber`), so it changes at local midnight in winter and summer.
- **RÉSO Guess is Friday's knowledge game**, so one day a week leads back into Martlet.
- **Where it shows:** `/brain` (open to guests, in More → Play) and a feed widget. Saved feed layouts get the widget at the end.
- **Ticks are self-reported:** "Done" boxes live in `localStorage` (`martlet.brain`) and reset with the set. They earn no Martlet Coin, achievement or leaderboard place.

## Consequences

- Outside games can disappear or add a paywall: check the links once a term.
- Nothing is sent to us, so usage has to be judged by asking students.
- Possible follow-ups, each with its own ADR: private streaks, and a Martlet quiz scored in the database.
