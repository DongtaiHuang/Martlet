import assert from "node:assert/strict";
import test from "node:test";
import { STATIONS, METRO_LINES } from "../lib/reso-data.ts";
import { connectionsFor, validateReso } from "../lib/reso.ts";

const at = [-73.57, 45.5];
const data = (over) => ({ stations: [], buildings: [], tunnels: [], landmarks: [], ...over });

test("shipped data is valid", () => assert.deepEqual(validateReso(), []));

test("an unknown id in connects is reported", () => {
  const errors = validateReso(data({ buildings: [{ id: "a", name: "A", at, connects: ["ghost"] }] }));
  assert.match(errors.join("\n"), /ghost/);
});

test("a building outside the core is reported", () => {
  const errors = validateReso(data({ buildings: [{ id: "far", name: "Far", at: [-73.6, 45.5], connects: [] }] }));
  assert.match(errors.join("\n"), /far/);
});

test("a tunnel leaving the core is reported", () => {
  const errors = validateReso(data({ tunnels: [[at, [-73.6, 45.5]]] }));
  assert.equal(errors.length, 1);
});

test("a landmark in an unknown building is reported", () => {
  const errors = validateReso(data({ landmarks: [{ id: "l", name: "L", note: "n", at, buildingId: "nope" }] }));
  assert.match(errors.join("\n"), /nope/);
});

test("duplicate ids are reported", () => {
  const b = { id: "a", name: "A", at, connects: [] };
  assert.match(validateReso(data({ buildings: [b, b] })).join("\n"), /duplicate.*a/i);
});

test("connections work both ways", () => {
  const d = data({ buildings: [
    { id: "a", name: "A", at, connects: ["b"] },
    { id: "b", name: "B", at, connects: [] },
  ] });
  assert.deepEqual(connectionsFor("b", d), [{ id: "a", name: "A" }]);
  assert.deepEqual(connectionsFor("a", d), [{ id: "b", name: "B" }]);
});

test("McGill station reaches the Eaton Centre", () => {
  assert.ok(connectionsFor("mcgill").some((c) => c.id === "eaton-centre"));
});

test("transfer stations carry every line they serve", () => {
  const lines = (id) => STATIONS.find((s) => s.id === id)?.lines.toSorted();
  assert.deepEqual(lines("berri-uqam"), ["green", "orange", "yellow"]);
  assert.deepEqual(lines("lionel-groulx"), ["green", "orange"]);
  assert.deepEqual(lines("jean-talon"), ["blue", "orange"]);
  assert.deepEqual(lines("snowdon"), ["blue", "orange"]);
  assert.deepEqual(lines("mcgill"), ["green"]);
});

test("all four metro lines are drawn", () => {
  assert.deepEqual(METRO_LINES.map((l) => l.line).toSorted(), ["blue", "green", "orange", "yellow"]);
});

test("guesses must fall inside the game's map area", async () => {
  const { inGuessArea } = await import("../lib/reso.ts");
  assert.equal(inGuessArea(-73.567, 45.5), true);
  assert.equal(inGuessArea(-73.70, 45.5), false);
  assert.equal(inGuessArea(-73.567, 45.6), false);
  assert.equal(inGuessArea(Number.NaN, 45.5), false);
});
