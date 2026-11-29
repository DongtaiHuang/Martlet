"use client";

import { UsersRound } from "lucide-react";
import { peck, unpeck } from "@/lib/social";
import { earn } from "@/components/achievements/earn";
import { ReactionButton, type ReactionButtonProps } from "./ReactionButton";

/**
 * Join/leave a meetup. `count` is attendee_count (host included). Disable for the host.
 * `startsAt`: joining after the start (it's still on, ADR 0060) earns "Fashionably late".
 */
export function PeckButton({ startsAt, ...props }: ReactionButtonProps & { startsAt?: string }) {
  const late = () => { if (startsAt && Date.now() > Date.parse(startsAt)) void earn("fashionably-late"); };
  return <ReactionButton {...props} onDone={late} label="Peck to join" activeLabel="Going" noun={() => "going"} icon={UsersRound} on={peck} off={unpeck} />;
}
