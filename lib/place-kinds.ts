// Place types (ADR 0054). Pure, so node --test and the map code can import it.

export const PLACE_KINDS = ["food", "cafe", "park", "museum", "activity"] as const;
export type PlaceKind = (typeof PLACE_KINDS)[number];

export const PLACE_KIND_INFO: Record<PlaceKind, { label: string; plural: string; color: string }> = {
  food: { label: "Food", plural: "Food spots", color: "#d9572b" },
  cafe: { label: "Café", plural: "Cafés", color: "#8a5a35" },
  park: { label: "Park", plural: "Parks", color: "#3f8a3a" },
  museum: { label: "Museum", plural: "Museums", color: "#5a62b5" },
  activity: { label: "Activity", plural: "Activities", color: "#b8417a" },
};

export const isPlaceKind = (value: unknown): value is PlaceKind => PLACE_KINDS.includes(value as PlaceKind);

/** Greater Montréal, matching the database check. */
export const PLACE_BOUNDS = { minLat: 45.40, maxLat: 45.72, minLng: -73.98, maxLng: -73.47 } as const;
export const inPlaceBounds = (lat: number, lng: number) =>
  Number.isFinite(lat) && Number.isFinite(lng) && lat >= PLACE_BOUNDS.minLat && lat <= PLACE_BOUNDS.maxLat && lng >= PLACE_BOUNDS.minLng && lng <= PLACE_BOUNDS.maxLng;
