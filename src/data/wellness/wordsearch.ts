/**
 * Word search generator. Pure and deterministic for a given seed. No imports.
 * Directions: 4 forward (right, down, down-right, up-right) plus 4 reversed when `backward` is on.
 */

export const CORE_WORDS = [
  "EMPATHY",
  "SUPPORT",
  "KINDNESS",
  "AWARENESS",
  "WELLNESS",
  "RESPECT",
  "HOPE",
  "BALANCE",
  "MINDFULNESS",
  "RESILIENCE",
] as const;

export const EXTRA_WORDS = ["CALM", "CARE", "REST", "TRUST", "GROWTH", "PEACE"] as const;

export const GRID_SIZE = 12;

export type Cell = readonly [number, number];

export interface PlacedWord {
  word: string;
  cells: Cell[];
}

export interface Puzzle {
  size: number;
  seed: number;
  grid: string[][];
  words: PlacedWord[];
}

/** Small seeded PRNG (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FORWARD: Cell[] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [-1, 1],
];

export interface PuzzleOptions {
  backward?: boolean;
  extraCount?: number;
  size?: number;
}

function tryBuild(seed: number, opts: Required<PuzzleOptions>): Puzzle | null {
  const rand = rng(seed);
  const size = opts.size;
  const pool = [...EXTRA_WORDS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const extras = pool.slice(0, opts.extraCount);
  const words = [...CORE_WORDS, ...extras].sort((a, b) => b.length - a.length);
  const grid: string[][] = Array.from({ length: size }, () => Array<string>(size).fill(""));
  const dirs: Cell[] = opts.backward ? [...FORWARD, ...FORWARD.map(([r, c]) => [-r, -c] as Cell)] : FORWARD;
  const placed: PlacedWord[] = [];

  for (const word of words) {
    let ok = false;
    for (let attempt = 0; attempt < 300 && !ok; attempt++) {
      const [dr, dc] = dirs[Math.floor(rand() * dirs.length)];
      const r0 = Math.floor(rand() * size);
      const c0 = Math.floor(rand() * size);
      const rEnd = r0 + dr * (word.length - 1);
      const cEnd = c0 + dc * (word.length - 1);
      if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;
      const cells: Cell[] = [];
      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const r = r0 + dr * i;
        const c = c0 + dc * i;
        if (grid[r][c] !== "" && grid[r][c] !== word[i]) {
          fits = false;
          break;
        }
        cells.push([r, c]);
      }
      if (!fits) continue;
      cells.forEach(([r, c], i) => (grid[r][c] = word[i]));
      placed.push({ word, cells });
      ok = true;
    }
    if (!ok) return null;
  }

  const letters = "ABCDEFGHIJKLMNOPRSTUVWY";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === "") grid[r][c] = letters[Math.floor(rand() * letters.length)];
    }
  }
  return { size, seed, grid, words: placed };
}

/** Generate a valid puzzle. Retries with derived seeds if a layout does not fit. */
export function generatePuzzle(seed: number, options: PuzzleOptions = {}): Puzzle {
  const opts: Required<PuzzleOptions> = { backward: false, extraCount: 3, size: GRID_SIZE, ...options };
  for (let i = 0; i < 50; i++) {
    const p = tryBuild(seed + i * 7919, opts);
    if (p) return { ...p, seed };
  }
  throw new Error("Could not generate word search");
}

/** Cells on a straight line (horizontal, vertical or exact diagonal) between two cells, or null. */
export function lineBetween(a: Cell, b: Cell): Cell[] | null {
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const sr = Math.sign(dr);
  const sc = Math.sign(dc);
  const cells: Cell[] = [];
  for (let i = 0; i <= steps; i++) cells.push([a[0] + sr * i, a[1] + sc * i]);
  return cells;
}

/** Find the unfound word that a selection spells (forward or reversed). */
export function matchSelection(puzzle: Puzzle, selection: Cell[], found: ReadonlySet<string>): PlacedWord | null {
  if (selection.length < 2) return null;
  const text = selection.map(([r, c]) => puzzle.grid[r][c]).join("");
  const rev = [...text].reverse().join("");
  return puzzle.words.find((w) => !found.has(w.word) && (w.word === text || w.word === rev)) ?? null;
}
