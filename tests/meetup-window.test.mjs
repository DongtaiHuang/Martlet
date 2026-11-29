import assert from "node:assert/strict";
import test from "node:test";
import { endsAtMs, formatDuration, isDuration, meetupPhase } from "../lib/meetup-window.ts";

const at = (iso) => Date.parse(iso);

test("a meetup is upcoming, then ongoing until it ends, then ended", () => {
  const m = { starts_at: "2026-11-28T15:00:00Z", duration_minutes: 120 };
  assert.equal(meetupPhase(m, at("2026-11-28T14:59:00Z")), "upcoming");
  assert.equal(meetupPhase(m, at("2026-11-28T15:00:00Z")), "ongoing");
  assert.equal(meetupPhase(m, at("2026-11-28T16:59:00Z")), "ongoing");
  assert.equal(meetupPhase(m, at("2026-11-28T17:00:00Z")), "ended");
});

test("older meetups without a duration last an hour; ends_at wins when present", () => {
  assert.equal(endsAtMs({ starts_at: "2026-11-28T15:00:00Z" }), at("2026-11-28T16:00:00Z"));
  assert.equal(endsAtMs({ starts_at: "2026-11-28T15:00:00Z", duration_minutes: 30, ends_at: "2026-11-28T18:00:00Z" }), at("2026-11-28T18:00:00Z"));
});

test("durations are labelled and limited to the offered options", () => {
  assert.equal(formatDuration(30), "30 min");
  assert.equal(formatDuration(60), "1 h");
  assert.equal(formatDuration(90), "1 h 30");
  assert.ok(isDuration(120));
  assert.ok(!isDuration(7));
});
