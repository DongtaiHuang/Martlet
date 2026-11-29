"use server";

import { revalidatePath } from "next/cache";
import { isPlaceKind, inPlaceBounds } from "@/lib/place-kinds";
import { PLACE_ID, PlaceError, reviewSuggestion, setFavorite, suggestPlace } from "@/lib/places";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const friendly = (error: unknown) => (error instanceof PlaceError ? error.message : "Something went wrong. Try again.");

/** ⭐ / un-⭐ a place. Returns an error message, or null. */
export async function favoriteAction(id: unknown, on: unknown): Promise<string | null> {
  if (typeof id !== "string" || !PLACE_ID.test(id) || typeof on !== "boolean") return "Couldn't save that.";
  try {
    await setFavorite(id, on);
    revalidatePath(`/places/${id}`);
    return null;
  } catch (error) {
    return friendly(error);
  }
}

export type SuggestState = { error?: string; done?: boolean };

export async function suggestAction(_prev: SuggestState, form: FormData): Promise<SuggestState> {
  const name = String(form.get("name") ?? "").trim();
  const kind = form.get("kind");
  const description = String(form.get("description") ?? "").trim();
  const address = String(form.get("address") ?? "").trim();
  const latitude = Number(form.get("latitude"));
  const longitude = Number(form.get("longitude"));
  if (name.length < 2 || name.length > 80) return { error: "Give the place a name (2 to 80 characters)." };
  if (!isPlaceKind(kind)) return { error: "Pick what kind of place it is." };
  if (description.length > 300 || address.length > 160) return { error: "The description or address is too long." };
  if (!inPlaceBounds(latitude, longitude)) return { error: "Tap the map to mark where it is (in Montréal)." };
  try {
    await suggestPlace({ name, kind, description, address, latitude, longitude });
    revalidatePath("/places");
    return { done: true };
  } catch (error) {
    return { error: friendly(error) };
  }
}

/** Moderators approve or decline a suggestion. */
export async function reviewAction(id: string, approve: boolean, note: string): Promise<string | null> {
  if (!UUID.test(id)) return "Couldn't review that.";
  try {
    await reviewSuggestion(id, approve, note.slice(0, 200));
    revalidatePath("/moderation");
    revalidatePath("/places");
    return null;
  } catch (error) {
    return friendly(error);
  }
}
