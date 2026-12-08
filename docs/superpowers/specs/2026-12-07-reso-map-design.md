# RÉSO underground map — design

Date: 2026-12-07 · Status: draft, awaiting approval

## Why
Students underuse Montreal's underground city because they can't see what connects to what. A map of the RÉSO near McGill helps them get around indoors (winter) and learn where the metro lines run and meet. It is a reference tool, not a game. A guess-from-anywhere photo game under `/play` comes later as a separate project and will reuse this map as its board.

## Goals
- A `/reso` page showing the downtown core: tunnel paths, metro lines and stations, building entrances, and labelled RÉSO landmarks.
- Tapping a building or landmark shows what it connects to (e.g. "Eaton Centre → Les Cours Mont-Royal, Place Montréal Trust, McGill station").
- A "Show RÉSO" link from the Explore map.

## Non-goals (v1)
- The whole 32 km network: only the core around McGill, Peel, Bonaventure and Place-des-Arts stations and the malls and towers between them.
- Turn-by-turn routing, opening hours, live data.
- Photo unlocks for RÉSO landmarks: unlocking needs a GPS check-in, and GPS barely works underground.
- Database changes.

## Anti-goals
- Paths that look right but are wrong. Every tunnel drawn must be checked on foot or against a trusted source before merge.
- Tracking users underground. "Show my location" rules from ADR 0008 still apply, unchanged.

## Approach (chosen: A)
- **A. Fixed data file (chosen).** One-time snapshot of OSM tunnel paths plus STM metro lines and stations, stored as GeoJSON in the repo and drawn with MapLibre. Same pattern as `components/map/mcgill-buildings.ts`. Fast, no migration; updates are file edits.
- B. Supabase tables plus admin editing. Rejected: migration, RLS and admin UI for data that changes about once a year.
- C. RÉSO landmarks in the existing landmarks table. Rejected for v1: GPS check-in fails underground.

## Design
- **Data:** `data/reso/` (or `components/map/reso-*.ts`, builder's call), with:
  - `paths`: tunnel line segments in the core, each with `from`/`to` building names.
  - `buildings`: connected buildings/malls with entrance points and a `connects` list.
  - `stations`: STM metro stations with line colours. Draw the **full metro network** (cheap from STM data) so users see where lines meet. In the core the green and orange lines run side by side; their transfer points (Lionel-Groulx, Berri-UQAM) and the REM station at McGill are outside or at the edge of the core, so the whole network is needed to answer "where do lines cross".
  - `landmarks`: a short curated list of RÉSO points of interest with name and one-line note.
- **Page:** `app/reso/page.tsx`, a client map in a new `components/map/ResoMap.tsx`. Flat 2D, surface basemap dimmed so tunnels stand out, legend for metro line colours, light/dark via existing `map-mode.ts`. Popups built with DOM APIs and `textContent` (ADR 0006).
- **Credits:** map attribution adds "© OpenStreetMap contributors (ODbL)" and the STM open-data credit.
- **Docs:** new ADR 0072 recording the fixed-file choice, data sources and licences.
- **Tests:** unit test that the data file is valid (every path endpoint names a known building or station, every `connects` entry exists, coordinates inside the core bounding box); browser smoke test that `/reso` renders.

## Left to the builder
- Exact file layout and the script (if any) used to pull the OSM/STM snapshot; keep the script out of the runtime bundle.
- Bounding box of "the core" and the landmark list, kept short.
- Verify both licences (STM GTFS terms, OSM ODbL) before committing data; stop and report if STM terms don't allow this use.
