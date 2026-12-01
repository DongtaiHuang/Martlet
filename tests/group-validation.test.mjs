import assert from "node:assert/strict";
import test from "node:test";
import { GROUP_CODE_PATTERN, normalizeGroupCode, validateGroupFields } from "../lib/group-validation.ts";

const valid = { name: "COMP 202 crew", category: "study", description: "", courseCode: "", access: "open" };
const parse = (changes) => validateGroupFields({ ...valid, ...changes });

test("trims fields and tidies course codes", () => {
  const result = parse({ name: "  Coffee crawl  ", description: " Fridays ", courseCode: "comp202" });
  assert.ok(result.ok);
  assert.deepEqual(result.data, { name: "Coffee crawl", category: "study", description: "Fridays", courseCode: "COMP 202", access: "open" });
  assert.equal(parse({ courseCode: "   " }).data.courseCode, null);
});

test("refuses bad names, categories, descriptions, course codes and access", () => {
  for (const changes of [
    { name: "ab" }, { name: "x".repeat(61) }, { name: 42 },
    { category: "parties" }, { category: undefined },
    { description: "x".repeat(501) },
    { courseCode: "202" }, { courseCode: "COMPUTING 202" },
    { access: "secret" }, { access: null },
  ]) {
    assert.equal(parse(changes).ok, false, JSON.stringify(changes));
  }
  assert.ok(parse({ name: "abc", description: "x".repeat(500), access: "invite" }).ok);
});

test("normalizes invite codes and matches the database alphabet", () => {
  assert.equal(normalizeGroupCode(" k7q-m2x "), "K7QM2X");
  assert.ok(GROUP_CODE_PATTERN.test("K7QM2X"));
  for (const code of ["K7QM2", "K7QM2XX", "O7QM2X", "I7QM2X", "07QM2X", "17QM2X"]) assert.ok(!GROUP_CODE_PATTERN.test(code), code);
});
