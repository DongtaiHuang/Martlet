# 0072. RÉSO map from a static OpenStreetMap snapshot

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

Students rarely use Montreal's underground city (RÉSO) because they can't see what connects to what or where the metro lines run and meet. We want a reference map of the RÉSO near campus, not a game; a guess-the-spot game may reuse it later. Tunnel layouts change about once a year.

## Decision

- A `/reso` page (`components/map/ResoMap.tsx`) covering the downtown core (`CORE_BBOX` around McGill, Peel, Bonaventure and Place-des-Arts), linked from Explore.
- Geometry is a one-time snapshot from OpenStreetMap (© OpenStreetMap contributors, ODbL), generated into `lib/reso-osm.ts` by `scripts/import-reso.mjs`: underground walkways in the core, and the **whole** metro network with stations, so users can see where lines meet (the transfer stations are outside the core).
- Connected buildings, their indoor links and a short landmark list are curated by hand in `lib/reso-data.ts`; `lib/reso.ts` validates the data and answers "what connects to X". Tests keep ids, links and the bounding box consistent.
- No database tables, and no photo unlocks for RÉSO landmarks: unlocking needs a GPS check-in (ADR 0009), and GPS barely works underground. "Show my location" is unchanged (ADR 0008).
- The map shows the OSM credit.

## Consequences

- No migration or RLS; updating the map means rerunning the import script and editing `lib/reso-data.ts`.
- OSM's RÉSO coverage is patchy around McGill and Peel, so some walkways are missing on the map; curated links fill the "connects to" lists. Every link needs checking on foot before it's trusted.
- Wider coverage (the full 32 km) and the guessing game are follow-ups.
