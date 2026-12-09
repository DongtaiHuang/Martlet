import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkPhotoRow, photoInsertSql } from "../lib/reso-photos.ts";

const ok = {
  image: "/images/reso/abc123def456.webp", lng: -73.5674, lat: 45.5005, title: "Gare Centrale concourse",
  building_id: "gare-centrale", note: null, author: "A", licence: "CC BY-SA 4.0",
  source_url: "https://commons.wikimedia.org/wiki/File:X.jpg",
};

test("a good row passes", () => assert.deepEqual(checkPhotoRow(ok), []));
test("a row outside the core fails", () => assert.equal(checkPhotoRow({ ...ok, lng: -73.6 }).length, 1));
test("an unknown building fails", () => assert.match(checkPhotoRow({ ...ok, building_id: "nope" }).join(), /nope/));
test("a guessable file name fails", () => assert.equal(checkPhotoRow({ ...ok, image: "/images/reso/gare-centrale.webp" }).length, 1));
test("a missing author fails", () => assert.equal(checkPhotoRow({ ...ok, author: " " }).length, 1));
test("SQL escapes quotes", () => assert.match(photoInsertSql([{ ...ok, title: "L'escalier" }]), /'L''escalier'/));
test("SQL writes null for missing values", () => assert.match(photoInsertSql([ok]), /'gare-centrale', null,/));

test("the shipped picks are valid", () => {
  const picks = JSON.parse(readFileSync(new URL("../scripts/reso-photos.json", import.meta.url), "utf8"));
  assert.equal(picks.length, 13);
  for (const p of picks) {
    const errors = checkPhotoRow({ ...ok, lng: p.lng, lat: p.lat, title: p.title, building_id: p.building_id });
    assert.deepEqual(errors, [], p.commons);
  }
});
