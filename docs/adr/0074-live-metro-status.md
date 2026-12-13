# 0074. Live metro status from the STM API

- **Status:** Accepted
- **Date:** 2026-12-11

## Context

Most students reach campus by metro (McGill, Peel, Place-des-Arts). The RÉSO map (ADR 0072) shows where the lines run but not whether they are running. A stopped Green line changes how and when people get to a meetup.

## Decision

- **Source:** the STM i3 service-status API (`/pub/od/i3/v2/messages/etatservice`). It needs a free developer-portal key, read from the server-only `STM_API_KEY`. Without the key the feature renders nothing.
- **Line status only:** an alert counts when it names metro route 1, 2, 4 or 5, has no `stop_code` (those are entrance or stop notices), and is active now. The newest one per line wins. Only STM's exact "Service normal du métro" / "Normal métro service" text means normal service (a message saying service "will return to normal" is still a disruption); no alert means "No update". English text, French when English is missing.
- **One shared request:** fetched on the server with `next: { revalidate: 120 }` and a 5 s timeout. No student data or position is sent (ADR 0008).
- **Untrusted response:** `parseMetroStatus` (`lib/stm.ts`) validates every field. Messages contain HTML links; they are reduced to plain text and never rendered as HTML.
- **Where it shows:** a status strip for all four lines above the RÉSO map, and a feed card on `/meetups` only while a line is disrupted.

## Consequences

- One new server secret: add `STM_API_KEY` to the Vercel project.
- The status can be up to about two minutes old.
- Bus alerts and live vehicle positions (GTFS-RT) are out of scope; they would reuse the same key and `lib/stm.ts`.
