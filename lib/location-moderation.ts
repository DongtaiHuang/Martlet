// Server-only: moderators update landmarks and places (ADR 0057). The migration 040 functions
// check the moderator role; these wrappers only shape the calls and errors.
import { getDataMode } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { isPlaceKind, type PlaceKind } from "@/lib/place-kinds";

export const LOCATION_ID = /^[a-z0-9-]{2,60}$/;

export type LandmarkEdit = { name: string; description: string; challenge: string; latitude: number; longitude: number; radius: number; hidden: boolean };
export type PlaceEdit = { name: string; kind: PlaceKind; description: string; address: string; latitude: number; longitude: number; hidden: boolean };
export type HiddenLocation = { type: "landmark" | "place"; id: string; name: string };

export class LocationEditError extends Error {}

function failure(error: { code?: string; message: string }): never {
  if (error.code === "42501") throw new LocationEditError("Only moderators can change locations.");
  if (error.code === "23505") throw new LocationEditError("Another landmark already has that name.");
  if (error.code === "23514") throw new LocationEditError("Check the values: name length, a Montréal position, and a radius of 25 to 2000 m.");
  if (error.code === "P0002") throw new LocationEditError("That location doesn't exist anymore.");
  throw new Error(error.message);
}

function check(e: { name: string; latitude: number; longitude: number }) {
  const name = e.name.trim();
  if (name.length < 2 || name.length > 80) throw new LocationEditError("Names are 2 to 80 characters.");
  if (!Number.isFinite(e.latitude) || !Number.isFinite(e.longitude)) throw new LocationEditError("Place the pin on the map.");
}

export async function updateLandmark(id: string, e: LandmarkEdit): Promise<void> {
  check(e);
  if (e.challenge.trim().length < 5 || e.challenge.length > 200) throw new LocationEditError("The challenge is 5 to 200 characters.");
  const { error } = await (await createClient()).rpc("moderate_landmark", {
    p_id: id, p_name: e.name, p_description: e.description, p_challenge: e.challenge,
    p_latitude: e.latitude, p_longitude: e.longitude, p_radius: Math.round(e.radius), p_hidden: e.hidden,
  });
  if (error) failure(error);
}

export async function updatePlace(id: string, e: PlaceEdit): Promise<void> {
  check(e);
  if (!isPlaceKind(e.kind)) throw new LocationEditError("Pick a kind of place.");
  const { error } = await (await createClient()).rpc("moderate_place", {
    p_id: id, p_name: e.name, p_kind: e.kind, p_description: e.description, p_address: e.address,
    p_latitude: e.latitude, p_longitude: e.longitude, p_hidden: e.hidden,
  });
  if (error) failure(error);
}

/** Hidden landmarks and places, for the moderation page. */
export async function listHiddenLocations(): Promise<HiddenLocation[]> {
  if (getDataMode() !== "live") return [];
  const { data, error } = await (await createClient()).rpc("hidden_locations");
  if (error) return [];
  return (data ?? []) as HiddenLocation[];
}

export async function restoreLocation(type: "landmark" | "place", id: string): Promise<void> {
  const { error } = await (await createClient()).rpc("restore_location", { p_type: type, p_id: id });
  if (error) failure(error);
}
