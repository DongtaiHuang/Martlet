# 0073. RÉSO Guess: a daily photo game scored in the database

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

The RÉSO map (ADR 0072) shows what connects underground, but few students go exploring. A daily "where was this photo taken?" game gives them a reason to learn the tunnels, stations and buildings. A shared daily leaderboard only means something if players can't read the answers.

## Decision

- `/play/reso`: five photos a day (Montréal date), the same for everyone, picked by `md5(day || photo id)`; one play per student per day; sign-in required. Each guess scores `round(1000 · exp(−metres / 150))`.
- **The database holds the answers** (migration 052). `reso_photos`, `reso_plays` and `reso_guesses` have no grants; `security definer` functions do everything:
  - `start_reso_play()` starts or resumes today's play and returns the photos without positions;
  - `submit_reso_guess()` stores one guess per round, scores it, and only then returns the answer;
  - `get_reso_leaderboard()` ranks today's finished plays.
- Rejected: shipping answers to the browser and submitting a total (the Drift pattern, ADR 0037), because anyone could read the answers in dev tools; and scoring in a server action, because the score write would trust whatever called it.
- Photos v1: 13 freely licensed Wikimedia Commons images (CC0, CC BY, CC BY-SA), vetted by hand. Each is indoors, with no recognisable faces, nobody sleeping or in distress, and no sign naming the place. They're re-encoded as 1280 px WebP with metadata stripped and random file names (`scripts/import-reso-photos.mjs`). Positions are set by hand to the OSM point of the station or building, because Commons geotags were up to 130 m off.
- Credit: "Photo: author · licence" under the photo during the round. The Commons source link, whose file name often names the place, appears only with the reveal and on the end screen.
- Guesses are map clicks on the RÉSO map, not the player's position: "show my location" is unchanged (ADR 0008).

## Consequences

- Adding photos means a new entry in `scripts/reso-photos.json`, a rerun of the import script, and a new migration with the printed insert. The script reads Commons files only; local team photos need a small change to it.
- With 13 photos a set repeats every 2–3 days, until more photos are added.
- Known limit: the repo is public, so the seed rows in migration 052 tie each image path to its position, and every answer is shown after its guess anyway. A determined player can look answers up or remember them, and with 13 photos that takes only a few days. The leaderboard is for fun, not prizes. A larger pool, with future seed rows kept out of the repo, would make this much harder.
- The daily set is fixed when a player starts (`reso_plays.photo_ids`), so deactivating a photo mid-day doesn't shift anyone's rounds.
