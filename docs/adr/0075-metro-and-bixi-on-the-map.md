# 0075. Metro and BIXI on the map, nearest metro on meetups and places

- **Status:** Accepted
- **Date:** 2026-12-12

## Context

Students choose a meetup partly by how easy it is to get to. The app already holds the metro network from OpenStreetMap (`lib/reso-osm.ts`, ADR 0072), and BIXI publishes live station availability as an open GBFS feed. ADR 0008 forbids sending or storing a user's position.

## Decision

- **Nearest metro** on meetup and place pages: the closest station within 2 km of the *meetup's or place's* coordinates, with its lines. The walk time is the straight-line distance × 1.3 at 80 m/min. Computed on the server from catalog data, never from the viewer's position.
- **Explore map toggles** (MapLibre only, off by default):
  - **Metro** draws the lines and stations. Its data is loaded on first use, so the map's initial bundle doesn't grow.
  - **BIXI bikes** draws stations, red when bikes are available and grey when none are.
- **`/api/bixi`** proxies BIXI's GBFS `station_information` and `station_status` feeds:
  - It caches them for 60 s (`revalidate = 60`), so browsers never call BIXI and BIXI gets at most one request a minute.
  - On failure it returns an empty list, and the map says availability isn't available right now.
- Popups are built with `textContent`, never HTML from the feeds.

## Consequences

- No migration, keys or secrets. BIXI and OSM are credited in the map attribution.
- When live line status (ADR 0074) is merged, the nearest-metro line can show a disruption next to it.
- The Google Maps view doesn't get the toggles.
- BIXI stations are mostly removed in winter. The layer then shows fewer stations or none.
