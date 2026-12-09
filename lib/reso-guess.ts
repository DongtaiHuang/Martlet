// RÉSO Guess (ADR 0073): thin wrappers over the migration 052 functions.
// The database holds the answers and scores each guess; user ids come from the session.
import { getDataMode } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { Leaderboard } from "@/lib/flight-scores";

export type { Leaderboard } from "@/lib/flight-scores";

export type ResoRound = { round: number; image: string; author: string; licence: string };
export type ResoAnswer = { lng: number; lat: number; title: string; building_id: string | null; note: string | null; source_url: string | null };
export type ResoReveal = { round: number; guess: { lng: number; lat: number }; distance_m: number; points: number; answer: ResoAnswer };
export type ResoPlay = { day: string; rounds: ResoRound[]; guesses: ResoReveal[]; total: number };
export type ResoGuessResult = ResoReveal & { total: number; done_rounds: number };

async function signedInClient() {
  if (getDataMode() === "mock") return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims?.sub ? supabase : null;
}

/** Today's play (started or resumed); "soon" until at least five photos are live. */
export async function startResoPlay(): Promise<ResoPlay | "guest" | "soon" | "error"> {
  const supabase = await signedInClient();
  if (!supabase) return "guest";
  const { data, error } = await supabase.rpc("start_reso_play");
  if (error) {
    if (error.message.includes("not enough photos")) return "soon";
    console.warn("start_reso_play failed", error.message);
    return "error";
  }
  return data as ResoPlay;
}

/** Scores one round; "rejected" when the round was already guessed, is off the map, or the day changed. */
export async function submitResoGuess(round: number, lng: number, lat: number): Promise<ResoGuessResult | "rejected" | "guest" | "error"> {
  const supabase = await signedInClient();
  if (!supabase) return "guest";
  const { data, error } = await supabase.rpc("submit_reso_guess", { p_round: round, p_lng: lng, p_lat: lat });
  if (error) {
    if (error.code === "22023") return "rejected";
    console.warn("submit_reso_guess failed", error.message);
    return "error";
  }
  return data as ResoGuessResult;
}

export async function getResoLeaderboard(limit = 10): Promise<Leaderboard | null> {
  const supabase = await signedInClient();
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("get_reso_leaderboard", { p_limit: limit });
  if (error) { console.warn("get_reso_leaderboard failed", error.message); return null; }
  return data as Leaderboard;
}
