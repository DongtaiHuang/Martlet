# 0069. Creator cover choice

- **Status:** Proposed
- **Date:** 2026-12-02
- **Builds on:** [0042](0042-creator-directory.md) (creator directory)

## Context

A creator's directory card always showed their oldest image. The only way to change it was to delete works.

## Decision

- **`creator_works.is_cover`**, at most one per creator (partial unique index).
- **Set through `set_creator_cover(work)`**, which takes the user from the session and accepts only their own work with an image. Null clears the choice.
- **No choice, or a deleted cover, falls back to the oldest image.**
- Choosing a cover doesn't bump the profile's `updated_at`, so it can't be used to move up the directory.

## Consequences

- Migration `050` must run before the app that reads `is_cover` is deployed.
