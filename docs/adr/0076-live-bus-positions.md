# 0076. Live STM bus positions on the Explore map

- **Status:** Proposed
- **Date:** 2026-12-12

## Context

ADR 0075 added a "Getting around" row to the Explore map (metro, BIXI). Buses are the other way students get to campus, and the STM publishes live positions for every bus. The STM does not publish metro train positions, only line status (ADR 0074).

## Decision

- **Source:** the STM GTFS-Realtime VehiclePositions feed, with the same server-only `STM_API_KEY` as ADR 0074.
- **No new dependency:** `lib/stm-buses.ts` decodes only the protobuf fields the map needs (route, position, bearing, time). It rejects malformed bytes and drops positions older than 5 minutes or outside Montréal.
- **One shared request:** `/api/buses` caches the decoded list for 30 seconds, so the STM sees about two requests a minute however many students have the map open. Without a key, or if the feed fails, it returns an empty list and the map says so.
- **On the map:** a "Live buses" toggle, off by default. Each bus is a marker with an arrow for its heading and its route number from zoom 13. While on, the map refreshes every 30 seconds. A click shows the route and how old the position is.
- **Routes and filter:** pick up to 6 routes (by number or name, or from "Near campus now", the routes of buses within about 1.5 km of a fixed campus point). Only those buses show, each route in its own colour with its path. An "All route paths" switch draws every route thinly in the STM's colours (blue, purple for "10 min max" routes) from `all.json` (about 300 KB, 70 KB compressed), loaded only when switched on; tapping a path picks that route.
- **Route paths:** `scripts/import-stm-routes.mjs` turns the STM's static GTFS (open data, attribution) into `public/stm-routes/`: an index of the 203 bus routes plus one file per route with its most-used shape per direction, simplified to about 5 m (about 400 KB in total). The browser loads only the routes picked. Re-run the script when the STM changes its network.
- No student position is sent or used (ADR 0008).

## Consequences

- The feed is about 40 KB of protobuf and 30 KB of JSON for the whole network; fine for a toggle that is off by default.
- The route paths are a snapshot: a detour or a new route shows up only after the script is re-run.
- Next-stop times (GTFS-RT TripUpdates plus the static schedule) are out of scope.
