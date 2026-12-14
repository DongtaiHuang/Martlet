# 0077. Montréal events from city open data and Ticketmaster

- **Status:** Accepted
- **Date:** 2026-12-12

## Context

Martlet lists student meetups, but students also look for things to do in the city. Two free sources cover most of it: the Ville de Montréal's events dataset (libraries, maisons de la culture, parks; mostly free) and Ticketmaster (concerts, shows and games at Centre Bell, MTELUS, Place des Arts).

## Decision

- **Sources:** the city dataset through the Données Québec CKAN SQL API (no key, CC BY 4.0, credited on the page) and Ticketmaster's Discovery API with the server-only `TICKETMASTER_API_KEY`. Without the key only city events show.
- **Window and audience:** events overlapping the next 14 days (Montréal time). City events are limited to the "Pour tous" and "Adultes" audiences; children's and seniors' programmes are left out.
- **Near campus first:** an event is "near" within 3 km of a fixed campus point, or in Ville-Marie or Le Plateau-Mont-Royal when it has no coordinates. Online events are never near. No student position is used (ADR 0008).
- **One shared request per source:** fetched on the server, `revalidate: 3600`, 8 s timeout. A failed source is reported on the page; the other still shows.
- **Untrusted responses:** `lib/montreal-events.ts` validates every field; links must be `https` on montreal.ca or ticketmaster.ca/.com. Titles are plain text.
- **Where it shows:** `/montreal` ("Around Montréal", in More → Campus) with Today / This week / Next 2 weeks and Free-only filters, and a "This week in Montréal" feed widget (one-off events near campus, up to four). Every event opens on the organiser's site; Martlet does not sell or store anything.

## Consequences

- One optional server secret: add `TICKETMASTER_API_KEY` to the Vercel project.
- Ticketmaster's terms require crediting and linking back, which every card does.
- Ticketmaster returns no prices for Montréal, so "Free" only marks city events.
