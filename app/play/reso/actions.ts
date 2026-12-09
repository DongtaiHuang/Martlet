"use server";

import { getResoLeaderboard, startResoPlay, submitResoGuess, type Leaderboard, type ResoGuessResult, type ResoPlay } from "@/lib/reso-guess";

export async function startResoPlayAction(): Promise<ResoPlay | "guest" | "soon" | "error"> {
  return startResoPlay().catch(() => "error" as const);
}

export async function submitResoGuessAction(round: unknown, lng: unknown, lat: unknown): Promise<ResoGuessResult | "rejected" | "guest" | "error"> {
  if (!Number.isInteger(round) || (round as number) < 1 || (round as number) > 5) return "rejected";
  if (typeof lng !== "number" || typeof lat !== "number" || !Number.isFinite(lng) || !Number.isFinite(lat)) return "rejected";
  return submitResoGuess(round as number, lng, lat).catch(() => "error" as const);
}

export async function resoLeaderboardAction(limit = 10): Promise<Leaderboard | null> {
  return getResoLeaderboard(Math.min(Math.max(Math.trunc(limit) || 10, 1), 50)).catch(() => null);
}
