import test from "node:test";
import assert from "node:assert/strict";
import { cityEventsUrl, isOngoing, montrealDay, parseCityEvents, parseTicketmaster, sortEvents, startDay } from "../lib/montreal-events.ts";

const city = (r) => ({ success: true, result: { records: [{ _id: 1, titre: "Expo", url_fiche: "https://montreal.ca/evenements/expo", date_debut: "2026-12-13", date_fin: "2026-12-13", arrondissement: "Outremont", emplacement: "En salle", cout: "Gratuit", lat: "45.5050", long: "-73.5770", ...r }] } });

test("city events: near by distance, free, single day", () => {
  const [e] = parseCityEvents(city({}));
  assert.equal(e.near, true);
  assert.equal(e.free, true);
  assert.equal(e.end, null);
});

test("city events: far coordinates aren't near, downtown borough without coordinates is", () => {
  assert.equal(parseCityEvents(city({ lat: "45.60", long: "-73.55" }))[0].near, false);
  assert.equal(parseCityEvents(city({ lat: "nan", long: "nan", arrondissement: "Ville-Marie" }))[0].near, true);
  assert.equal(parseCityEvents(city({ emplacement: "En ligne" }))[0].near, false);
});

test("city events: bad links and dates are dropped; failure is null", () => {
  assert.deepEqual(parseCityEvents(city({ url_fiche: "javascript:alert(1)" })), []);
  assert.deepEqual(parseCityEvents(city({ url_fiche: "https://evil.example/montreal.ca" })), []);
  assert.deepEqual(parseCityEvents(city({ date_debut: "soon" })), []);
  assert.equal(parseCityEvents({ success: false }), null);
  assert.equal(parseCityEvents("nope"), null);
});

test("city SQL only takes YYYY-MM-DD dates", () => {
  assert.match(decodeURIComponent(cityEventsUrl("2026-12-12", "2026-12-26").replace(/\+/g, " ")), /date_fin >= '2026-12-12'/);
  assert.throws(() => cityEventsUrl("2026-12-12'; DROP", "2026-12-26"));
});

test("ticketmaster: parses venue, genre and nearness; rejects other hosts", () => {
  const tm = (url) => ({ page: {}, _embedded: { events: [{ id: "A1", name: "Show", url, dates: { start: { dateTime: "2026-12-13T01:00:00Z" } },
    classifications: [{ segment: { name: "Music" }, genre: { name: "Undefined" } }],
    _embedded: { venues: [{ name: "Centre Bell", city: { name: "Montreal" }, location: { latitude: "45.4961", longitude: "-73.5693" } }] } }] } });
  const [e] = parseTicketmaster(tm("https://www.ticketmaster.ca/event/A1"));
  assert.equal(e.kind, "Music");
  assert.equal(e.near, true);
  assert.equal(startDay(e), "2026-12-12"); // 8 pm Montréal time
  assert.deepEqual(parseTicketmaster(tm("https://ticketmaster.ca.evil.example/x")), []);
  assert.deepEqual(parseTicketmaster({ page: {} }), []);
  const addOn = tm("https://www.ticketmaster.ca/event/A1");
  addOn._embedded.events[0].classifications[0].segment.name = "Miscellaneous";
  assert.deepEqual(parseTicketmaster(addOn), []);
  assert.equal(parseTicketmaster({ fault: {} }), null);
});

test("ongoing events sort last", () => {
  const today = montrealDay(Date.parse("2026-12-12T15:00:00Z"));
  const [a, b] = sortEvents([
    { ...parseCityEvents(city({ date_debut: "2026-11-01", date_fin: "2027-01-05" }))[0], id: "old" },
    { ...parseCityEvents(city({ date_debut: "2026-12-14" }))[0], id: "new" },
  ], today);
  assert.equal(a.id, "new");
  assert.equal(isOngoing(b, today), true);
});

test("eventsByDay: starting events by day, multi-day ones as running, within the window", async () => {
  const { eventsByDay } = await import("../lib/montreal-events.ts");
  const ev = (id, start, end = null) => ({ id, start, end, title: id });
  const days = eventsByDay([
    ev("show", "2026-12-14T01:00:00Z"), // 20:00 on Dec 13 in Montréal
    ev("expo", "2026-12-01", "2026-12-15"),
    ev("fair", "2026-12-14", "2026-12-16"),
    ev("old", "2026-12-10"), // started before today, no end: running today only
    ev("later", "2027-01-30"),
  ], "2026-12-13", "2026-12-15");
  assert.deepEqual(Object.keys(days), ["2026-12-13", "2026-12-14", "2026-12-15"]);
  assert.deepEqual(days["2026-12-13"].starting.map((e) => e.id), ["show"]);
  assert.deepEqual(days["2026-12-13"].running.map((e) => e.id).sort(), ["expo", "old"]);
  assert.deepEqual(days["2026-12-14"].starting.map((e) => e.id), ["fair"]);
  assert.deepEqual(days["2026-12-14"].running.map((e) => e.id), ["expo"]);
  assert.deepEqual(days["2026-12-15"].running.map((e) => e.id).sort(), ["expo", "fair"]);
});
