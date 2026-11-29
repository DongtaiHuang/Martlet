# 0059. Codify live catalog data in migrations

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0054](0054-places.md) (places and suggestions), [0057](0057-moderator-location-edits.md) (moderator edits)

## Context

Places grow on the live database: students suggest them and moderators approve them. Landmarks and places can also be edited from the app or the dashboard. A database rebuilt from migrations (a new project, a reset, or CI) would lose all of that.

## Decision

- **Codify live rows in migrations** when they matter. `042_codify_live_places.sql` adds the 47 places approved on the live database after 038's seed list, with their exact names and coordinates (meetups at a place must match them exactly). `suggested_by` isn't copied, since those accounts don't exist in a fresh database. Rows are added with `on conflict do nothing`, so re-running never overwrites later edits.
- **`scripts/catalog-drift.mjs`** lists live landmarks, places, campus locations and venues that no migration mentions. Run it before a rebuild, or every so often, and codify what it finds the same way.
- Checked on 2026-11-28: landmarks, campus locations, public venues and blackjack tables already matched the migrations (text and coordinates). Places were the only gap.

## Consequences

- A rebuild recreates the catalog that students see. User content (meetups, photos, posts) isn't part of this; it lives in backups, not migrations.
- Hidden places can't be seen with the public key, so the script won't list them. Moderators can see them on the moderation page.
