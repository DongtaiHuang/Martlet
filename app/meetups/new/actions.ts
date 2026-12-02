"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getMeetupViewer } from "@/components/forms/meetup-viewer";
import { AuthRequiredError, createMeetup, MeetupValidationError } from "@/lib/meetups";
import { parseMeetupForm, placeIdOf, type MeetupFormState } from "@/lib/meetup-form";
import { getPlace } from "@/lib/places";
import { notifyMeetupCreated } from "@/lib/notifications";
import { recordAchievement } from "@/lib/achievements";

export type CreateState = MeetupFormState;

export async function submitMeetup(_previous: CreateState, formData: FormData): Promise<CreateState> {
  // A place (ADR 0055) comes from the database, never from the browser's name or coordinates.
  const placeId = placeIdOf(String(formData.get("location") ?? ""));
  const parsed = parseMeetupForm(formData, placeId ? await getPlace(placeId).catch(() => null) : null);
  if (!parsed.ok) return parsed.state;
  let id: string;
  try {
    if (!(await getMeetupViewer())) {
      return { message: "Sign in with a student account to create a meetup." };
    }

    const meetup = await createMeetup(parsed.input);
    id = meetup.id;
    // ADR 0061: a long session, or a meetup at one of the Places. Best effort, like notifications.
    if ((parsed.input.duration_minutes ?? 0) >= 360) await recordAchievement("marathon").catch(() => null);
    if (parsed.input.place_id) await recordAchievement("regular-spot").catch(() => null);
    // Notifications are best-effort: a failure never blocks creation (ADR 0021).
    try {
      await notifyMeetupCreated(id);
    } catch (error) {
      console.error("Failed to send meetup notifications", error);
    }
  } catch (error) {
    // Say what was wrong (like the edit form does); only real outages get the generic message.
    if (error instanceof MeetupValidationError) {
      console.warn("Meetup creation rejected", error.fieldErrors);
      const { course_code, starts_at, location_name, duration_minutes, group_id, form } = error.fieldErrors;
      if (group_id) return { message: group_id, fields: { group: [group_id] } };
      if (course_code) return { message: "Check the highlighted fields.", fields: { course_code: [course_code] } };
      if (starts_at) return { message: "Check the highlighted fields.", fields: { startsAt: [starts_at] } };
      if (location_name) return { message: location_name, fields: { location: [location_name] } };
      if (duration_minutes) return { message: duration_minutes };
      return { message: form ?? error.message };
    }
    if (error instanceof AuthRequiredError) return { message: error.message };
    console.error("Meetup creation failed", error);
    return { message: "Couldn’t create the meetup. Try again in a moment." };
  }

  revalidatePath("/meetups");
  revalidatePath("/explore");
  redirect(`/meetups/${encodeURIComponent(id)}`);
}
