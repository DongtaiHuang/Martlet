# RÉSO Guess: daily photo game — design

Date: 2026-12-07 · Status: draft, awaiting approval · Builds on ADR 0072 (RÉSO map)

## Why
The RÉSO map (#217) shows what's connected; this game gives people a reason to learn it. You see a photo from the underground city, guess where it is on the map, and after each guess you're shown the real spot and how to get there. A shared daily set and a leaderboard bring people back and get them comparing, which is the motivation to go explore for real.

## Goals
- `/play/reso`: a daily challenge of **5 photos**, the same for everyone that day (Montreal time). One play per user per day.
- Each round: photo, then drop a pin on the RÉSO map (`ResoMap` board, core only), then submit. Reveal: true spot, distance, points, place name, nearest metro station and the building it's in (with its indoor connections from `lib/reso.ts`).
- Daily leaderboard (top 10 + your own rank), like Skies and Drift.
- A card on `/play` next to Skies, Drift and Blackjack.

## Non-goals (v1)
- User-submitted photos (later; needs uploads, moderation, face blurring). Team photos can be added any time with the import script.
- Martlet Coin rewards, streaks, achievements.
- Guest play: the database does the scoring, so signing in is required. Guests see the rules and a sign-in button.
- Time limits, hints, multiple tries per round.

## Anti-goals
- Answers reachable from the browser before a guess is locked in. Positions live only in the database and are returned only by the guess function, for that round, after the guess is stored.
- Photos that leak location: every photo has EXIF (including GPS) stripped, and its file name is random.
- Photos of people's faces, or of non-public areas (ADR 0009's rule: public ground only).

## Approaches
- **A. Database holds the answers and scores each guess (chosen).** Hidden photo table; `security definer` functions start the day's play and score one guess at a time; one play per day enforced by a unique key. Follows "RLS is the real authorization".
- B. Answers shipped to the browser, total score submitted (Drift pattern). Rejected: anyone can read the answers in dev tools, so a shared daily board is meaningless.
- C. Score in a Next.js server action. Rejected: the score write would have to trust the server action, and a user could call that database function directly with any score.

## Design

### Photos
- **v1 pool: 13 freely licensed Wikimedia Commons photos** (the team has none yet), vetted by hand: indoors or underground, no recognisable faces, no people sleeping or in distress, no sign that names the place. Pool covers Gare Centrale (2), Centre Eaton, Promenades Cathédrale, Place Montréal Trust, Complexe Desjardins, and McGill-REM, Peel, Place-des-Arts, Bonaventure (2) and Square-Victoria (2) stations. At 5 a day a photo repeats about every 2–3 days; team photos are added later the same way.
- Positions are set by hand to the OSM point of the station or building (Commons geotags were up to 130 m off); `building_id` set where the spot is inside a `lib/reso-data.ts` building.
- Licences are CC0, CC BY or CC BY-SA. Each row stores `author`, `licence`, `source_url`. **Credit:** "Photo: <author> · <licence>" shows under the photo during the round; the Commons source link (its file name often names the place) shows with the reveal and on the end screen. ADR 0073 records this.
- Dev-only `scripts/import-reso-photos.mjs` (uses `sharp`, added as a devDependency): reads `scripts/reso-photos.json` (Commons file title, lng, lat, title, building_id, note), downloads each at 1280 px through the Commons API, strips all metadata, writes `public/images/reso/<random>.webp`, fills author/licence/source from the Commons metadata, and prints the SQL `insert` rows for the migration. Later team photos use the same script with a local file in place of a Commons title.
- Photo positions must lie inside `CORE_BBOX`; `building_id` must be an id in `lib/reso-data.ts` (or empty).

### Database (migration 052)
- `reso_photos(id uuid pk, image text, lng double, lat double, title text, building_id text null, note text null, author text, licence text, source_url text null, active bool default true)`. RLS on; **no** select grant to `anon`/`authenticated`.
- `reso_plays(user_id, day date, started_at, total int default 0, done_rounds int default 0, pk (user_id, day))`.
- `reso_guesses(user_id, day, round smallint 1..5, photo_id, guess_lng, guess_lat, distance_m int, points int, pk (user_id, day, round))`.
- Daily set: `reso_daily_photos(day)` = active photos ordered by `md5(day::text || id::text)`, limit 5; internal (not granted).
- `start_reso_play() returns jsonb`: requires sign-in; day = `(now() at time zone 'America/Montreal')::date`; inserts the play if missing; returns `{ day, rounds: [{ round, image, author, licence }], guesses: [...already made, with reveals] }` so a reload resumes. No positions for unguessed rounds.
- `submit_reso_guess(p_round int, p_lng double, p_lat double) returns jsonb`: requires a play for today, round 1–5 not yet guessed, guess inside a sane box around the core (else reject). Computes distance (equirectangular metres, as in the import script), points = `round(1000 * exp(-distance / 150))` (1000 for a perfect guess, about 510 at 100 m, about 50 at 450 m), stores the guess, updates the play total, returns `{ distance_m, points, total, answer: { lng, lat, title, building_id, note, source_url } }`.
- `get_reso_leaderboard(p_limit int default 10) returns jsonb`: today's finished plays (5 rounds), top N by total then earliest finish, names as `get_flight_leaderboard` does, plus the caller's own rank.
- SQL test `tests/reso-guess-database.test.sql`: no direct read of `reso_photos`; can't guess before starting; can't guess a round twice; second start the same day returns the same play; points formula; leaderboard only counts finished plays.

### App
- `lib/reso-guess.ts`: `startResoPlay()`, `submitResoGuess(round, lng, lat)`, `getResoLeaderboard()`, calling the functions above via the Supabase client (components never call Supabase directly).
- `app/play/reso/page.tsx` + `actions.ts`, following `app/play/drift`.
- `components/game/reso/ResoGuess.tsx`: photo on top, the RÉSO board below (reusing the layers from `ResoMap`; a click drops or moves the pin), a Submit button, then a reveal with a line from guess to answer, the points and the place details. After round 5: total, leaderboard, "come back tomorrow".
- `ResoMap` gets small options to be reused as the board: `onPick(lngLat)`, a guess marker and an answer marker. Plain `/reso` behaviour stays the same.

### Docs
- ADR 0073 (answers stay in the database; daily set picked by date; photo rules). Index row.

## Left to the builder
- Exact props for reusing `ResoMap` as the board versus a thin wrapper.
- The leaderboard's exact look (copy Drift's).
- The CSV column order and the script's error messages.

## Open before shipping (user)
- Glance at the 13 chosen photos (contact sheet) and veto any.
- Run migration 052 on Supabase before merging (it seeds the photos).
