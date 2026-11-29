"use client";

import { useEffect } from "react";
import type { AchievementId } from "@/lib/achievement-catalog";
import { earn } from "./earn";

/** Earns an achievement when this renders in the browser (e.g. opening a page). Renders nothing. */
export function EarnOnView({ id }: { id: AchievementId }) {
  useEffect(() => { void earn(id); }, [id]);
  return null;
}
