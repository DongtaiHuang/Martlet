// Pixel-art map pins (ADR 0054): every kind of place and every meetup category gets its own
// badge instead of a plain map pin. Places are square badges, meetups round ones; landmarks keep
// their towers. Pure and deterministic (lib/pixel/sprite.ts), so node --test can check them.
import { outlined, overlay, grid, toSprite, type Grid, type Sprite } from "./sprite.ts";
import { shade } from "./palette.ts";
import { PLACE_KIND_INFO, type PlaceKind } from "../place-kinds.ts";

const OUTLINE = "#2a1016";
const GLYPH = "#fff6ea";
const GLYPH_DARK = "#3a1d14";

// 8x8 icons: G is the light glyph colour, D its dark accent.
const GLYPHS = {
  bowl: [".G..G...", "..G..G..", ".G..G...", "........", "GGGGGGGG", "GGGGGGGG", ".GGGGGG.", "..GGGG.."],
  cup: ["..G.G...", ".G.G....", "........", "GGGGGG..", "GGGGGGGG", "GGGGGG.G", "GGGGGGGG", ".GGGG..."],
  tree: ["...GG...", "..GGGG..", ".GGGGGG.", "GGGGGGGG", ".GGGGGG.", "...DD...", "...DD...", "..DDDD.."],
  columns: ["...GG...", ".GGGGGG.", "GGGGGGGG", ".G.GG.G.", ".G.GG.G.", ".G.GG.G.", "GGGGGGGG", "GGGGGGGG"],
  star: ["...GG...", "...GG...", "GGGGGGGG", ".GGGGGG.", "..GGGG..", ".GGGGGG.", "GG....GG", "........"],
  book: ["........", "GGG..GGG", "GGGGGGGG", "GGGDDGGG", "GGGDDGGG", "GGGDDGGG", "GGGGGGGG", ".GG..GG."],
  ball: ["..GGGG..", ".GDGGDG.", "GGGDDGGG", "GGDGGDGG", "GGDGGDGG", "GGGDDGGG", ".GDGGDG.", "..GGGG.."],
  gamepad: ["........", ".GGGGGG.", "GGDGGGGG", "GDDDGGDG", "GGDGGDGG", "GGGGGGGG", "GG....GG", "........"],
  bulb: ["..GGGG..", ".GGGGGG.", ".GGGGGG.", ".GGGGGG.", "..GGGG..", "..DDDD..", "..DDDD..", "...DD..."],
  cap: ["........", "...GG...", ".GGGGGG.", "GGGGGGGG", ".GGGGGDD", "..GGGG.D", "..GGGG.D", "........"],
  bubble: ["GGGGGGGG", "GGGGGGGG", "GDGGDGGD", "GGGGGGGG", "GGGGGGGG", ".GG.....", "GG......", "........"],
} as const satisfies Record<string, readonly string[]>;

const PLACE_GLYPH: Record<PlaceKind, keyof typeof GLYPHS> = { food: "bowl", cafe: "cup", park: "tree", museum: "columns", activity: "star" };

/** Meetup categories (lib/meetup-categories.ts) and their icons. */
export const MEETUP_GLYPH = { coffee: "cup", study: "book", food: "bowl", sports: "ball", gaming: "gamepad", skills: "bulb", other: "bubble" } as const;
export type MeetupPinCategory = keyof typeof MEETUP_GLYPH;

// 14x14 badges plus a pointer, before the 1-pixel outline. B is the badge colour, H its
// highlight row and S its shade row.
const SQUARE = [
  ".BBBBBBBBBBBB.", "BHHHHHHHHHHHHB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB",
  "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BSSSSSSSSSSSSB", ".BBBBBBBBBBBB.",
  "....BBBBBB....", ".....BBBB.....", "......BB......",
];
const ROUND = [
  "....BBBBBB....", "..BHHHHHHHHB..", ".BBBBBBBBBBBB.", ".BBBBBBBBBBBB.", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB",
  "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", ".BBBBBBBBBBBB.", ".BSSSSSSSSSSB.", "..BBBBBBBBBB..", "....BBBBBB....",
  ".....BBBB.....", "......BB......",
];

function pin(shape: readonly string[], glyph: readonly string[], color: string): Sprite {
  const padded = grid(["", ...shape.map((r) => `.${r}.`), ""].map((r) => r || ".".repeat(16)));
  const g: Grid = outlined(overlay(padded, grid(glyph), 4, 4), "K");
  return toSprite(g, { K: OUTLINE, B: color, H: shade(color, 0.25), S: shade(color, -0.2), D: GLYPH_DARK, G: GLYPH });
}

/** A square badge with the place type's icon. */
export function placePinSprite(kind: PlaceKind): Sprite {
  return pin(SQUARE, GLYPHS[PLACE_GLYPH[kind]], PLACE_KIND_INFO[kind].color);
}

/** A round badge with the meetup category's icon, in the category's map colour. */
export function meetupPinSprite(category: MeetupPinCategory, color: string): Sprite {
  return pin(ROUND, GLYPHS[MEETUP_GLYPH[category]], color);
}

/** McGill red, for campus buildings in the location picker. */
const CAMPUS_RED = "#a6192e";

/** A square badge with a mortarboard: a McGill campus building (ADR 0055). */
export function campusPinSprite(): Sprite {
  return pin(SQUARE, GLYPHS.cap, CAMPUS_RED);
}
