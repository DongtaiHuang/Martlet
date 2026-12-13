import assert from "node:assert/strict";
import test from "node:test";
import { routesUnderTap } from "../lib/bus-route-picks.ts";

const index = [
  { id: "24", name: "Sherbrooke", frequent: true },
  { id: "144", name: "Avenue des Pins", frequent: false },
  { id: "80", name: "Avenue du Parc", frequent: true },
];

test("routesUnderTap lists each route once: picked first, then by number", () => {
  const features = [{ route: "144" }, { route: "80" }, { route: "24" }, { route: "144" }, { route: 24 }];
  assert.deepEqual(routesUnderTap(features, ["24"], index).map((r) => r.id), ["24", "80", "144"]);
  assert.deepEqual(routesUnderTap(features, [], index).map((r) => r.id), ["24", "80", "144"]);
  assert.deepEqual(routesUnderTap(features, ["144"], index).map((r) => r.id), ["144", "24", "80"]);
});

test("routesUnderTap adds names, the frequent flag and whether the route is picked", () => {
  const [r] = routesUnderTap([{ route: "80" }], ["80"], index);
  assert.deepEqual(r, { id: "80", name: "Avenue du Parc", frequent: true, picked: true });
  assert.deepEqual(routesUnderTap([{ route: "999" }], [], index), [{ id: "999", name: "", frequent: false, picked: false }]);
});

test("routesUnderTap ignores features without a route and caps the list", () => {
  assert.deepEqual(routesUnderTap([{}, { route: "" }, { route: null }], [], index), []);
  const many = Array.from({ length: 20 }, (_, i) => ({ route: String(100 + i) }));
  assert.equal(routesUnderTap(many, [], index).length, 6);
});
