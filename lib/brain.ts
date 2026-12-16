import { montrealDayNumber } from "./daily.ts";
// Daily brain set (ADR 0078): a short set of games elsewhere on the web, by weekday, plus the full
// list by skill. Links only: nothing is fetched, scored or sent. Check the links once a term.

export type BrainGame = { id: string; name: string; url: string };
export type Skill = "Logic" | "Knowledge" | "Words" | "Chess";
export type SetGame = BrainGame & { skill: Skill; hint: string };

export const BRAIN_GROUPS: { title: string; games: BrainGame[] }[] = [
  { title: "Logic & maths", games: [
    { id: "clues-by-sam", name: "Clues by Sam", url: "https://cluesbysam.com/" },
    { id: "murdle", name: "Murdle", url: "https://murdle.com/" },
    { id: "pips", name: "Pips", url: "https://www.nytimes.com/games/pips" },
    { id: "sudoku", name: "Sudoku", url: "https://www.nytimes.com/puzzles/sudoku" },
    { id: "nerdle", name: "Nerdle", url: "https://nerdlegame.com/" },
    { id: "enclose-horse", name: "enclose.horse", url: "https://enclose.horse/" },
    { id: "nonograms", name: "Nonograms", url: "https://www.puzzle-nonograms.com/" },
    { id: "slitherlink", name: "Slitherlink", url: "https://www.puzzle-loop.com/" },
    { id: "brainbashers", name: "BrainBashers", url: "https://www.brainbashers.com/" },
    { id: "krazydad", name: "Krazydad (printable)", url: "https://krazydad.com/" },
  ] },
  { title: "World knowledge", games: [
    { id: "reso-guess", name: "RÉSO Guess", url: "/play/reso" },
    { id: "worldle", name: "Worldle", url: "https://worldle.teuteuf.fr/" },
    { id: "globle", name: "Globle", url: "https://globle-game.com/" },
    { id: "travle", name: "Travle", url: "https://travle.earth/" },
    { id: "tradle", name: "Tradle", url: "https://games.oec.world/en/tradle/" },
    { id: "wheretaken", name: "WhereTaken", url: "https://wheretaken.teuteuf.fr/" },
    { id: "timeguessr", name: "TimeGuessr", url: "https://timeguessr.com/" },
    { id: "wikitrivia", name: "Wikitrivia", url: "https://wikitrivia.tomjwatson.com/" },
    { id: "catfishing", name: "Catfishing", url: "https://catfishing.net/" },
    { id: "redactle", name: "Redactle", url: "https://redactle.net/" },
    { id: "metazooa", name: "Metazooa", url: "https://metazooa.com/" },
  ] },
  { title: "Words & French", games: [
    { id: "wordle", name: "Wordle", url: "https://www.nytimes.com/games/wordle/index.html" },
    { id: "connections", name: "Connections", url: "https://www.nytimes.com/games/connections" },
    { id: "strands", name: "Strands", url: "https://www.nytimes.com/games/strands" },
    { id: "minute-cryptic", name: "Minute Cryptic", url: "https://www.minutecryptic.com/" },
    { id: "semantle", name: "Semantle", url: "https://semantle.com/" },
    { id: "contexto", name: "Contexto", url: "https://contexto.me/" },
    { id: "squaredle", name: "Squaredle", url: "https://squaredle.app/" },
    { id: "waffle", name: "Waffle", url: "https://wafflegame.net/daily" },
    { id: "cemantix", name: "Cémantix (FR)", url: "https://cemantix.certitudes.org/" },
    { id: "sutom", name: "SUTOM (FR)", url: "https://sutom.nocle.fr/" },
    { id: "le-mot", name: "Le Mot (FR)", url: "https://wordle.louan.me/" },
  ] },
  { title: "Chess & code", games: [
    { id: "lichess", name: "Lichess daily puzzle", url: "https://lichess.org/training/daily" },
    { id: "chess-com", name: "Chess.com daily puzzle", url: "https://www.chess.com/daily-chess-puzzle" },
    { id: "leetcode", name: "LeetCode", url: "https://leetcode.com/problemset/" },
    { id: "codewars", name: "Codewars", url: "https://www.codewars.com/" },
    { id: "advent-of-code", name: "Advent of Code", url: "https://adventofcode.com/" },
    { id: "project-euler", name: "Project Euler", url: "https://projecteuler.net/" },
    { id: "regex-crossword", name: "Regex Crossword", url: "https://regexcrossword.com/" },
    { id: "bandit", name: "OverTheWire: Bandit", url: "https://overthewire.org/wargames/bandit/" },
    { id: "cryptopals", name: "Cryptopals", url: "https://cryptopals.com/" },
  ] },
  { title: "Memory & speed", games: [
    { id: "anki", name: "Anki (flashcards)", url: "https://apps.ankiweb.net/" },
    { id: "dual-n-back", name: "Dual n-back", url: "https://brainscale.net/app/dual-n-back/training" },
    { id: "zetamac", name: "Zetamac (mental maths)", url: "https://arithmetic.zetamac.com/" },
    { id: "human-benchmark", name: "Human Benchmark", url: "https://humanbenchmark.com/" },
    { id: "set-with-friends", name: "Set with Friends", url: "https://setwithfriends.com/" },
    { id: "freerice", name: "Freerice", url: "https://freerice.com/" },
  ] },
];

const GAMES = new Map(BRAIN_GROUPS.flatMap((group) => group.games).map((game) => [game.id, game]));

type Pick = [id: string, hint: string];
type Day = { weekday: string; theme: string; logic: Pick; knowledge: Pick; words: Pick };

/** Sunday first, like Date.getDay(). */
const DAYS: Day[] = [
  { weekday: "Sunday", theme: "Timelines", logic: ["enclose-horse", "Fence in the biggest field you can"], knowledge: ["wikitrivia", "Put events in the right order"], words: ["sutom", "Find the French word, first letter given"] },
  { weekday: "Monday", theme: "Geography", logic: ["clues-by-sam", "Work out who is guilty, no guessing"], knowledge: ["worldle", "Name the country from its outline"], words: ["connections", "Sort 16 words into four groups"] },
  { weekday: "Tuesday", theme: "History", logic: ["slitherlink", "Draw one loop that fits the numbers"], knowledge: ["timeguessr", "Guess where and when a photo was taken"], words: ["minute-cryptic", "Solve one cryptic crossword clue"] },
  { weekday: "Wednesday", theme: "Economics", logic: ["murdle", "Solve a murder with a deduction grid"], knowledge: ["tradle", "Name the country from its exports"], words: ["cemantix", "Find the French word by meaning"] },
  { weekday: "Thursday", theme: "Biology", logic: ["nerdle", "Find the hidden equation"], knowledge: ["metazooa", "Find the animal through its family tree"], words: ["strands", "Find the themed words in the grid"] },
  { weekday: "Friday", theme: "Underground city", logic: ["nonograms", "Fill the grid to reveal a picture"], knowledge: ["reso-guess", "Place five underground photos on the map"], words: ["minute-cryptic", "Solve one cryptic crossword clue"] },
  { weekday: "Saturday", theme: "General knowledge", logic: ["pips", "Place the dominoes to meet every rule"], knowledge: ["catfishing", "Name the article from its categories"], words: ["semantle", "Find the word by meaning"] },
];

const setGame = (skill: Skill, [id, hint]: Pick): SetGame => ({ ...GAMES.get(id)!, skill, hint });

export type BrainSet = { weekday: string; theme: string; games: SetGame[] };

function toSet({ weekday, theme, logic, knowledge, words }: Day): BrainSet {
  return {
    weekday, theme,
    games: [
      setGame("Logic", logic), setGame("Knowledge", knowledge), setGame("Words", words),
      setGame("Chess", ["lichess", "Calculate the whole line before you move"]),
    ],
  };
}

/** Today's set. `day` identifies the local date, so ticks reset with the set. */
export function brainSet(now = new Date()): BrainSet & { day: number } {
  const day = montrealDayNumber(now);
  return { day, ...toSet(DAYS[(day + 4) % 7]) }; // Day 0 (1970-01-01) was a Thursday.
}

/** All seven sets, Monday first. */
export const brainWeek = (): BrainSet[] => [...DAYS.slice(1), DAYS[0]].map(toSet);

/** Optional extra: pick one. */
export const STRETCH: { name: string; url: string; hint: string }[] = [
  { name: "Codewars", url: "https://www.codewars.com/", hint: "One kata, then read the best solutions" },
  { name: "Anki", url: "https://apps.ankiweb.net/", hint: "Review your flashcards" },
  { name: "Le Mot", url: "https://wordle.louan.me/", hint: "A daily word in French" },
];

export const isInternal = (url: string) => url.startsWith("/");

/** "Done" ticks, kept in this browser as {"day":20803,"done":["worldle"]}; another day's ticks don't count. */
export const TICKS_KEY = "martlet.brain";

export function parseTicks(raw: string, day: number): string[] {
  try {
    const value = JSON.parse(raw) as { day?: unknown; done?: unknown } | null;
    if (value?.day !== day || !Array.isArray(value.done)) return [];
    return value.done.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

export const serializeTicks = (day: number, done: string[]) => JSON.stringify({ day, done });
export const toggleTick = (done: string[], id: string) => (done.includes(id) ? done.filter((d) => d !== id) : [...done, id]);
