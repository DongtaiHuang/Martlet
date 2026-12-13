import assert from "node:assert/strict";
import test from "node:test";
import { googleCalendarUrl, meetupIcs } from "../lib/calendar.ts";

const meetup = {
  id: "m1", title: "Study, then coffee; bring notes", description: "Line one\nLine two",
  location_name: "Redpath Library", starts_at: "2026-12-12T15:00:00.000Z", duration_minutes: 90,
};
const url = "https://martlet.example/meetups/m1";
const stamp = new Date("2026-12-11T10:00:00.000Z");

test("meetupIcs builds one escaped VEVENT with UTC start and end", () => {
  const ics = meetupIcs(meetup, url, stamp);
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /\r\nEND:VCALENDAR\r\n$/);
  assert.equal(ics.split("BEGIN:VEVENT").length, 2);
  assert.match(ics, /\r\nUID:m1@martlet\r\n/);
  assert.match(ics, /\r\nDTSTAMP:20261211T100000Z\r\n/);
  assert.match(ics, /\r\nDTSTART:20261212T150000Z\r\n/);
  assert.match(ics, /\r\nDTEND:20261212T163000Z\r\n/);
  assert.match(ics, /\r\nSUMMARY:Study\\, then coffee\\; bring notes\r\n/);
  assert.match(ics, /\r\nLOCATION:Redpath Library\r\n/);
  assert.match(ics, /DESCRIPTION:Line one\\nLine two\\n\\n/);
  assert.doesNotMatch(ics, /[^\r]\n/, "every line ends with CRLF");
});

test("meetupIcs folds lines longer than 75 octets", () => {
  const ics = meetupIcs({ ...meetup, title: "é".repeat(100) }, url, stamp);
  for (const line of ics.split("\r\n")) assert.ok(new TextEncoder().encode(line).length <= 75, line);
  assert.match(ics, /\r\n SUMMARY|\r\n é/);
});

test("meetupIcs defaults to a one-hour meetup", () => {
  assert.match(meetupIcs({ ...meetup, duration_minutes: undefined }, url, stamp), /DTEND:20261212T160000Z/);
});

test("googleCalendarUrl prefills title, times, details and location", () => {
  const u = new URL(googleCalendarUrl(meetup, url));
  assert.equal(u.origin + u.pathname, "https://calendar.google.com/calendar/render");
  assert.equal(u.searchParams.get("action"), "TEMPLATE");
  assert.equal(u.searchParams.get("text"), meetup.title);
  assert.equal(u.searchParams.get("dates"), "20261212T150000Z/20261212T163000Z");
  assert.equal(u.searchParams.get("location"), "Redpath Library");
  assert.ok(u.searchParams.get("details").endsWith(url));
});
