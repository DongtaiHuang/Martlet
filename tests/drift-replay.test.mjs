import assert from "node:assert/strict";
import test from "node:test";
import {
  advanceClock, clampOrbit, followPose, nextSeat, orbitPose, overviewPose, readReplay, replayDuration,
} from "../lib/drift-replay.ts";

const path = (samples) => Array.from({ length: samples * 4 }, () => 0);
const driver = (seat, samples = 41) => ({ seat, name: `D${seat}`, score: 100, path: path(samples) });
const horizontal = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);

test("the replay lasts as long as the longest path, and an empty one lasts nothing", () => {
  assert.equal(replayDuration([]), 0);
  assert.equal(replayDuration([driver(1, 41), driver(2, 11)]), 4);
  assert.equal(replayDuration([driver(1, 1)]), 0);
});

test("the clock advances with the speed and stops at the end", () => {
  assert.deepEqual(advanceClock(9.9, 0.2, 1, 10), { t: 10, ended: true });
  assert.deepEqual(advanceClock(5, 1, 2, 10), { t: 7, ended: false });
  assert.deepEqual(advanceClock(0, 1, 1, 0), { t: 0, ended: true });
  assert.equal(advanceClock(-3, 0, 1, 10).t, 0);
});

test("swapping racers cycles through the seats that have a car", () => {
  assert.equal(nextSeat([1, 3, 4], 4, 1), 1);
  assert.equal(nextSeat([1, 3, 4], 1, -1), 4);
  assert.equal(nextSeat([1, 3, 4], 1, 1), 3);
  assert.equal(nextSeat([], null, 1), null);
  assert.equal(nextSeat([2], 9, 1), 2);
  assert.equal(nextSeat([2, 3], null, 1), 2);
});

test("the free camera can't go under the ground or out of the map", () => {
  const high = clampOrbit({ yaw: 0, pitch: 5, dist: 1000, target: [0, 0] });
  assert.equal(high.pitch, 1.3);
  assert.equal(high.dist, 120);
  const low = clampOrbit({ yaw: 0, pitch: -1, dist: 0, target: [0, 0] });
  assert.equal(low.pitch, 0.15);
  assert.equal(low.dist, 6);
  const pose = orbitPose({ yaw: 1, pitch: 0.8, dist: 30, target: [10, -20] });
  assert.deepEqual(pose.look, [10, 1, -20]);
  assert.ok(pose.position[1] > 1);
  assert.ok(Math.abs(Math.hypot(...pose.position.map((v, i) => v - pose.look[i])) - 30) < 1e-9);
});

test("following puts the camera behind the car, looking ahead", () => {
  const pose = followPose({ x: 0, z: 0, heading: 0, score: 0 });
  assert.equal(pose.position[1], 4.4);
  assert.ok(pose.position[2] < 0, "behind a car heading +z");
  assert.ok(Math.abs(horizontal(pose.position, pose.look) - 14.5) < 1e-9);
  const east = followPose({ x: 5, z: 5, heading: Math.PI / 2, score: 0 });
  assert.ok(east.position[0] < 5, "behind a car heading +x");
});

test("the overview frames every car and copes with none", () => {
  assert.doesNotThrow(() => overviewPose([]));
  const wide = overviewPose([{ x: 0, z: 0, heading: 0, score: 0 }, { x: 100, z: 0, heading: 0, score: 0 }]);
  assert.ok(wide.position[1] >= 120);
  assert.ok(Math.abs(wide.look[0] - 50) < 1e-9);
  const one = overviewPose([{ x: 3, z: 4, heading: 0, score: 0 }]);
  assert.ok(one.position[1] >= 40);
});

test("a replay payload is checked before it's used", () => {
  const ok = { code: "ABC234", track: "campus", players: [{ seat: 1, name: "A", score: 900, path: path(41) }] };
  assert.deepEqual(readReplay(ok), ok);
  assert.equal(readReplay(null), null);
  assert.equal(readReplay("x"), null);
  assert.equal(readReplay({ ...ok, track: "moon" }), null);
  const mixed = readReplay({ ...ok, players: [...ok.players, { seat: 2, name: "B", score: 1, path: [1, 2, 3] }, { seat: 9, name: "C", score: 1, path: path(41) }, { seat: 3, name: "D", score: 1, path: [NaN, 0, 0, 0] }] });
  assert.deepEqual(mixed.players.map((p) => p.seat), [1]);
});
