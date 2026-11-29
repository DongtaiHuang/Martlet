// Browser-only pixel-art markers (ADR 0054) for MapLibre: square badges for places, round ones
// for meetups (lib/pixel/pins.ts). Use with `new Marker({ element, anchor: "bottom" })`.
// Static markup only: spriteSvg emits constant colours and numbers, names go in via attributes.
import { meetupPinSprite, type MeetupPinCategory } from "@/lib/pixel/pins";
import { campusPinSprite, placePinSprite } from "@/lib/pixel/pins";
import { spriteSvg, type Sprite } from "@/lib/pixel/sprite";
import { PLACE_KIND_INFO, type PlaceKind } from "@/lib/place-kinds";
import { buildPopup } from "./popup-content";

/** Size of one art pixel in CSS px. */
const CELL = 2;

function element(sprite: Sprite, label: string) {
  const el = document.createElement("div");
  el.className = "martlet-pixel-pin";
  el.innerHTML = spriteSvg(sprite, { width: sprite.w * CELL, height: sprite.h * CELL });
  el.style.cursor = "pointer";
  el.style.imageRendering = "pixelated";
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", label);
  return { element: el, height: sprite.h * CELL };
}

export function placeMarker(place: { name: string; kind: PlaceKind }) {
  return element(placePinSprite(place.kind), `${PLACE_KIND_INFO[place.kind].label}: ${place.name}`);
}

export function campusMarker(name: string) {
  return element(campusPinSprite(), `McGill campus: ${name}`);
}

export function meetupMarker(category: MeetupPinCategory, color: string, label: string) {
  return element(meetupPinSprite(category, color), label);
}

/** Popup for a place, linking to its page. */
export function placePopupContent(
  place: { id: string; name: string; kind: PlaceKind; description: string; address: string; favorite?: boolean },
  onOpen: (href: string) => void,
) {
  return buildPopup({
    seed: `place:${place.id}`,
    tag: `${PLACE_KIND_INFO[place.kind].label}${place.favorite ? " · ⭐ Favourite" : ""}`,
    tagTone: place.favorite ? "gold" : "neutral",
    title: place.name,
    body: place.description,
    meta: place.address ? [place.address] : [],
    cta: { label: "View place →", href: `/places/${encodeURIComponent(place.id)}` },
    onOpen,
  });
}
