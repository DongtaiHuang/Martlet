import type { MeetupCategory } from "@/lib/meetup-categories";
export type { MeetupCategory } from "@/lib/meetup-categories";

export type MeetupStatus = "open" | "cancelled";

export interface Meetup {
  id: string;
  host_id: string;
  title: string;
  description: string;
  category: MeetupCategory;
  categories: MeetupCategory[];
  location_name: string;
  latitude: number | null;
  longitude: number | null;
  starts_at: string;
  status: MeetupStatus;
  created_at: string;
  /** McGill course for study meetups, e.g. "COMP 202" (issue #25). Null or absent otherwise. */
  course_code?: string | null;
  /** The place it's at (ADR 0055), when it was set at one. */
  place_id?: string | null;
  /** How long it lasts and when it ends (ADR 0060). Students can join until it ends. */
  duration_minutes?: number;
  ends_at?: string;
}

export type CreateMeetupInput = Pick<
  Meetup,
  "title" | "description" | "categories" | "location_name" |
  "latitude" | "longitude" | "starts_at" | "course_code"
> & { public_venue_id?: string; place_id?: string; location_type?: "catalog" | "custom"; duration_minutes?: number };

export interface MeetupSummary extends Meetup {
  host_display_name: string;
  attendee_count: number;
  flap_count: number;
  has_pecked: boolean;
  has_flapped: boolean;
}
