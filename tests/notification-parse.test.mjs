import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";

// Mirrors lib/notifications.ts: rows are checked one by one, so an unknown kind is skipped.
const kinds = ["meetup_new", "meetup_reminder", "trend_like", "meetup_updated", "listing_message", "creator_request", "place_suggestion"];
const row = z.object({ id: z.uuid(), kind: z.enum(kinds), title: z.string() });
const parse = (rows) => rows.map((r) => row.safeParse(r)).flatMap((r) => (r.success ? [r.data] : []));

test("a notification of an unknown kind is skipped, not fatal", () => {
  const good = { id: "59e2a7ae-a22a-42e8-a3b3-151d2bca157f", kind: "place_suggestion", title: "La Ronde is on the map" };
  const future = { id: "0f93ebfd-e1fc-4740-975e-00b2fabda00a", kind: "group_invite", title: "Join us" };
  assert.deepEqual(parse([good, future]), [good]);
});
