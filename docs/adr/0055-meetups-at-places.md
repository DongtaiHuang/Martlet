# 0055. Meetups at places, picked on a map

- **Status:** Accepted
- **Date:** 2026-11-28
- **Builds on:** [0022](0022-custom-meeting-spots.md) (approved catalogs and custom spots), [0054](0054-places.md) (places), [0008](0008-client-side-locate-me.md) (show my location)

## Context

Hosts could pick a McGill building from a list, or describe another spot in text with no map pin. Students wanted to pick the spot on a map and to meet at the food spots, cafés, parks and museums from Places. ADR 0022 requires every mapped meetup to come from an approved catalog.

## Decision

- **Places are a third approved catalog** for mapped meetups, alongside campus locations and public venues. Migration 039 adds `meetups.place_id`. Its foreign key requires the place's id, name and coordinates to match exactly, and a check allows one catalog at a time and no place on a custom spot. The server looks up the place, so the browser never supplies its name or coordinates. `update_my_meetup` accepts the place too.
- **Pick on the map:** the meetup form's "Pick on the map" shows every approved spot as its pixel badge: McGill buildings as red mortarboards, and places by type. You tap a badge to choose it. There's still no free pin, so no private addresses (ADR 0022 stands). The location list also groups places by type, and "Host a meetup here" on a place page opens the form with that place chosen.
- **From where I am:** meetup pages (campus, place or venue), place pages, landmark pages and marketplace pickup spots all offer the opt-in "Show me and <spot>". Positions stay in the browser (ADR 0008).

## Consequences

- Run migration 039 before deploying: the app reads `meetups.place_id`.
- Renaming a place carries its meetups along (`on update cascade`). Places are hidden, not deleted, so meetups keep their key.
