import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_LAYOUT, moveWidget, parseLayout, serializeLayout, toggleWidget, visibleWidgets, WIDGETS } from "../lib/dashboard.ts";

test("default layout when there is no or a bad cookie", () => {
  for (const raw of [undefined, null, "", "x".repeat(201)]) assert.deepEqual(parseLayout(raw), DEFAULT_LAYOUT);
});

test("round-trips order, hidden widgets and the carousel", () => {
  const layout = { order: ["news", "trends", "flight", "weather", "daily", "montreal"], hidden: ["flight"], hero: false };
  const raw = serializeLayout(layout);
  assert.equal(raw, "h0.news.trends.-flight.weather.daily.montreal");
  assert.match(raw, /^[a-z0-9.-]+$/);
  assert.deepEqual(parseLayout(raw), layout);
});

test("unknown and repeated ids are dropped; missing widgets are appended", () => {
  assert.deepEqual(parseLayout("h1.news.<script>.news.-ads.daily"), { order: ["news", "daily", "weather", "trends", "flight", "montreal"], hidden: [], hero: true });
  assert.deepEqual(parseLayout("flight").order, ["flight", "weather", "trends", "daily", "news", "montreal"]);
  // A cookie saved before the weather widget existed keeps its order; weather is added last, shown.
  assert.deepEqual(parseLayout("h1.news.trends.-flight.daily"), { order: ["news", "trends", "flight", "daily", "weather", "montreal"], hidden: ["flight"], hero: true });
});

test("moving and hiding", () => {
  let layout = moveWidget(DEFAULT_LAYOUT, "flight", 0);
  assert.deepEqual(layout.order, ["flight", "weather", "trends", "daily", "news", "montreal"]);
  layout = moveWidget(layout, "flight", 99);
  assert.deepEqual(layout.order, ["weather", "trends", "daily", "news", "montreal", "flight"]);
  layout = toggleWidget(layout, "news");
  assert.deepEqual(visibleWidgets(layout), ["weather", "trends", "daily", "montreal", "flight"]);
  assert.deepEqual(toggleWidget(layout, "news").hidden, []);
  assert.deepEqual(DEFAULT_LAYOUT.order, [...WIDGETS], "default not mutated");
});
