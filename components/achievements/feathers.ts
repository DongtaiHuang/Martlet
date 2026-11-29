// Easter-egg showers of pixel art (ADR 0044): feathers in Marty's colours for the secret word,
// and poutine for "poutine" (ADR 0061).
// Browser-only. Plain DOM so it works on any page without a React tree of its own.
import { MARTY } from "@/lib/pixel/palette";
import { grid, spriteSvg, toSprite } from "@/lib/pixel/sprite";

// 7 x 13 feather: Q quill, V vane, L vane light, K outline.
const FEATHER = toSprite(grid([
  "...K...",
  "..KLK..",
  ".KLVVK.",
  ".KLQVK.",
  "KLVQVVK",
  "KLVQVVK",
  "KLVQVVK",
  ".KVQVK.",
  ".KVQVK.",
  "..KQK..",
  "...Q...",
  "...Q...",
  "...K...",
]), { K: MARTY.outline, V: MARTY.body, L: MARTY.wingLight, Q: MARTY.cream });
const SRC = `data:image/svg+xml,${encodeURIComponent(spriteSvg(FEATHER))}`;

// 11 x 9 poutine: fries (F/f), cheese curds (C), gravy (G/g), the bowl (B/b), outline K.
const POUTINE = toSprite(grid([
  "..F.f..F...",
  ".KFKfKKFK..",
  "KCGgCGgCGK.",
  "KGCGgCGgCGK",
  "KBBBBBBBBBK",
  "KBbBBbBBbBK",
  ".KBBBBBBBK.",
  "..KbbbbbK..",
  "...KKKKK...",
]), { K: "#2a1016", F: "#f5c84c", f: "#e0a83a", C: "#fff6ea", G: "#7a3b1f", g: "#9c5228", B: "#d9572b", b: "#b8441f" });
const POUTINE_SRC = `data:image/svg+xml,${encodeURIComponent(spriteSvg(POUTINE))}`;

export function featherShower(count = 28) {
  pixelShower(SRC, count, 7);
}

export function poutineShower(count = 22) {
  pixelShower(POUTINE_SRC, count, 11);
}

/** Drops `count` copies of a pixel image from the top of the screen. `width` is its width in art pixels. */
function pixelShower(src: string, count: number, width: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.className = "martlet-feathers";
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    const size = width * (3 + Math.round(Math.random() * 3)); // whole-pixel scales: 3x to 6x
    img.style.cssText = `left:${Math.random() * 100}%;width:${size}px;animation-duration:${2.4 + Math.random() * 1.8}s;animation-delay:${Math.random() * 0.8}s;--sway:${Math.random() < 0.5 ? -1 : 1}`;
    layer.append(img);
  }
  document.body.append(layer);
  window.setTimeout(() => layer.remove(), 5500);
}
