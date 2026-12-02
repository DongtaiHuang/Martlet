// Shared parsing for the create and edit meetup forms (issue #73), so both validate the same way.
import { z } from "zod";
import { meetupCategoriesSchema } from "@/lib/meetup-categories";
import { CUSTOM_LOCATION_ERROR, isCustomLocationText } from "@/lib/meetup-location";
import { OTHER_LOCATION } from "@/lib/public-venues";
import { COURSE_CODE_PATTERN } from "@/lib/course-codes";
import { getCampusLocation } from "@/lib/locations";
import type { CreateMeetupInput } from "@/types/meetup";
import { DEFAULT_DURATION, isDuration } from "@/lib/meetup-window";

/** Form value for a place (ADR 0055): "place:<id>". Campus locations use their id; "other" is text. */
export const PLACE_PREFIX = "place:";
export const placeIdOf = (value: string) => (value.startsWith(PLACE_PREFIX) ? value.slice(PLACE_PREFIX.length) : null);
type PlaceChoice = { id: string; name: string; latitude: number; longitude: number };

export const meetupFormSchema = z.object({
  title: z.string().trim().min(3, "Enter at least 3 characters.").max(80, "Use 80 characters or fewer."),
  description: z.string().trim().max(500, "Use 500 characters or fewer."),
  categories: meetupCategoriesSchema,
  location: z.string().refine(
    (id) => id === OTHER_LOCATION || Boolean(getCampusLocation(id)) || /^[a-z0-9-]{2,60}$/.test(placeIdOf(id) ?? ""),
    "Choose a campus location or place, or select Other.",
  ),
  customLocation: z.string().trim(),
  duration: z.coerce.number().refine(isDuration, "Choose how long it lasts."),
  startsAt: z.iso.datetime({ error: "Enter a valid date and time." })
    .refine((value) => Date.parse(value) > Date.now(), "Choose a start time in the future."),
  // Optional McGill course; checked below and by the database.
  course_code: z.string().regex(COURSE_CODE_PATTERN, "Choose a course from the list.").nullable(),
  // Optional group (ADR 0064); empty means a normal meetup.
  group: z.union([z.uuid(), z.literal("")]),
  visibility: z.enum(["everyone", "members"]),
}).refine((input) => !input.course_code || input.categories.includes("study"), {
  path: ["course_code"],
  message: "Only study meetups can have a course.",
}).refine(({ location, customLocation }) => location !== OTHER_LOCATION || isCustomLocationText(customLocation), {
  path: ["customLocation"],
  message: CUSTOM_LOCATION_ERROR,
});

export type MeetupFormState = {
  message?: string;
  fields?: Partial<Record<keyof z.input<typeof meetupFormSchema>, string[]>>;
};

export type ParsedMeetupForm = { ok: true; input: CreateMeetupInput } | { ok: false; state: MeetupFormState };

/** `place`: the place the form picked, looked up on the server (null if it doesn't exist). */
export function parseMeetupForm(formData: FormData, place: PlaceChoice | null = null): ParsedMeetupForm {
  const parsed = meetupFormSchema.safeParse({
    title: formData.get("title") ?? "",
    description: formData.get("description") ?? "",
    categories: formData.getAll("categories"),
    location: formData.get("location") ?? "",
    customLocation: formData.get("customLocation") ?? "",
    duration: formData.get("duration") ?? DEFAULT_DURATION,
    startsAt: formData.get("startsAt"),
    course_code: formData.get("course_code") || null,
    group: formData.get("group") ?? "",
    visibility: formData.get("visibility") === "members" ? "members" : "everyone",
  });
  if (!parsed.success) {
    return { ok: false, state: { message: "Check the highlighted fields.", fields: z.flattenError(parsed.error).fieldErrors } };
  }

  const { title, description, categories, location, customLocation, startsAt, course_code, duration, group, visibility } = parsed.data;
  const custom = location === OTHER_LOCATION;
  const placeId = placeIdOf(location);
  if (placeId && place?.id !== placeId) {
    return { ok: false, state: { message: "That place isn't available anymore.", fields: { location: ["Choose another location."] } } };
  }
  const spot = placeId ? place : getCampusLocation(location);
  if (!custom && !spot) return { ok: false, state: { message: "Choose an approved campus location." } };
  return {
    ok: true,
    input: {
      title,
      description,
      categories,
      ...(custom ? { location_type: "custom" as const } : {}),
      ...(placeId ? { place_id: placeId } : {}),
      location_name: spot?.name ?? customLocation,
      latitude: spot?.latitude ?? null,
      longitude: spot?.longitude ?? null,
      starts_at: startsAt,
      duration_minutes: duration,
      ...(group ? { group_id: group, visibility } : {}),
      course_code,
    },
  };
}
