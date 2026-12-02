// Sanity checks for Mind & Wellness data. Run: node src/data/wellness/__checks__/verify.mjs
// (Node 22.18+/24 runs the .ts data files directly via built-in type stripping.)
import assert from "node:assert/strict";
import { quizQuestions, quizTopics } from "../quiz.ts";
import { mythStatements } from "../myths.ts";
import { challenges } from "../challenges.ts";
import { moods } from "../moods.ts";
import { activities } from "../activities.ts";
import { generatePuzzle, CORE_WORDS, lineBetween, matchSelection } from "../wordsearch.ts";
import { dayNumber, dateKey, addDays } from "../dates.ts";

let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };

// Quiz
ok(quizTopics.length === 5, "5 topics");
for (const t of quizTopics) ok(quizQuestions.filter((q) => q.topic === t.id).length >= 8, `>=8 questions for ${t.id}`);
const ids = new Set();
for (const q of quizQuestions) {
  ok(!ids.has(q.id), `unique id ${q.id}`); ids.add(q.id);
  ok(q.options.length >= 2 && q.options.length <= 4, `option count ${q.id}`);
  ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `answer index ${q.id}`);
  ok(new Set(q.options).size === q.options.length, `distinct options ${q.id}`);
  ok(q.question.length > 10 && q.explanation.length > 20, `text ${q.id}`);
}

// Myths
ok(mythStatements.length >= 30, ">=30 myths");
ok(new Set(mythStatements.map((m) => m.id)).size === mythStatements.length, "unique myth ids");
for (const m of mythStatements) {
  ok(typeof m.isFact === "boolean" && m.explanation.length > 20, `myth ${m.id}`);
  ok(/^https:\/\/(www\.cdc\.gov|www\.nimh\.nih\.gov|www\.who\.int|988lifeline\.org|findtreatment\.gov)\//.test(m.reference.url), `ref domain ${m.id}`);
}
ok(mythStatements.some((m) => m.isFact) && mythStatements.some((m) => !m.isFact), "mix of facts and myths");

// Challenges, moods, activities
ok(challenges.length >= 30 && new Set(challenges.map((c) => c.id)).size === challenges.length, ">=30 unique challenges");
ok(moods.length === 8, "8 moods");
for (const m of moods) ok(m.questions.length >= 2 && m.questions.length <= 3 && m.suggestions.length >= 3, `mood ${m.id}`);
ok(activities.length === 7, "7 activities");
const seen = new Set();
for (let i = 0; i < 400; i++) seen.add(challenges[(dayNumber(addDays("2026-01-01", i)) % challenges.length)].id);
ok(seen.size === challenges.length, "daily rotation covers all challenges");
ok(dateKey(new Date(2026, 11, 3)) === "2026-12-03", "dateKey");

// Word search
for (const backward of [false, true]) {
  for (let seed = 1; seed <= 300; seed++) {
    const p = generatePuzzle(seed, { backward });
    ok(p.grid.length === 12 && p.grid.every((r) => r.length === 12 && r.every((c) => /^[A-Z]$/.test(c))), "grid shape");
    for (const w of CORE_WORDS) ok(p.words.some((x) => x.word === w), `core ${w} seed ${seed}`);
    ok(p.words.length === 13, "10 core + 3 extra");
    const dirs = new Set();
    for (const w of p.words) {
      ok(w.cells.length === w.word.length, "cell count");
      ok(w.cells.map(([r, c]) => p.grid[r][c]).join("") === w.word, `spells ${w.word}`);
      const line = lineBetween(w.cells[0], w.cells[w.cells.length - 1]);
      ok(line && line.length === w.word.length, "straight line");
      dirs.add(`${Math.sign(w.cells[1][0] - w.cells[0][0])},${Math.sign(w.cells[1][1] - w.cells[0][1])}`);
      ok(matchSelection(p, w.cells.map((c) => [...c]), new Set()) !== null, "matchSelection");
    }
    if (!backward) for (const d of dirs) ok(!["0,-1", "-1,0", "-1,-1", "1,-1"].includes(d), "no backward dirs");
  }
}
const a = generatePuzzle(42), b = generatePuzzle(42);
ok(JSON.stringify(a.grid) === JSON.stringify(b.grid), "deterministic per seed");
ok(JSON.stringify(generatePuzzle(43).grid) !== JSON.stringify(a.grid), "different seed differs");
// diagonal & vertical & horizontal all appear across seeds
const kinds = new Set();
for (let s = 1; s < 30; s++) for (const w of generatePuzzle(s).words) kinds.add(`${Math.sign(w.cells[1][0] - w.cells[0][0])},${Math.sign(w.cells[1][1] - w.cells[0][1])}`);
ok(kinds.size === 4, "all 4 forward directions used");

console.log(`wellness data checks passed (${n} assertions)`);
