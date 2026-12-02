# 0067. Martlet Drift race replays

- **Status:** Proposed
- **Date:** 2026-12-01
- **Builds on:** [0053](0053-drift-live-races.md) (live races), [0050](0050-drift-ghost-races.md) (paths and ghosts)

## Context

After a live race, students want to watch it back from any angle. Every driver already uploads a checked 10 Hz path with their result (ADR 0053), but the server drops it.

## Decision

- **Keep the checked path with the result.** `finish_drift_race` stores a path that passed the ghost checks, in `drift_room_players.path`. A run that fails keeps none.
- **Replays live as long as the room.** Rooms are deleted after 3 hours, and the paths go with them. No separate replay table, no sharing, no cleanup job.
- **Members only, after the race.** `get_drift_replay()` returns each seat's name, paint, score and path to members of the room once its race is over. Names of people you've blocked, or who blocked you, are not hidden: they could already race in the same room (ADR 0051 stops the join).
- **Replay uses ghost maths.** Every car is placed with `ghostAt` at the replay clock. No physics. Controls: play/pause, scrub, 0.5×/1×/2×.
- **Camera modes.** Follow (locks on a racer; Tab or a tap swaps to the next), Free (drag to orbit, scroll to zoom, pan) and Overview (frames all cars). The campus map follows the camera in every mode; Free caps pitch and height so the map layer stays correct.
- Positions are still game positions on a game map (ADR 0008). Nothing is a real location.

## Consequences

- About 4 paths of up to 4000 smallints per room, for at most 3 hours.
- Old races have no replay; only races after this migration do.
- Saved or shareable replays would need a new ADR.
