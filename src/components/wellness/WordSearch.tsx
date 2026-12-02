"use client";

import { useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { generatePuzzle, lineBetween, matchSelection, type Cell } from "@/data/wellness/wordsearch";
import { btnPrimary, btnSecondary, cardBox } from "./shared";

/** Fixed first seed keeps server and client markup identical; "New puzzle" picks a random seed. */
const FIRST_SEED = 20261203;
const key = (c: Cell) => `${c[0]},${c[1]}`;

export default function WordSearch() {
  const [seed, setSeed] = useState(FIRST_SEED);
  const [backward, setBackward] = useState(false);
  const puzzle = useMemo(() => generatePuzzle(seed, { backward }), [seed, backward]);

  const [found, setFound] = useState<Record<string, Cell[]>>({});
  const [selection, setSelection] = useState<Cell[]>([]);
  const [cursor, setCursor] = useState<Cell>([0, 0]);
  const [kbStart, setKbStart] = useState<Cell | null>(null);
  const [message, setMessage] = useState("Drag across letters to select a word, or use the arrow keys and Enter.");
  const dragStart = useRef<Cell | null>(null);
  const selRef = useRef<Cell[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);

  const size = puzzle.size;
  const foundSet = useMemo(() => new Set(Object.values(found).flatMap((cs) => cs.map(key))), [found]);
  const selSet = useMemo(() => new Set(selection.map(key)), [selection]);
  const foundNames = new Set(Object.keys(found));
  const total = puzzle.words.length;
  const count = foundNames.size;
  const complete = count === total;
  const sortedWords = useMemo(() => [...puzzle.words].map((w) => w.word).sort(), [puzzle]);

  function fresh(nextSeed: number, nextBackward: boolean) {
    setSeed(nextSeed);
    setBackward(nextBackward);
    setFound({});
    updateSelection([]);
    setKbStart(null);
    setCursor([0, 0]);
    setMessage("New puzzle ready.");
  }

  function evaluate(sel: Cell[]) {
    const match = matchSelection(puzzle, sel, foundNames);
    if (match) {
      setFound((f) => ({ ...f, [match.word]: sel }));
      setMessage(`Found ${match.word}.`);
    } else if (sel.length > 1) {
      setMessage("Not one of the words. Try another.");
    }
    updateSelection([]);
  }

  function updateSelection(next: Cell[]) {
    selRef.current = next;
    setSelection(next);
  }

  function cellAt(clientX: number, clientY: number): Cell | null {
    const el = gridRef.current;
    if (!el) return null;
    const hit = document.elementFromPoint(clientX, clientY);
    const cellEl = hit instanceof HTMLElement ? hit.closest<HTMLElement>("[data-r]") : null;
    if (cellEl && el.contains(cellEl)) return [Number(cellEl.dataset.r), Number(cellEl.dataset.c)];
    const rect = el.getBoundingClientRect();
    const c = Math.floor(((clientX - rect.left) / rect.width) * size);
    const r = Math.floor(((clientY - rect.top) / rect.height) * size);
    if (r < 0 || c < 0 || r >= size || c >= size) return null;
    return [r, c];
  }

  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStart.current = cell;
    setKbStart(null);
    setCursor(cell);
    updateSelection([cell]);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragStart.current) return;
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell) return;
    const line = lineBetween(dragStart.current, cell);
    if (line) updateSelection(line);
  }
  function onPointerUp() {
    if (!dragStart.current) return;
    dragStart.current = null;
    evaluate(selRef.current);
  }
  function onPointerCancel() {
    dragStart.current = null;
    updateSelection([]);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const moves: Record<string, Cell> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const mv = moves[e.key];
    if (mv) {
      e.preventDefault();
      const next: Cell = [Math.min(size - 1, Math.max(0, cursor[0] + mv[0])), Math.min(size - 1, Math.max(0, cursor[1] + mv[1]))];
      setCursor(next);
      if (kbStart) updateSelection(lineBetween(kbStart, next) ?? [kbStart]);
      return;
    }
    if (e.key === "Escape") {
      setKbStart(null);
      updateSelection([]);
      setMessage("Selection cleared.");
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!kbStart) {
        setKbStart(cursor);
        updateSelection([cursor]);
        setMessage(`Start set at row ${cursor[0] + 1}, column ${cursor[1] + 1}. Move to the last letter and press Enter.`);
      } else {
        const line = lineBetween(kbStart, cursor);
        setKbStart(null);
        if (line) evaluate(line);
        else {
          updateSelection([]);
          setMessage("Those letters are not in a straight line. Start again.");
        }
      }
    }
  }

  const sel = selection.map(([r, c]) => puzzle.grid[r][c]).join("");

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <div
            ref={gridRef}
            role="grid"
            aria-label="Word search letter grid"
            aria-describedby="ws-help"
            aria-activedescendant={`ws-${cursor[0]}-${cursor[1]}`}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            style={{ touchAction: "none", gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
            className="mx-auto grid aspect-square w-full max-w-[34rem] select-none gap-0.5 rounded-card border border-line bg-surface p-2 max-sm:mx-[-1rem] max-sm:w-[calc(100%+2rem)] max-sm:max-w-none max-sm:gap-px max-sm:rounded-none max-sm:border-x-0 max-sm:p-0.5 sm:gap-1 sm:p-3"
          >
            {puzzle.grid.map((row, r) =>
              row.map((letter, c) => {
                const k = `${r},${c}`;
                const isFound = foundSet.has(k);
                const isSel = selSet.has(k);
                const isCursor = cursor[0] === r && cursor[1] === c;
                return (
                  <div
                    key={k}
                    id={`ws-${r}-${c}`}
                    data-r={r}
                    data-c={c}
                    role="gridcell"
                    aria-selected={isSel}
                    className={`flex aspect-square items-center justify-center rounded-md text-[clamp(0.8rem,3.8vw,1.3rem)] font-semibold sm:rounded-lg ${
                      isSel ? "bg-apricot-400 text-ink" : isFound ? "bg-teal-700 text-surface" : "text-ink"
                    } ${isCursor ? "outline outline-2 outline-offset-[-2px] outline-teal-700 focus-within:outline-4" : ""}`}
                  >
                    {letter}
                  </div>
                );
              }),
            )}
          </div>
          <p id="ws-help" className="mt-3 text-center text-sm text-ink-muted">
            Mouse or touch: drag from the first to the last letter. Keyboard: arrow keys to move, Enter or Space to mark the first
            letter, then again on the last. Escape cancels.
          </p>
          <p role="status" aria-live="polite" className="mt-2 min-h-6 text-center font-medium text-teal-700">
            {selection.length > 0 && sel ? `Selecting: ${sel}` : message}
          </p>
        </div>

        <aside className={cardBox} aria-labelledby="ws-words">
          <h2 id="ws-words" className="font-heading text-xl font-semibold">
            Words to find
          </h2>
          <p className="mt-1 text-sm text-ink-muted" aria-live="polite">
            {count} of {total} found
          </p>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-mist-100"
            role="progressbar"
            aria-label="Puzzle progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={count}
          >
            <div className="h-full bg-teal-700 transition-[width]" style={{ width: `${(count / total) * 100}%` }} />
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1 lg:grid-cols-1">
            {sortedWords.map((w) => {
              const isFound = foundNames.has(w);
              return (
                <li key={w} className={`flex items-center gap-2 ${isFound ? "text-ink-muted line-through" : ""}`}>
                  {isFound ? <Check className="h-4 w-4 text-teal-700" aria-hidden="true" /> : <span className="h-4 w-4" aria-hidden="true" />}
                  <span>{w}</span>
                  {isFound && <span className="sr-only">(found)</span>}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>

      {complete && (
        <div role="status" className="rounded-card border border-teal-700 bg-mist-100 px-5 py-4">
          <p className="font-heading text-xl font-semibold text-teal-700">All {total} words found.</p>
          <p className="mt-1">Nicely done. Take a breath, and start another puzzle whenever you like.</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className={btnPrimary} onClick={() => fresh(Math.floor(Math.random() * 1_000_000_000), backward)}>
          New puzzle
        </button>
        <button type="button" className={btnSecondary} onClick={() => { setFound({}); updateSelection([]); setKbStart(null); setMessage("Puzzle reset."); }}>
          Reset this puzzle
        </button>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            checked={backward}
            onChange={(e) => fresh(Math.floor(Math.random() * 1_000_000_000), e.target.checked)}
            className="h-4 w-4 accent-teal-700"
          />
          Allow backward words (harder)
        </label>
      </div>
    </div>
  );
}
