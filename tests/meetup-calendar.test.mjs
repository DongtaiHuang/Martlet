import assert from "node:assert/strict";
import test from "node:test";
import { addDays, dayKey, feedLayout, groupByDay, monthOf, monthWeeks, shiftMonth } from "../lib/meetup-calendar.ts";

test("dayKey is the calendar day in the given time zone", () => {
  const lateEvening = Date.parse("2026-12-14T03:30:00Z"); // 22:30 on Dec 13 in Montréal
  assert.equal(dayKey(lateEvening, "America/Toronto"), "2026-12-13");
  assert.equal(dayKey(lateEvening, "UTC"), "2026-12-14");
});

test("monthWeeks gives whole Sunday-first weeks covering the month", () => {
  const weeks = monthWeeks({ year: 2026, month: 12 });
  assert.equal(weeks.length, 5);
  assert.ok(weeks.every((w) => w.length === 7));
  assert.deepEqual(weeks[0].slice(0, 3), ["2026-11-29", "2026-11-30", "2026-12-01"]);
  assert.equal(weeks.at(-1).at(-1), "2027-01-02");
  assert.equal(monthWeeks({ year: 2026, month: 2 }).length, 4); // Feb 2026 starts on a Sunday
  assert.equal(monthWeeks({ year: 2027, month: 2 }).length, 5);
});

test("shiftMonth and addDays cross year boundaries", () => {
  assert.deepEqual(shiftMonth({ year: 2026, month: 12 }, 1), { year: 2027, month: 1 });
  assert.deepEqual(shiftMonth({ year: 2026, month: 1 }, -1), { year: 2025, month: 12 });
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
  assert.equal(addDays("2026-12-10", 7), "2026-12-17");
  assert.deepEqual(monthOf("2027-01-05"), { year: 2027, month: 1 });
});

test("groupByDay buckets meetups by local start day, earliest first", () => {
  const m = (id, starts_at) => ({ id, starts_at });
  const days = groupByDay([m("b", "2026-12-14T20:00:00Z"), m("a", "2026-12-14T15:00:00Z"), m("c", "2026-12-15T03:00:00Z")], "America/Toronto");
  assert.deepEqual(Object.keys(days).sort(), ["2026-12-14"]);
  assert.deepEqual(days["2026-12-14"].map((x) => x.id), ["a", "b", "c"]);
});

test("feedLayout reads the URL value, defaulting to the list", () => {
  assert.equal(feedLayout("calendar"), "calendar");
  assert.equal(feedLayout(["calendar", "list"]), "calendar");
  assert.equal(feedLayout("grid"), "list");
  assert.equal(feedLayout(undefined), "list");
});
