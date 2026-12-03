import assert from "node:assert/strict";
import test from "node:test";
import { parseFeed } from "../lib/mcgill-news.ts";

const item = (title, link) => `<item><title>${title}</title><link>${link}</link></item>`;
const story = "https://mcgillnews.mcgill.ca/story";

test("news links must be on mcgill.ca, not a lookalike host", () => {
  assert.equal(parseFeed(item("a", "https://evilmcgill.ca/story")).length, 0);
  assert.equal(parseFeed(item("a", story)).length, 1);
  assert.equal(parseFeed(item("a", "https://mcgill.ca/story")).length, 1);
});

test("entities are decoded once", () => {
  assert.equal(parseFeed(item("&#38;lt; &amp;amp; &#8217;", story))[0].title, "&lt; &amp; ’");
});

test("an out-of-range character code does not break the feed", () => {
  assert.equal(parseFeed(item("bad &#99999999; code", story))[0].title, "bad &#99999999; code");
});
