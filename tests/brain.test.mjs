import assert from "node:assert/strict";
import test from "node:test";
import { BRAIN_GROUPS, brainSet, brainWeek, isInternal, parseTicks, serializeTicks, STRETCH, toggleTick } from "../lib/brain.ts";

const names = (now) => brainSet(new Date(now)).games.map((g) => g.name);

test("each weekday has its own set, ending with the daily chess puzzle", () => {
  // 2026-12-13 is a Sunday; noon UTC is the same day in Montréal.
  const expected = [
    ["Timelines", "enclose.horse", "Wikitrivia", "SUTOM (FR)"],
    ["Geography", "Clues by Sam", "Worldle", "Connections"],
    ["History", "Slitherlink", "TimeGuessr", "Minute Cryptic"],
    ["Economics", "Murdle", "Tradle", "Cémantix (FR)"],
    ["Biology", "Nerdle", "Metazooa", "Strands"],
    ["Underground city", "Nonograms", "RÉSO Guess", "Minute Cryptic"],
    ["General knowledge", "Pips", "Catfishing", "Semantle"],
  ];
  expected.forEach(([theme, ...games], i) => {
    const now = new Date(`2026-12-${13 + i}T12:00:00Z`);
    const set = brainSet(now);
    assert.equal(set.theme, theme);
    assert.deepEqual(set.games.map((g) => g.name), [...games, "Lichess daily puzzle"]);
    assert.deepEqual(set.games.map((g) => g.skill), ["Logic", "Knowledge", "Words", "Chess"]);
  });
});

test("the set changes at local midnight in winter and summer", () => {
  // EST is UTC-5: Monday 23:59, then Tuesday 00:05.
  assert.ok(names("2026-01-13T04:59:00Z").includes("Worldle"));
  assert.ok(names("2026-01-13T05:05:00Z").includes("TimeGuessr"));
  // EDT is UTC-4: Monday 23:59, then Tuesday 00:05.
  assert.ok(names("2026-07-14T03:59:00Z").includes("Worldle"));
  assert.ok(names("2026-07-14T04:05:00Z").includes("TimeGuessr"));
});

test("the week starts on Monday and covers all seven days", () => {
  const week = brainWeek();
  assert.equal(week.length, 7);
  assert.deepEqual([week[0].weekday, week[6].weekday], ["Monday", "Sunday"]);
});

test("every game has a unique id and a safe link", () => {
  const all = BRAIN_GROUPS.flatMap((g) => g.games);
  assert.equal(new Set(all.map((g) => g.id)).size, all.length);
  for (const g of [...all, ...STRETCH]) {
    assert.ok(g.name);
    if (isInternal(g.url)) assert.match(g.url, /^\/[a-z]/);
    else assert.equal(new URL(g.url).protocol, "https:");
  }
  // A set never points at a game missing from the full list.
  for (const { games } of brainWeek()) for (const g of games) assert.ok(all.some((a) => a.id === g.id));
});

test("ticks last for one day only and survive bad storage", () => {
  const raw = serializeTicks(100, toggleTick([], "worldle"));
  assert.deepEqual(parseTicks(raw, 100), ["worldle"]);
  assert.deepEqual(parseTicks(raw, 101), []);
  assert.deepEqual(toggleTick(["worldle"], "worldle"), []);
  for (const bad of ["", "{", "null", "[]", '{"day":100,"done":"x"}', '{"day":100,"done":[1]}']) assert.deepEqual(parseTicks(bad, 100), []);
});
