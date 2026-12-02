"use client";

import { useState } from "react";
import { mythStatements, type MythStatement } from "@/data/wellness/myths";
import { btnPrimary, btnSecondary, cardBox } from "./shared";

const ROUND = 10;

function pickRound(): MythStatement[] {
  const a = [...mythStatements];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, ROUND);
}

export default function MythVsFact() {
  const [round, setRound] = useState<MythStatement[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>([]);

  function start() {
    const r = pickRound();
    setRound(r);
    setIndex(0);
    setAnswers(r.map(() => null));
  }

  if (!round) {
    return (
      <div className={cardBox}>
        <h2 className="font-heading text-2xl font-semibold">Ready to play?</h2>
        <p className="mt-2 max-w-prose text-ink-muted">
          Ten statements, one at a time. Decide whether each one is a myth or a fact. There is no timer.
        </p>
        <button type="button" onClick={start} className={`${btnPrimary} mt-5`}>
          Start the game
        </button>
      </div>
    );
  }

  if (index >= round.length) {
    const correct = round.filter((s, i) => answers[i] === s.isFact).length;
    const pct = Math.round((correct / round.length) * 100);
    return (
      <div className={cardBox} role="status">
        <h2 className="font-heading text-2xl font-semibold">Round complete</h2>
        <dl className="mt-4 grid max-w-md grid-cols-3 gap-3 text-center">
          <div className="rounded-card bg-mist-100 p-3">
            <dt className="text-sm text-ink-muted">Answered</dt>
            <dd className="text-2xl font-semibold text-teal-700">{round.length}</dd>
          </div>
          <div className="rounded-card bg-mist-100 p-3">
            <dt className="text-sm text-ink-muted">Correct</dt>
            <dd className="text-2xl font-semibold text-teal-700">{correct}</dd>
          </div>
          <div className="rounded-card bg-mist-100 p-3">
            <dt className="text-sm text-ink-muted">Score</dt>
            <dd className="text-2xl font-semibold text-teal-700">{pct}%</dd>
          </div>
        </dl>
        <p className="mt-4 text-ink-muted">
          Every statement here has a reliable source. Learning what is true is one small way to reduce stigma.
        </p>
        <button type="button" onClick={start} className={`${btnPrimary} mt-5`}>
          Play again with new statements
        </button>
      </div>
    );
  }

  const cur = round[index];
  const ans = answers[index];
  const answered = ans !== null;
  const right = answered && ans === cur.isFact;

  return (
    <div className={cardBox}>
      <p className="text-sm text-ink-muted">
        Statement {index + 1} of {round.length}
      </p>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-mist-100"
        role="progressbar"
        aria-label="Game progress"
        aria-valuemin={0}
        aria-valuemax={round.length}
        aria-valuenow={index + (answered ? 1 : 0)}
      >
        <div className="h-full bg-teal-700 transition-[width]" style={{ width: `${((index + (answered ? 1 : 0)) / round.length) * 100}%` }} />
      </div>
      <h2 className="mt-5 font-heading text-2xl font-semibold">&ldquo;{cur.statement}&rdquo;</h2>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {([false, true] as const).map((val) => {
          const chosen = answered && ans === val;
          return (
            <button
              key={String(val)}
              type="button"
              disabled={answered}
              aria-pressed={chosen}
              onClick={() => setAnswers((a) => a.map((x, i) => (i === index ? val : x)))}
              className={`min-h-14 rounded-card border px-4 py-3 text-lg font-semibold transition-colors ${
                chosen ? "border-teal-700 bg-teal-700 text-surface" : "border-teal-700 bg-surface text-teal-700 hover:bg-mist-100"
              } disabled:cursor-default ${answered && !chosen ? "opacity-60" : ""}`}
            >
              {val ? "Fact" : "Myth"}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-5">
        {answered && (
          <div className="rounded-card bg-mist-100 px-4 py-4">
            <p className="font-semibold text-teal-700">
              {right ? "Correct." : "Not quite."} This is a {cur.isFact ? "fact" : "myth"}.
            </p>
            <p className="mt-1">{cur.explanation}</p>
            <p className="mt-2 text-sm">
              Source:{" "}
              <a href={cur.reference.url} target="_blank" rel="noopener noreferrer" className="font-medium text-teal-700 underline underline-offset-2">
                {cur.reference.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" disabled={!answered} onClick={() => setIndex((n) => n + 1)} className={btnPrimary}>
          {index + 1 === round.length ? "See my score" : "Next question"}
        </button>
        <button type="button" onClick={() => setRound(null)} className={btnSecondary}>
          Quit
        </button>
      </div>
    </div>
  );
}
