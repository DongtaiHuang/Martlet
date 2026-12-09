// McGill Library study rooms (ADR 0070): Martlet only links to McGill's booking system; it never
// books, scrapes or sees a McGill sign-in. The ids and rules are copied from that site: re-check
// them when editing.
export const STUDY_ROOM_SITE = "https://libraryrooms.mcgill.ca";
const GROUP_ROOMS = "/spaces?lid=1581&gid=2828";

export const STUDY_ROOMS = [
  { path: GROUP_ROOMS, title: "Group study rooms", body: "For McGill students, faculty and staff. Filter by group size on the booking page." },
  { path: "/spaces?lid=1581&gid=7079", title: "Law group study rooms", body: "Large rooms for group work by Faculty of Law students." },
  { path: "/allspaces", title: "Everything bookable", body: "All library spaces on one page." },
] as const;

export const STUDY_ROOM_RULES = ["Up to 2 hours at a time", "Up to 4 hours per week", "Up to 2 weeks in advance", "Only while the building is open"];

/** McLennan and Redpath libraries are one joined building; both landmark pages offer its group rooms. */
const LIBRARY_LANDMARKS = new Set(["mclennan-library", "redpath-library"]);

/** The group study room booking page for a library landmark, or null for any other landmark. */
export function studyRoomBookingFor(landmarkId: string): string | null {
  return LIBRARY_LANDMARKS.has(landmarkId) ? `${STUDY_ROOM_SITE}${GROUP_ROOMS}` : null;
}
