"use client";

import { useEffect } from "react";

export const VISITED_COOKIE = "martlet.visited";

/** Remembers on this device that the feed has been opened, so the photo hero only shows on the first visit. */
export function MarkVisited() {
  useEffect(() => {
    document.cookie = `${VISITED_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
  }, []);
  return null;
}
