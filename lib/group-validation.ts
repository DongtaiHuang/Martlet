// Client-safe checks for groups (ADR 0063). The database (migration 045) applies the same rules;
// these only give friendly messages before a round trip.
import { COURSE_CODE_PATTERN, normalizeCourseQuery } from "./course-codes.ts";
import { MEETUP_CATEGORIES, type MeetupCategory } from "./meetup-categories.ts";

export const GROUP_ACCESS = ["open", "invite"] as const;
export type GroupAccess = typeof GROUP_ACCESS[number];

export type GroupFields = {
  name: string;
  category: MeetupCategory;
  description: string;
  courseCode: string | null;
  access: GroupAccess;
};

/** 6 characters, without the easily confused 0/O/1/I (the same alphabet as Drift rooms). */
export const GROUP_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{6}$/;
export const GROUP_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const MAX_GROUP_MEMBERS = 200;

/** "  ab3 def " → "AB3DEF". */
export function normalizeGroupCode(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

type Result = { ok: true; data: GroupFields } | { ok: false; error: string };

/** Validates and tidies what the create/edit form sent. */
export function validateGroupFields(input: Record<string, unknown>): Result {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const rawCourse = typeof input.courseCode === "string" ? input.courseCode : "";
  const courseCode = rawCourse.trim() ? normalizeCourseQuery(rawCourse) : null;
  if (name.length < 3 || name.length > 60) return { ok: false, error: "Give the group a name (3 to 60 characters)." };
  if (!MEETUP_CATEGORIES.includes(input.category as MeetupCategory)) return { ok: false, error: "Pick what the group is about." };
  if (description.length > 500) return { ok: false, error: "Keep the description under 500 characters." };
  if (courseCode && !COURSE_CODE_PATTERN.test(courseCode)) return { ok: false, error: "Course codes look like COMP 202." };
  if (!GROUP_ACCESS.includes(input.access as GroupAccess)) return { ok: false, error: "Choose who can join." };
  return { ok: true, data: { name, category: input.category as MeetupCategory, description, courseCode, access: input.access as GroupAccess } };
}
