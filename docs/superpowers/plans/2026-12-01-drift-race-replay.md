# Drift race replay Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** After a live Drift race, members can watch it back with play/pause/scrub/speed and a Follow / Free / Overview camera, for as long as the room exists (3 h).

**Architecture:** The server keeps each driver's already-validated path on `drift_room_players.path` and returns all paths to room members once the race is `done`. The client replays by calling `ghostAt` per seat at a replay clock inside the existing Canvas and map; camera maths are pure functions in `lib/drift-replay.ts`.

**Tech Stack:** Next.js 16 (read `node_modules/next/dist/docs/` before touching routes/actions), React 19, @react-three/fiber, three, MapLibre, Supabase SQL, `node --test`.

**Spec:** `docs/adr/0067-drift-race-replay.md`

## Global Constraints

- Migration is `supabase/migrations/049_drift_replay.sql`, safe to re-run, wrapped in `begin; … commit;` like 037/048. Every migration has a SQL test in `tests/` passing `npm run test:db`.
- Components call `lib/` services, never Supabase directly. The user id comes from the session only.
- Signatures in `docs/CONTRACTS.md` and `types/meetup.ts` stay stable (neither changes here).
- Replays last as long as the room (3 hours); no replay table, no sharing.
- Positions are game positions (ADR 0008); never real locations.
- Conventional Commits, one logical change each, subject ≤72 chars. Branch `feat/drift-replay` (worktree `../Martlet-replay`).

## Review Focus

- A replay requested before the race is `done` returns nothing (no peeking at opponents' paths mid-race).
- A non-member, or a user in another room, gets nothing.
- A driver whose run was rejected, or who never finished, has no path: the replay still loads and omits that car.
- A rematch clears last race's paths, so a replay never mixes two races.
- A 1-sample or empty path must not crash `ghostAt` or the duration/scrub maths.
- Follow on a seat with no car (left the room, no path) skips to the next racer instead of freezing.

---

### Task 1: Migration 049 and SQL test

**Files:**
- Create: `supabase/migrations/049_drift_replay.sql`
- Create: `tests/drift-replay-database.test.sql`
- Modify: `docs/SUPABASE_SETUP.md` (new row 53 after the `048` row: `049_drift_replay.sql`, "Drift race replays: `drift_room_players.path` and `get_drift_replay` (ADR 0067)", "After `037`. Run before deploying the app with replays. Safe to re-run")
- Modify: `docs/adr/README.md` (row `0067 | [Drift race replays](0067-drift-race-replay.md) | Proposed`)

**Interfaces:**
- Produces: column `public.drift_room_players.path smallint[]`. `public.get_drift_replay() returns jsonb` is `null` unless the caller is in a room whose `drift_room_state(code, caller)->>'status' = 'done'`. Otherwise it returns `{"code": text, "track": text, "players": [{"seat": int, "name": text, "score": int|null, "path": int[]}]}`, only players with a non-null path, ordered by seat. Granted to `authenticated`, revoked from `public, anon`.

- [ ] **Step 1: Write the SQL test**, modelled on `tests/drift-races-database.test.sql` (reuse its fixtures, its `paths` table and the `set local role authenticated` + `request.jwt.claim.sub` pattern; roll back at the end). Assertions, each as a `do $$ … raise exception … $$` block:
  1. Two members race and user 1's `finish_drift_race(…, good path)` is `saved`; `get_drift_replay()` is `null` for user 1 while the status is not `done`.
  2. After both finish (user 2 submits the `teleport` path, so `rejected`, finished, no path), `get_drift_replay()` has the room `code` and exactly one entry in `players` (seat 1) whose `path` has 3600 elements. User 2's seat is absent.
  3. An outsider (user 3, not in the room) gets `null`.
  4. After `rematch_drift_room('streets')` by the host, `select count(*) from public.drift_room_players where path is not null` (as the table owner, after `reset role`) is `0`.
  Get past the 85 s result wait exactly the way the existing test does.
- [ ] **Step 2: Run** `DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres npm run test:db`. There is no local Docker, so if no database is reachable, say so and rely on CI. Expected: the new test FAILS (column and function missing).
- [ ] **Step 3: Write `049_drift_replay.sql`:**
  - `alter table public.drift_room_players add column if not exists path smallint[]`.
  - `create or replace function public.finish_drift_race(integer, smallint[])`: copy 037's body, with the accepted branch changed to `update … set score = p_score, path = p_path, finished_at = now()`.
  - Trigger function `public.drift_room_players_clear_path()` (before update, sets `new.path := null` when `new.finished_at is null`; this covers both start and rematch), installed with `drop trigger if exists` then `create trigger`.
  - `public.get_drift_replay()` as specified (security definer, `search_path = ''`, `public.board_require_user()`, `public.drift_room_state`).
  - Revoke and grant as 037 does.
- [ ] **Step 4: Run** `npm run test:db`. Expected: `pass: tests/drift-replay-database.test.sql`, and every earlier test still passes.
- [ ] **Step 5: Commit** `feat: keep checked race paths for replays (migration 049)`.

### Task 2: Replay and camera maths (pure)

**Files:**
- Create: `lib/drift-replay.ts`
- Test: `tests/drift-replay.test.mjs` (imports `../lib/drift-replay.ts`, like `tests/drift-ghost.test.mjs`)

**Interfaces:**
- Consumes: `ghostAt`, `GHOST_HZ`, `GhostState` from `lib/drift-ghost.ts`; `TrackId` from `lib/drift-tracks.ts`.
- Produces (all exported from `lib/drift-replay.ts`):
  - `type ReplayDriver = { seat: number; name: string; score: number | null; path: number[] }`
  - `type Replay = { code: string; track: TrackId; players: ReplayDriver[] }`
  - `const REPLAY_SPEEDS = [0.5, 1, 2] as const`
  - `readReplay(raw: unknown): Replay | null`: validates the RPC payload. A player is dropped if `seat` isn't an integer 1–4, or if `path` isn't an array of finite numbers with length % 4 === 0 and ≤ 4000. Returns `null` for non-objects.
  - `replayDuration(players: readonly ReplayDriver[]): number`: seconds, longest path `(n-1)/GHOST_HZ`; `0` if none.
  - `advanceClock(t: number, dt: number, speed: number, duration: number): { t: number; ended: boolean }`: clamps to `[0, duration]`; `ended` when `t >= duration`.
  - `nextSeat(seats: readonly number[], current: number | null, dir: 1 | -1): number | null`: cycles; `null` when `seats` is empty; the first seat when `current` isn't in the list.
  - `type CamPose = { position: [number, number, number]; look: [number, number, number] }`
  - `followPose(s: GhostState): CamPose`: 10.5 m behind the heading, 4.4 m up, looking 4 m ahead at y=1 (the live chase cam's feel; heading convention is `forwardOf` in `lib/drift.ts`).
  - `type Orbit = { yaw: number; pitch: number; dist: number; target: [number, number] }`
  - `clampOrbit(o: Orbit): Orbit`: pitch to `[0.15, 1.3]` rad, dist to `[6, 120]`.
  - `orbitPose(o: Orbit): CamPose`: a point on a sphere around `target` (y=1), looking at it.
  - `overviewPose(states: readonly GhostState[]): CamPose`: centred on the cars' bounding box, height `max(40, span * 1.2)`, looking nearly straight down (small z offset so the up-vector isn't degenerate); with no cars, a fixed pose at the origin.

- [ ] **Step 1: Write failing tests** (`node:test`, `assert/strict`):
  - `replayDuration([])` is `0`; a 41-sample path gives `4`.
  - `advanceClock(9.9, 0.2, 1, 10)` is `{ t: 10, ended: true }`; `advanceClock(5, 1, 2, 10).t` is `7`.
  - `nextSeat([1,3,4], 4, 1)` is `1`; `nextSeat([1,3,4], 1, -1)` is `4`; `nextSeat([], null, 1)` is `null`; `nextSeat([2], 9, 1)` is `2`.
  - `clampOrbit` with `pitch: 5, dist: 1000` gives `1.3` and `120`; with `pitch: -1, dist: 0` gives `0.15` and `6`.
  - `followPose({ x: 0, z: 0, heading: 0, score: 0 })` has `position[1] === 4.4` and is about 14.5 m horizontally from `look`.
  - `overviewPose([])` doesn't throw; for two cars 100 m apart the height is ≥ 120.
  - `readReplay`: accepts a well-formed payload, drops a player whose path length isn't a multiple of 4, returns `null` for `null` and for `"x"`.
- [ ] **Step 2: Run** `node --test tests/drift-replay.test.mjs`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `lib/drift-replay.ts` to these signatures. Pure; no React or three imports.
- [ ] **Step 4: Run** `npm test`. Expected: PASS, all suites.
- [ ] **Step 5: Commit** `feat: replay clock and camera maths for Drift`.

### Task 3: Service and server action

**Files:**
- Modify: `lib/drift-race.ts` (add `getRaceReplay`)
- Modify: `app/play/drift/actions.ts` (add `raceReplayAction`)

**Interfaces:**
- Consumes: `Replay`, `readReplay` (Task 2); RPC `get_drift_replay` (Task 1).
- Produces: `getRaceReplay(): Promise<Replay | null>` in `lib/drift-race.ts`, using the existing `client()` and passing the RPC result through `readReplay`. `raceReplayAction(): Promise<{ replay: Replay | null; error?: string }>` in the actions file, in the style of `raceReply`: `RaceError` returns its message, anything else is logged and returns a generic error.

- [ ] **Step 1: Implement both.** The validation is already tested in Task 2, so there is no new test.
- [ ] **Step 2: Run** `npx tsc --noEmit && npm test`. Expected: PASS.
- [ ] **Step 3: Commit** `feat: fetch a finished race's replay`.

### Task 4: Replay mode in the game

**Files:**
- Create: `components/game/drift/ReplayRig.tsx` (inside the Canvas: cars, camera, map sync)
- Create: `components/game/drift/ReplayControls.tsx` (HTML overlay)
- Modify: `components/game/drift/DriftGame.tsx` (result-card button, replay state, mount rig and controls, suppress the chase cam)

**Interfaces:**
- Consumes: Task 2 exports, `raceReplayAction` (Task 3), `ghostAt`, `Coupe`, `PAINTS`, `syncDriftMap`.
- Produces:
  - `ReplayRig({ replay, clockRef, playing, speed, mode, followSeat, orbitRef, paints, mapRef, onTick }: { replay: Replay; clockRef: React.RefObject<number>; playing: boolean; speed: number; mode: "follow" | "free" | "overview"; followSeat: number | null; orbitRef: React.RefObject<Orbit>; paints: Map<number, Paint>; mapRef: React.RefObject<MapLibre | null>; onTick: (t: number, ended: boolean) => void })`. Each frame it advances `clockRef` with `advanceClock`, places every car from `ghostAt(path, clock)` (a driver with no path gets no car), sets the camera from `followPose` / `orbitPose` / `overviewPose` (lerped like the live cam, `1 - Math.exp(-dt * 4.5)`), calls `syncDriftMap(mapRef.current, camera.position, lookAt)`, and calls `onTick` about 10 times a second.
  - `ReplayControls({ replay, t, playing, speed, mode, followSeat, onPlay, onSeek, onSpeed, onMode, onSeat, onClose })`: play/pause; a labelled range-input scrubber that works with the keyboard; speed buttons from `REPLAY_SPEEDS`; mode buttons (Follow / Free / Overview); one racer button per driver (paint swatch and name; choosing one sets `followSeat` and switches to Follow); Close.

- [ ] **Step 1: Wire state in `DriftGame.tsx`.** Add `replay` (`Replay | null`), `mode`, `followSeat`, `playing`, `speed` and `t` state. On the race-complete card (`room && phase === "done" && result && inRace`, and only once `room.status === "done"`) add a "Watch replay" button that calls `raceReplayAction()` and shows its error in a `role="alert"` line. Paints: build a `Map<seat, Paint>` from `rivalPaints` plus this player's `mySeat` → `paint`, defaulting to `PAINTS[0]`.
- [ ] **Step 2: Suppress the live view while replaying.** In `World`, skip the chase-camera and `syncDriftMap` block (around lines 157-164) when a `replaying` prop is true, and hide the live car, ghost and rivals. Hide the HUD and result overlays and show `ReplayControls` instead. Close returns to the result card; leaving the room or starting a new race clears `replay`.
- [ ] **Step 3: Implement `ReplayRig` and the camera input.**
  - Follow: the camera follows the selected seat; if that seat has no car, move to the next seat that has one with `nextSeat`.
  - Free: pointer drag on the canvas changes `orbitRef` yaw and pitch, wheel or pinch changes `dist`, and Shift-drag or two-finger drag pans `target`; always `clampOrbit`.
  - Overview: `overviewPose` of all current states.
  - Keyboard: `Tab` / `Shift+Tab` and `[` / `]` swap racer in Follow, `Space` plays or pauses, arrow keys nudge the scrubber. Show the shortcuts as hints in the controls.
  - With `prefers-reduced-motion`, snap the camera instead of lerping.
- [ ] **Step 4: Verify** `npx tsc --noEmit && npm run lint && npm test && npm run build`. Expected: all green.
- [ ] **Step 5: Verify in the browser** (use the `run` skill). There is no second local player, so add a dev-only hook (`process.env.NODE_ENV !== "production"`, under 30 lines) that builds a `Replay` from two generated circular paths. Check scrub, all three speeds, all three camera modes, racer swap, that the map follows the camera, a 390 px wide layout, and keyboard-only use. Remove the hook before the final commit unless it stays dev-only and tiny; say which in the PR.
- [ ] **Step 6: Commit** `feat: watch a Drift race back with a movable camera`.

### Task 5: Pull request

- [ ] **Step 1:** Run the full pre-push list: `npx tsc --noEmit && npm run lint && npm test && npm run build`.
- [ ] **Step 2:** With the user's go-ahead, push `feat/drift-replay` and open a PR into `main`. The body has Summary, Testing (what was actually run, including whether `test:db` ran locally or only in CI) and Follow-ups (saved or shareable replays need a new ADR). Note that migration 049 must be run before merge, per the merge workflow.
