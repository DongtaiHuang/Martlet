import assert from "node:assert/strict";
import test from "node:test";
import { STUDY_ROOM_SITE, studyRoomBookingFor } from "../lib/study-rooms.ts";

test("library landmarks link to group study room booking", () => {
  for (const id of ["mclennan-library", "redpath-library"]) {
    assert.equal(studyRoomBookingFor(id), `${STUDY_ROOM_SITE}/spaces?lid=1581&gid=2828`);
  }
});

test("other landmarks get no booking link", () => {
  assert.equal(studyRoomBookingFor("redpath-museum"), null);
  assert.equal(studyRoomBookingFor("roddick-gates"), null);
});
