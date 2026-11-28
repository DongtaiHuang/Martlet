// Server-only places service (ADR 0054). Components call these, not Supabase directly. RLS and the
// migration 038 functions are the real rules: guests and students read visible places, favourites
// are private, suggestions go to moderators.
import { isModerator } from "@/lib/board";
import { isPlaceKind, type PlaceKind } from "@/lib/place-kinds";
import { getDataMode } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type Place = {
  id: string; name: string; kind: PlaceKind; description: string; address: string;
  latitude: number; longitude: number; favorite: boolean;
};
export type PlaceSuggestion = {
  id: string; name: string; kind: PlaceKind; description: string; address: string; latitude: number; longitude: number;
  status: "pending" | "approved" | "declined"; place_id: string | null; review_note: string; created_at: string; suggester?: string;
};
export type SuggestInput = { name: string; kind: PlaceKind; description: string; address: string; latitude: number; longitude: number };

export class PlaceError extends Error {}

export const PLACE_ID = /^[a-z0-9-]{2,60}$/;
const COLUMNS = "id, name, kind, description, address, latitude, longitude";

/** A few real spots so demo mode (no Supabase) still shows the feature. */
const PREVIEW: Omit<Place, "favorite">[] = [
  { id: "schwartzs", name: "Schwartz's Deli", kind: "food", description: "Montréal smoked meat since 1928.", address: "3895 Boulevard Saint-Laurent", latitude: 45.516328, longitude: -73.57765 },
  { id: "cafe-santropol", name: "Café Santropol", kind: "cafe", description: "Milton-Parc institution with a hidden garden.", address: "3990 Rue Saint-Urbain", latitude: 45.515575, longitude: -73.58053 },
  { id: "parc-jeanne-mance", name: "Parc Jeanne-Mance", kind: "park", description: "Fields and volleyball at the foot of Mount Royal.", address: "Avenue de l'Esplanade", latitude: 45.515027, longitude: -73.58344 },
  { id: "mccord-stewart", name: "McCord Stewart Museum", kind: "museum", description: "Montréal's social history, across from campus.", address: "690 Rue Sherbrooke Ouest", latitude: 45.504311, longitude: -73.573431 },
  { id: "cinema-du-parc", name: "Cinéma du Parc", kind: "activity", description: "Indie and repertory films next to Milton-Parc.", address: "3575 Avenue du Parc", latitude: 45.510465, longitude: -73.575004 },
];

type Row = Omit<Place, "favorite">;

async function client() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return { supabase, userId: (data?.claims?.sub as string | undefined) ?? null };
}

/** Visible places with your favourites marked (guests see none marked). */
export async function listPlaces(): Promise<Place[]> {
  if (getDataMode() !== "live") return PREVIEW.map((p) => ({ ...p, favorite: false }));
  const { supabase, userId } = await client();
  const [places, favs] = await Promise.all([
    supabase.from("places").select(COLUMNS).order("name").returns<Row[]>(),
    userId ? supabase.from("place_favorites").select("place_id") : Promise.resolve({ data: [] as { place_id: string }[], error: null }),
  ]);
  if (places.error) {
    // Before migration 038 the table doesn't exist: show nothing rather than break the page.
    console.warn("listPlaces failed", places.error.message);
    return [];
  }
  const mine = new Set((favs.data ?? []).map((f) => f.place_id));
  return places.data.filter((p) => isPlaceKind(p.kind)).map((p) => ({ ...p, favorite: mine.has(p.id) }));
}

export async function getPlace(id: string): Promise<Place | null> {
  if (!PLACE_ID.test(id)) return null;
  if (getDataMode() !== "live") { const p = PREVIEW.find((x) => x.id === id); return p ? { ...p, favorite: false } : null; }
  const { supabase, userId } = await client();
  const { data, error } = await supabase.from("places").select(COLUMNS).eq("id", id).maybeSingle<Row>();
  if (error || !data || !isPlaceKind(data.kind)) return null;
  const fav = userId ? await supabase.from("place_favorites").select("place_id").eq("place_id", id).maybeSingle() : null;
  return { ...data, favorite: Boolean(fav?.data) };
}

/** ⭐ or un-⭐ a place for the signed-in student. */
export async function setFavorite(id: string, on: boolean): Promise<void> {
  if (getDataMode() !== "live") throw new PlaceError("Favourites need a Martlet account.");
  const { supabase, userId } = await client();
  if (!userId) throw new PlaceError("Sign in to save favourites.");
  const { error } = on
    ? await supabase.from("place_favorites").upsert({ user_id: userId, place_id: id }, { onConflict: "user_id,place_id", ignoreDuplicates: true })
    : await supabase.from("place_favorites").delete().eq("user_id", userId).eq("place_id", id);
  if (error) throw new PlaceError("Couldn't save that. Try again.");
}

export async function suggestPlace(input: SuggestInput): Promise<void> {
  if (getDataMode() !== "live") throw new PlaceError("Suggestions need a Martlet account.");
  const { supabase, userId } = await client();
  if (!userId) throw new PlaceError("Sign in to suggest a place.");
  const { error } = await supabase.rpc("suggest_place", {
    p_name: input.name, p_kind: input.kind, p_description: input.description, p_address: input.address,
    p_latitude: input.latitude, p_longitude: input.longitude,
  });
  if (!error) return;
  if (error.hint === "exists") throw new PlaceError("That place is already on the map.");
  if (error.hint === "pending-limit") throw new PlaceError("You have 5 suggestions waiting for review. Try again once they're checked.");
  throw new PlaceError("Couldn't send your suggestion. Check the details and try again.");
}

/** Your own suggestions, newest first. */
export async function listMySuggestions(): Promise<PlaceSuggestion[]> {
  if (getDataMode() !== "live") return [];
  const { supabase, userId } = await client();
  if (!userId) return [];
  const { data } = await supabase.from("place_suggestions")
    .select("id, name, kind, description, address, latitude, longitude, status, place_id, review_note, created_at")
    .eq("user_id", userId).order("created_at", { ascending: false }).limit(20);
  return (data ?? []) as PlaceSuggestion[];
}

/** The review queue, oldest first (moderators only). */
export async function listPendingSuggestions(): Promise<PlaceSuggestion[]> {
  if (getDataMode() !== "live" || !(await isModerator().catch(() => false))) return [];
  const { supabase } = await client();
  const { data } = await supabase.from("place_suggestions")
    .select("id, name, kind, description, address, latitude, longitude, status, place_id, review_note, created_at, suggester:profiles!user_id(display_name)")
    .eq("status", "pending").order("created_at").limit(50);
  return (data ?? []).map((row) => {
    const { suggester, ...rest } = row as unknown as PlaceSuggestion & { suggester: { display_name: string } | { display_name: string }[] | null };
    const name = Array.isArray(suggester) ? suggester[0]?.display_name : suggester?.display_name;
    return { ...rest, suggester: name ?? "Martlet Student" };
  });
}

export async function reviewSuggestion(id: string, approve: boolean, note: string): Promise<string> {
  const { supabase } = await client();
  const { data, error } = await supabase.rpc("review_place_suggestion", { p_id: id, p_approve: approve, p_note: note });
  if (error) throw new PlaceError(error.code === "42501" ? "Only moderators can review suggestions." : "That suggestion was already reviewed.");
  return data as string;
}
