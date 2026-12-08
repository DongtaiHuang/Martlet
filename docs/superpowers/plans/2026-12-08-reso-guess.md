# RÉSO Guess Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A daily 5-photo "where in the RÉSO is this?" game at `/play/reso`, scored in the database, with a daily leaderboard.

**Architecture:** Photos (13 vetted Wikimedia Commons images) are stored as static WebP files; their positions live only in a hidden Supabase table. `security definer` functions start the day's play, score one guess at a time and return the answer only after the guess is stored. The client reuses `ResoMap` as the guessing board.

**Tech Stack:** Next.js 16 App Router, React 19, Supabase (Postgres, RLS, RPC), MapLibre 6, `sharp` (dev-only), `node --test`, SQL tests via `npm run test:db` (CI only; no local Docker).

**Spec:** `docs/superpowers/specs/2026-12-07-reso-guess-design.md`

## Global Constraints

- Migration is `supabase/migrations/052_reso_guess.sql`; ADR is `docs/adr/0073-reso-guess-daily-game.md`.
- Answer positions never reach the browser before that round's guess is stored. No select grant on `reso_photos` to `anon`/`authenticated`.
- Day = `(now() at time zone 'America/Montreal')::date`. 5 rounds per day; one play per user per day.
- Points = `round(1000 * exp(-distance_m / 150.0))`; distance in metres = `sqrt(((lng1-lng2)*78700)^2 + ((lat1-lat2)*111200)^2)`, rounded to an integer.
- Guesses outside `[-73.60, 45.48, -73.54, 45.53]` (W,S,E,N) are rejected.
- Credit under each photo: `Photo: <author> · <licence>`; the Commons source link appears only with the reveal.
- Popups and credits use DOM/React text, never HTML strings (ADR 0006). "Show my location" unchanged (ADR 0008).
- Components call `lib/` services through server actions, never Supabase directly.
- Conventional Commits ≤72 chars. Before pushing: `npx tsc --noEmit && npm run lint && npm test && npm run build`.

## Review Focus

1. Reloading mid-game: `start_reso_play` must return the already-guessed rounds with their reveals so the UI resumes at the first unguessed round (SQL test in Task 2; UI resume in Task 4).
2. Midnight rollover during a play: a guess submitted after midnight belongs to the new day, which has no play yet, so it is rejected; the UI then shows "New day — start again" (SQL test in Task 2 can't fake time; covered by the "no play today" rejection test).
3. Fewer than 5 active photos: `start_reso_play` raises `not enough photos`; the page shows "Coming soon" (SQL test Task 2; UI Task 4).
4. Double submit (double click / two tabs): the second guess for a round is rejected by the primary key, and the total is not counted twice (SQL test Task 2).
5. Guest or mock data mode: no RPC calls; the page shows rules and a sign-in link (Task 3 returns null; Task 4 renders it).

---

### Task 1: Photo import, images and seed rows

**Files:**
- Create: `lib/reso-photos.ts` (pure helpers)
- Create: `scripts/reso-photos.json` (the 13 picks)
- Create: `scripts/import-reso-photos.mjs` (dev-only)
- Create: `public/images/reso/*.webp` (13 files, random names)
- Modify: `package.json` (devDependency `sharp`)
- Test: `tests/reso-photos.test.mjs`

**Interfaces:**
- Produces (in `lib/reso-photos.ts`):
  - `type ResoPhotoRow = { image: string; lng: number; lat: number; title: string; building_id: string | null; note: string | null; author: string; licence: string; source_url: string | null }`
  - `checkPhotoRow(row: ResoPhotoRow): string[]` (empty = ok): position inside `CORE_BBOX`; `building_id` null or a `BUILDINGS` id; `image` matches `/^\/images\/reso\/[a-z0-9]{12}\.webp$/`; non-empty title, author, licence.
  - `photoInsertSql(rows: ResoPhotoRow[]): string`: one `insert into public.reso_photos (...) values ...;` with single quotes doubled.

- [ ] **Step 1: Write failing tests** `tests/reso-photos.test.mjs`:

```js
const ok = { image: "/images/reso/abc123def456.webp", lng: -73.5674, lat: 45.5005, title: "Gare Centrale concourse", building_id: "gare-centrale", note: null, author: "A", licence: "CC BY-SA 4.0", source_url: "https://commons.wikimedia.org/wiki/File:X.jpg" };
test("a good row passes", () => assert.deepEqual(checkPhotoRow(ok), []));
test("a row outside the core fails", () => assert.equal(checkPhotoRow({ ...ok, lng: -73.6 }).length, 1));
test("an unknown building fails", () => assert.match(checkPhotoRow({ ...ok, building_id: "nope" }).join(), /nope/));
test("a guessable file name fails", () => assert.equal(checkPhotoRow({ ...ok, image: "/images/reso/gare-centrale.webp" }).length, 1));
test("SQL escapes quotes", () => assert.match(photoInsertSql([{ ...ok, title: "L'escalier" }]), /'L''escalier'/));
test("the shipped picks are valid", () => { /* read scripts/reso-photos.json; every entry's lng/lat inside CORE_BBOX and building_id valid; 13 entries */ });
```

- [ ] **Step 2: Run** `node --test tests/reso-photos.test.mjs` → FAIL (module not found).
- [ ] **Step 3: Implement `lib/reso-photos.ts`.**
- [ ] **Step 4: Write `scripts/reso-photos.json`**: 13 entries `{ commons, lng, lat, title, building_id, note }`:

| # | Commons file | lng, lat | title | building_id |
|---|---|---|---|---|
| 1 | Concourse 2008 Montreal Central Station.jpg | -73.56739, 45.50046 | Gare Centrale concourse | gare-centrale |
| 2 | Relief Montreal Station (7953214506).jpg | -73.56739, 45.50046 | Gare Centrale bas-reliefs | gare-centrale |
| 3 | Place des Arts, Montreal metro (30393814322).jpg | -73.56832, 45.50803 | Place-des-Arts station | null |
| 4 | Centre Eaton de Montreal 10.jpg | -73.57128, 45.50301 | Centre Eaton atrium | eaton-centre |
| 5 | Station Square-Victoria-OACI - 03.jpg | -73.56311, 45.50209 | Square-Victoria-OACI station | null |
| 6 | Underground City (29556981184).jpg | -73.5628, 45.50173 | Square-Victoria tunnel | null |
| 7 | Turnstiles at McGill REM Station.jpg | -73.57246, 45.50224 | McGill REM station | null |
| 8 | Ville souterraine (Bonaventure métro, Montréal).jpg | -73.56696, 45.49819 | Bonaventure station hall | null |
| 9 | Montreal metro peel interior.jpg | -73.57509, 45.50061 | Peel station | null |
| 10 | Promenades Cathedrale 5.jpg | -73.57016, 45.50379 | Promenades Cathédrale | promenades-cathedrale |
| 11 | Complexe Desjardins intérieur.jpg | -73.56443, 45.50746 | Complexe Desjardins atrium | complexe-desjardins |
| 12 | CNIM Escalators at the Bonaventure station.jpg | -73.56696, 45.49819 | Bonaventure station escalators | null |
| 13 | Place Montréal Trust Food Court 2026.JPG | -73.5719, 45.50187 | Place Montréal Trust food court | place-montreal-trust |

  Notes: one short line each (e.g. "Art Deco reliefs from 1943 above the train hall"), or null.
- [ ] **Step 5: Write `scripts/import-reso-photos.mjs`**: for each entry, ask the Commons API (`prop=imageinfo&iiprop=url|extmetadata|user&iiurlwidth=1280`, User-Agent `martlet-reso-import/1.0`, 2 s between requests, backoff on 429) for the 1280 px URL, author (`Artist` text, else uploader), licence (`LicenseShortName`) and description URL; download; `sharp(buf).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78 })` (sharp drops metadata by default); write `public/images/reso/<12 random [a-z0-9]>.webp`; run `checkPhotoRow`; print `photoInsertSql(rows)` to stdout. `npm i -D sharp`.
- [ ] **Step 6: Run it.** `node scripts/import-reso-photos.mjs > .superpowers/sdd/2026-12-08-reso-guess/seed.sql` → 13 files in `public/images/reso/`, each ≤ 300 KB; `node -e` check with sharp that `metadata().exif` is undefined for all.
- [ ] **Step 7: Run tests.** `node --test tests/reso-photos.test.mjs` → PASS; `npm test` → PASS.
- [ ] **Step 8: Commit.** `feat(reso-guess): add vetted Commons photos and import script`

### Task 2: Migration 052 and SQL tests

**Files:**
- Create: `supabase/migrations/052_reso_guess.sql`
- Test: `tests/reso-guess-database.test.sql`

**Interfaces:**
- Consumes: Task 1's `seed.sql` insert (pasted into the migration).
- Produces (all `security definer`, `set search_path = ''`, execute granted to `authenticated` only):
  - `start_reso_play() returns jsonb` → `{ day, rounds: [{ round, image, author, licence }], guesses: [{ round, guess: {lng,lat}, distance_m, points, answer }], total }`
  - `submit_reso_guess(p_round integer, p_lng double precision, p_lat double precision) returns jsonb` → `{ round, distance_m, points, total, done_rounds, answer: { lng, lat, title, building_id, note, source_url } }`
  - `get_reso_leaderboard(p_limit integer default 10) returns jsonb` → same shape as `Leaderboard` in `lib/flight-scores.ts` (`top[{rank,name,score,me}]`, `me`, `players`), today's finished plays only, ties by earlier `finished_at`.
  - Tables `reso_photos`, `reso_plays(user_id, day, started_at, finished_at null, total, done_rounds)`, `reso_guesses(user_id, day, round 1..5, photo_id, guess_lng, guess_lat, distance_m, points)`; all RLS on, all revoked from `public, anon, authenticated`.
  - Internal `reso_daily_photos(p_day date) returns setof uuid` (5 active ids ordered by `md5(p_day::text || id::text)`), not granted.
- Errors: `sign in required` (42501), `not enough photos` (P0001), `no play today` / `round already guessed` / `bad round` / `guess outside the map` → return SQLSTATE 22023.

- [ ] **Step 1: Write the SQL test** (pattern of `tests/drift-database.test.sql`: `pg_temp.assert`, `pg_temp.expect_error`, two auth users, `set local role authenticated`). Cases:
  - direct `select * from public.reso_photos` → 42501
  - `submit_reso_guess(1, -73.567, 45.5)` before starting → 22023
  - `start_reso_play()` returns 5 rounds, no `lng`/`lat` key anywhere in `rounds`
  - calling `start_reso_play()` twice returns the same 5 images
  - a guess exactly on the answer (read the answer position as the table owner via `reset role` then back) → `points = 1000`, `distance_m = 0`
  - a guess 100 m north (`lat + 100/111200.0`) → `points = 513`
  - same round again → 22023; total unchanged
  - round 6 → 22023; guess at `-73.70, 45.5` → 22023
  - after 1 guess, `start_reso_play()` returns 1 entry in `guesses` with its `answer`
  - leaderboard: user 1 not listed until 5 rounds done; after 5, `players = 1` and `me.score = total`
  - with photos deactivated below 5 (as owner), a second user's `start_reso_play()` → P0001
- [ ] **Step 2: Write migration 052**: tables, function bodies per the Global Constraints formulas, seed insert from Task 1, `revoke`/`grant` lines like 016.
- [ ] **Step 3: Verify.** No local Docker: push the branch and read the "Migrations + SQL tests" CI job. Expected: pass. Locally: `npx tsc --noEmit && npm test` still pass.
- [ ] **Step 4: Commit.** `feat(reso-guess): add daily game tables and scoring functions`

### Task 3: Service and server actions

**Files:**
- Create: `lib/reso-guess.ts`
- Create: `app/play/reso/actions.ts`

**Interfaces:**
- Consumes: Task 2 RPCs.
- Produces:
  - `lib/reso-guess.ts`: types `ResoRound = { round: number; image: string; author: string; licence: string }`, `ResoAnswer = { lng: number; lat: number; title: string; building_id: string | null; note: string | null; source_url: string | null }`, `ResoReveal = { round: number; guess: { lng: number; lat: number }; distance_m: number; points: number; answer: ResoAnswer }`, `ResoPlay = { day: string; rounds: ResoRound[]; guesses: ResoReveal[]; total: number }`; functions `startResoPlay(): Promise<ResoPlay | "guest" | "soon" | "error">`, `submitResoGuess(round: number, lng: number, lat: number): Promise<(ResoReveal & { total: number; done_rounds: number }) | "rejected" | "guest" | "error">`, `getResoLeaderboard(limit?: number): Promise<Leaderboard | null>`. Same `signedInClient()` pattern as `lib/drift-scores.ts`; `"soon"` when the error message contains `not enough photos`; `"rejected"` on SQLSTATE 22023.
  - `app/play/reso/actions.ts` (`"use server"`): `startResoPlayAction()`, `submitResoGuessAction(round: unknown, lng: unknown, lat: unknown)` (round integer 1–5, finite numbers, else `"rejected"`), `resoLeaderboardAction(limit = 10)` (clamped 1–50).

- [ ] **Step 1:** Implement both files.
- [ ] **Step 2: Verify.** `npx tsc --noEmit && npm run lint` → clean.
- [ ] **Step 3: Commit.** `feat(reso-guess): add game service and server actions`

### Task 4: Board, game UI, page and /play card

**Files:**
- Modify: `components/map/ResoMap.tsx`
- Create: `components/game/reso/ResoGuess.tsx`
- Create: `app/play/reso/page.tsx`
- Modify: `app/play/page.tsx` (card after Blackjack)

**Interfaces:**
- Consumes: Task 3 actions and types; `connectionsFor`, `STATIONS` from `lib/reso*`.
- Produces: `ResoMap(props?: { onPick?: (at: [number, number]) => void; guess?: [number, number] | null; answer?: [number, number] | null })`. With `onPick`: map click anywhere calls it, place popups are off, guess drawn as a pin, answer as a second pin with a line between them. Without props: unchanged `/reso` behaviour.

- [ ] **Step 1: Extend `ResoMap`** with the optional props (markers via MapLibre `Marker`; line as a `geojson` source `reso-guess-line`, re-added on `style.load`).
- [ ] **Step 2: Build `ResoGuess`** (`"use client"`, prop `signedIn: boolean`): on mount `startResoPlayAction()`; states: loading → guest (rules + "Sign in to play" link to `/login`) / soon ("Coming soon") / error / playing / finished. Playing: photo (`<img>` with alt "Round N photo"), credit line `Photo: {author} · {licence}`, board, "Guess" button (disabled until a pin is dropped), then reveal: distance ("120 m away"), points, `answer.title`, note, building line and its `connectionsFor` list, nearest station (min distance over `STATIONS`), "Source" link to `source_url`, "Next photo" button. Resume at the first round with no reveal. A `"rejected"` submit reloads the play (handles double submit and the midnight rollover). Finished: total / 5000, list of the five reveals, leaderboard (`resoLeaderboardAction`, render like `DriftLeaderboard`), "New photos tomorrow".
- [ ] **Step 3: Page** `app/play/reso/page.tsx`: like `app/play/drift/page.tsx` (back link, h1 "RÉSO Guess", one-line intro, `signedIn` computed the same way, short "How it works" section: 5 photos a day, up to 1,000 points each, closer is better).
- [ ] **Step 4: `/play` card** linking to `/play/reso`, same classes as the existing cards.
- [ ] **Step 5: Verify.** `npx tsc --noEmit && npm run lint && npm test && npm run build` → pass. `/play/reso` returns 200 in `next start` (mock/guest mode shows the sign-in prompt).
- [ ] **Step 6: Commit.** `feat(reso-guess): add RÉSO Guess game page` (and `feat(play): add RÉSO Guess card` separately).

### Task 5: ADR and docs

**Files:**
- Create: `docs/adr/0073-reso-guess-daily-game.md`
- Modify: `docs/adr/README.md` (row 0073)

- [ ] **Step 1: ADR 0073** (template): answers in the database scored per guess (options B and C rejected, with reasons); daily set by date hash; sign-in required; Commons photos with vetting rules and credit placement; adding photos = rerun script + new migration insert.
- [ ] **Step 2: Verify** full checks pass; **Commit** `docs: record RÉSO Guess decision in ADR 0073`.

### Before merge (user)
- Run migration 052 on Supabase.
- Play one round on the Vercel preview (signed in) and check a photo, the reveal and the leaderboard.
