# 0057. More landmarks, and moderators update location info

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0049](0049-more-landmarks.md) (more landmarks, hiding), [0054](0054-places.md) (places), [0055](0055-meetups-at-places.md) (meetups at places)

## Context

Students asked for more Montréal landmarks. Fixing a wrong name, description or pin meant writing a migration or using the Supabase dashboard, which moderators can't do from the app.

## Decision

- **Seven new landmarks** (migration 040, coordinates from OpenStreetMap): La Ronde, Casino de Montréal, The Ring (Place Ville Marie), the Old Port Clock Tower (the Old Port's lighthouse-like tower), La Grande Roue de Montréal, Université de Montréal (Roger-Gaudry) and Polytechnique Montréal. They're added once (`on conflict do nothing`), so re-running the migration never overwrites moderator edits.
- **Moderators edit from the page itself:** a "Moderator: edit" panel on each landmark and place page.
  - Landmarks: name, description, photo challenge, unlock radius and position.
  - Places: name, kind, description, address and position.

  You drag the pin or tap the map to move it, and can hide it. `moderate_landmark` and `moderate_place` check the moderator role, and the table checks still apply. Meetups at a place follow its new name and position through the cascading key from ADR 0055.
- **Audit:** `updated_at` and `updated_by` record the last edit.
- **Hidden** landmarks and places are listed on the moderation page with **Restore** (`hidden_locations`, `restore_location`), since RLS hides them from everyone else.

## Consequences

- Moderators can fix locations right away without a migration. Seed migrations should keep using `on conflict do nothing`, so edits aren't overwritten.
- Moving a landmark changes where its unlock challenge applies. Existing unlocks stay (ADR 0009).
