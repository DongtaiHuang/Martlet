import assert from "node:assert/strict";
import test from "node:test";
import { disrupted, parseMetroStatus, plainText } from "../lib/stm.ts";

const now = 1_800_000_000_000; // ms
const s = now / 1000;
const alert = (route, en, fr, { start = s - 600, end = null, stop = false } = {}) => ({
  active_periods: { start, end },
  informed_entities: [{ route_short_name: route }, ...(stop ? [{ stop_code: "10140" }] : [])],
  description_texts: [{ language: "fr", text: fr }, { language: "en", text: en }],
});

const sample = {
  alerts: [
    alert("1", "Normal métro service", "Service normal du métro"),
    alert("2", "Service interrupted between <b>Lionel-Groulx</b> and Berri-UQAM.", "Arrêt de service"),
    alert("2", "Normal métro service", "Service normal du métro", { start: s - 3600 }), // older, loses
    alert("1", "Entrance closed until 2028.", "Accès fermé", { stop: true }), // station, ignored
    alert("4", "Slowdown", "Ralentissement", { end: s - 60 }), // expired
    alert("5", null, "Service normal du métro"),
    alert("10", "Your stop moved", "Arrêt déplacé"), // bus route, ignored
  ],
};

test("one status per line from line-level alerts active now", () => {
  const st = parseMetroStatus(sample, now);
  assert.deepEqual(st, [
    { line: "green", normal: true, message: null },
    { line: "orange", normal: false, message: "Service interrupted between Lionel-Groulx and Berri-UQAM." },
    { line: "yellow", normal: null, message: null },
    { line: "blue", normal: true, message: null },
  ]);
  assert.deepEqual(disrupted(st).map((x) => x.line), ["orange"]);
});

test("falls back to French and ignores future alerts", () => {
  const st = parseMetroStatus({ alerts: [alert("4", null, "Ralentissement"), alert("1", "Stopped", "Arrêt", { start: s + 60 })] }, now);
  assert.deepEqual(st[2], { line: "yellow", normal: false, message: "Ralentissement" });
  assert.equal(st[0].normal, null);
});

test("a disruption that mentions a return to normal is still a disruption", () => {
  const st = parseMetroStatus({ alerts: [alert("1", "Service will return to normal around 5 pm.", "Le service reprendra normalement vers 17 h.")] }, now);
  assert.equal(st[0].normal, false);
  assert.equal(st[0].message, "Service will return to normal around 5 pm.");
});

test("rejects malformed responses", () => {
  for (const bad of [null, "x", {}, { alerts: "no" }]) assert.equal(parseMetroStatus(bad, now), null);
  assert.equal(parseMetroStatus({ alerts: [null, 3, { informed_entities: "x" }] }, now).every((x) => x.normal === null), true);
});

test("strips HTML from STM messages", () => {
  assert.equal(plainText('Closed. <a class="external" href="https://x">View the impacts.</a>&nbsp;'), "Closed. View the impacts.");
});

test("disruptedLines keeps only this station's lines that are disrupted", async () => {
  const { disruptedLines } = await import("../lib/stm.ts");
  const status = [
    { line: "green", normal: false, message: "Slow service" },
    { line: "orange", normal: false, message: "Stopped" },
    { line: "yellow", normal: true, message: null },
    { line: "blue", normal: null, message: null },
  ];
  assert.deepEqual(disruptedLines(["green"], status).map((s) => s.line), ["green"]);
  assert.deepEqual(disruptedLines(["orange", "green"], status).map((s) => s.line), ["green", "orange"]);
  assert.deepEqual(disruptedLines(["yellow", "blue"], status), []);
  assert.deepEqual(disruptedLines(["green"], null), []);
});

test("liveStatusMatters from 3 hours before a meetup until it ends", async () => {
  const { liveStatusMatters } = await import("../lib/stm.ts");
  const start = Date.parse("2026-12-13T18:00:00Z"), end = start + 60 * 60_000, h = 60 * 60_000;
  assert.equal(liveStatusMatters(start, end, start - 3 * h - 1), false);
  assert.equal(liveStatusMatters(start, end, start - 3 * h), true);
  assert.equal(liveStatusMatters(start, end, start + 30 * 60_000), true);
  assert.equal(liveStatusMatters(start, end, end), false);
});
