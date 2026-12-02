"use client";

import { useState } from "react";
import { quizTopics, questionsForTopic, type QuizQuestion, type QuizTopicId } from "@/data/wellness/quiz";
import { btnPrimary, btnQuiet, btnSecondary, cardBox } from "./shared";

interface RunQuestion {
  q: QuizQuestion;
  /** options in display order, each remembering whether it is the correct one */
  options: { text: string; correct: boolean }[];
}

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildRun(topic: QuizTopicId, count: number): RunQuestion[] {
  return shuffle(questionsForTopic(topic))
    .slice(0, count)
    .map((q) => {
      const opts = q.options.map((text, i) => ({ text, correct: i === q.answer }));
      // Keep Myth/Fact style (two-option) questions in a stable order.
      return { q, options: opts.length <= 2 ? opts : shuffle(opts) };
    });
}

const LENGTHS = [5, 8] as const;

export default function Quiz() {
  const [topic, setTopic] = useState<QuizTopicId>("basics");
  const [length, setLength] = useState<number>(5);
  const [run, setRun] = useState<RunQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>([]);

  function start() {
    const r = buildRun(topic, length);
    setRun(r);
    setIndex(0);
    setPicks(r.map(() => null));
  }

  if (!run) {
    return (
      <div className={cardBox}>
        <h2 className="font-heading text-2xl font-semibold">Choose a topic</h2>
        <div role="radiogroup" aria-label="Quiz topic" className="mt-4 grid gap-3 sm:grid-cols-2">
          {quizTopics.map((t) => {
            const on = topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setTopic(t.id)}
                className={`rounded-card border px-4 py-3 text-left transition-colors ${
                  on ? "border-teal-700 bg-mist-100 ring-2 ring-teal-700" : "border-line bg-surface hover:bg-mist-100"
                }`}
              >
                <span className="block font-semibold text-teal-700">{t.title}</span>
                <span className="block text-sm text-ink-muted">{t.description}</span>
              </button>
            );
          })}
        </div>
        <fieldset className="mt-6">
          <legend className="font-medium">Number of questions</legend>
          <div className="mt-2 flex gap-3">
            {LENGTHS.map((n) => (
              <label
                key={n}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 ${
                  length === n ? "border-teal-700 bg-mist-100" : "border-line bg-surface"
                }`}
              >
                <input type="radio" name="len" checked={length === n} onChange={() => setLength(n)} className="accent-teal-700" />
                {n}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="button" onClick={start} className={`${btnPrimary} mt-6`}>
          Start quiz
        </button>
      </div>
    );
  }

  const done = picks.every((p) => p !== null);
  const finished = index >= run.length;

  if (finished) {
    const score = run.filter((r, i) => picks[i] !== null && r.options[picks[i] as number].correct).length;
    return (
      <div className="space-y-6">
        <div className={cardBox} role="status">
          <h2 className="font-heading text-2xl font-semibold">
            You got {score} out of {run.length}
          </h2>
          <p className="mt-2 text-ink-muted">
            {score === run.length
              ? "A perfect run. Nicely done."
              : "Thanks for taking the time to learn. Review the answers below, then try again for a different set of questions."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className={btnPrimary} onClick={start}>
              Try again with new questions
            </button>
            <button type="button" className={btnSecondary} onClick={() => setRun(null)}>
              Choose another topic
            </button>
          </div>
        </div>
        <section aria-labelledby="quiz-review">
          <h2 id="quiz-review" className="font-heading text-2xl font-semibold">
            Review your answers
          </h2>
          <ol className="mt-4 space-y-4">
            {run.map((r, i) => {
              const pick = picks[i] as number;
              const right = r.options[pick].correct;
              return (
                <li key={r.q.id} className={cardBox}>
                  <p className="font-semibold">
                    {i + 1}. {r.q.question}
                  </p>
                  <p className="mt-2">
                    <span className="font-medium">Your answer:</span> {r.options[pick].text}{" "}
                    <span className={right ? "font-semibold text-teal-700" : "font-semibold text-ink"}>
                      ({right ? "correct" : "not quite"})
                    </span>
                  </p>
                  {!right && (
                    <p>
                      <span className="font-medium">Correct answer:</span> {r.options.find((o) => o.correct)?.text}
                    </p>
                  )}
                  <p className="mt-2 text-ink-muted">{r.q.explanation}</p>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    );
  }

  const cur = run[index];
  const picked = picks[index];
  const answered = picked !== null;

  return (
    <div className={cardBox}>
      <div className="flex items-center justify-between text-sm text-ink-muted">
        <span>
          Question {index + 1} of {run.length}
        </span>
        <span>{quizTopics.find((t) => t.id === topic)?.title}</span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-mist-100"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={run.length}
        aria-valuenow={index + (answered ? 1 : 0)}
        aria-label="Quiz progress"
      >
        <div className="h-full bg-teal-700 transition-[width]" style={{ width: `${((index + (answered ? 1 : 0)) / run.length) * 100}%` }} />
      </div>
      <h2 className="mt-5 font-heading text-xl font-semibold sm:text-2xl">{cur.q.question}</h2>
      <ul className="mt-4 space-y-3">
        {cur.options.map((o, i) => {
          const isPick = picked === i;
          let style = "border-line bg-surface hover:bg-mist-100";
          if (answered && o.correct) style = "border-teal-700 bg-mist-100";
          else if (answered && isPick) style = "border-ink-muted bg-paper";
          return (
            <li key={o.text}>
              <button
                type="button"
                disabled={answered}
                aria-pressed={isPick}
                onClick={() => setPicks((p) => p.map((v, k) => (k === index ? i : v)))}
                className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-card border px-4 py-3 text-left transition-colors ${style} ${
                  answered && !o.correct && !isPick ? "opacity-70" : ""
                }`}
              >
                <span>{o.text}</span>
                {answered && o.correct && <span className="text-sm font-semibold text-teal-700">Correct</span>}
                {answered && isPick && !o.correct && <span className="text-sm font-semibold text-ink-muted">Your answer</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="mt-4">
        {answered && (
          <div className="rounded-card bg-mist-100 px-4 py-3">
            <p className="font-semibold text-teal-700">{cur.options[picked as number].correct ? "That is correct." : "Not quite."}</p>
            <p className="mt-1">{cur.q.explanation}</p>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" disabled={!answered} onClick={() => setIndex((n) => n + 1)} className={btnPrimary}>
          {index + 1 === run.length ? "See my score" : "Next question"}
        </button>
        <button type="button" onClick={() => setRun(null)} className={btnQuiet}>
          {done ? "Back to topics" : "Quit quiz"}
        </button>
      </div>
    </div>
  );
}
