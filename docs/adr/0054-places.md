# 0054. Places

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0008](0008-client-side-locate-me.md) (show my location), [0009](0009-landmark-photo-unlocks.md) (landmarks), [0022](0022-custom-meeting-spots.md) (meeting spots), [0044](0044-uniform-pixel-art.md) (pixel art)

## Context

Besides landmarks and meetups, students want to find where to eat, study, play and hang out around McGill. Map markers were plain coloured pins, except for the landmark towers.

## Decision

- **A curated catalog of places** in five types: food, café, park, museum and activity. The team seeds it through migrations (`038_places.sql`, coordinates from OpenStreetMap) and can hide a place. Guests and students can read visible places.
- **Students suggest more.** A suggestion has a name, type, optional description and address, and a spot tapped on a map. It must be in greater Montréal, and a student can have at most 5 pending. A suggestion is refused if it's already on the map nearby. Moderators approve it (it becomes a place) or decline it from the moderation page, and the student gets a notification. Only public places are approved, never homes or private addresses.
- **Favourites:** students can ⭐ places. Favourites are private (RLS) and add a "My favourites" filter.
- **Pixel art for every marker:** places get square badges with their type's icon (bowl, cup, tree, columns, star). Meetups get round badges with their category's icon (cup, book, bowl, ball, gamepad, lightbulb, speech bubble). Landmarks keep their towers. The pins come from `lib/pixel/pins.ts` and are used on Explore, Places and the location maps.
- **From where I am:** the Places map has the opt-in "show my location" control. Each place page has "Show me and <place>" and a Directions link that sends only the destination to the student's maps app. Positions never leave the browser (ADR 0008).
- Places are approved public spots, so a later change can offer them as mapped meetup locations under ADR 0022.

## Consequences

- One more thing for moderators to review. The pending limit and duplicate check keep the queue small.
- The seed list will go stale as places close; moderators can hide them.
