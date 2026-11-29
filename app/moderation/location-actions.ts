"use server";

import { revalidatePath } from "next/cache";
import {
  LOCATION_ID, LocationEditError, restoreLocation, updateLandmark, updatePlace, type LandmarkEdit, type PlaceEdit,
} from "@/lib/location-moderation";

const friendly = (error: unknown) => {
  if (error instanceof LocationEditError) return error.message;
  console.error("Location edit failed", error);
  return "Couldn't save. Try again.";
};

function refresh(type: "landmark" | "place", id: string) {
  revalidatePath(type === "landmark" ? `/landmarks/${id}` : `/places/${id}`);
  revalidatePath(type === "landmark" ? "/landmarks" : "/places");
  revalidatePath("/explore");
  revalidatePath("/moderation");
}

/** Returns an error message, or null when saved. */
export async function editLandmarkAction(id: string, edit: LandmarkEdit): Promise<string | null> {
  if (!LOCATION_ID.test(id)) return "Couldn't save.";
  try { await updateLandmark(id, edit); refresh("landmark", id); return null; } catch (error) { return friendly(error); }
}

export async function editPlaceAction(id: string, edit: PlaceEdit): Promise<string | null> {
  if (!LOCATION_ID.test(id)) return "Couldn't save.";
  try { await updatePlace(id, edit); refresh("place", id); return null; } catch (error) { return friendly(error); }
}

export async function restoreLocationAction(type: "landmark" | "place", id: string): Promise<string | null> {
  if ((type !== "landmark" && type !== "place") || !LOCATION_ID.test(id)) return "Couldn't restore.";
  try { await restoreLocation(type, id); refresh(type, id); return null; } catch (error) { return friendly(error); }
}
