import assert from "node:assert/strict";
import test from "node:test";
import { MEETUP_GLYPH, meetupPinSprite, placePinSprite } from "../lib/pixel/pins.ts";
import { PLACE_KINDS } from "../lib/place-kinds.ts";

test("every place kind and meetup category has its own pin", () => {
  const svgs = new Set();
  for (const kind of PLACE_KINDS) {
    const s = placePinSprite(kind);
    assert.equal(s.w, 16);
    assert.ok(s.h >= 18);
    svgs.add(JSON.stringify(s.paths));
  }
  for (const category of Object.keys(MEETUP_GLYPH)) svgs.add(JSON.stringify(meetupPinSprite(category, "#4338ca").paths));
  assert.equal(svgs.size, PLACE_KINDS.length + Object.keys(MEETUP_GLYPH).length, "two pins look the same");
});

test("pins are drawn with an outline and stay deterministic", () => {
  const a = placePinSprite("park"), b = placePinSprite("park");
  assert.deepEqual(a, b);
  assert.ok(a.paths.some((p) => p.fill === "#2a1016"));
});
