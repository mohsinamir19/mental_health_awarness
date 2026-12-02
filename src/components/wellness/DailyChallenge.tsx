"use client";

import { useStoredState } from "@/lib/storage";
import { challenges, type Challenge } from "@/data/wellness/challenges";
import { addDays, dayNumber, formatKey, isDateKey } from "@/data/wellness/dates";
import { Check, Undo2 } from "lucide-react";
import { btnPrimary, btnSecondary, cardBox } from "./shared";
import { isRecord, listOf, str } from "./validators";
import { useToday } from "./useToday";

interface Done {
  date: string;
  id: string;
}

const FALLBACK: Done[] = [];
const validate = listOf<Done>((v) => {
  if (!isRecord(v) || !isDateKey(v.date)) return null;
  const id = str(v.id, 60);
  return id ? { date: v.date, id } : null;
});

export function challengeForDate(key: string): Challenge {
  return challenges[dayNumber(key) % challenges.length];
}

/** Consecutive completed days ending today, or ending yesterday if today is not done yet. */
export function currentStreak(dates: Set<string>, today: string): number {
  let day = dates.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (dates.has(day)) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}

function streakCopy(n: number, doneToday: boolean): string {
  if (n === 0) return "No streak right now, and that is perfectly fine. Any day is a good day to begin.";
  if (n === 1) return doneToday ? "Nice, today is done. That is a start." : "You finished yesterday's challenge. Today is optional.";
  return `${n} days in a row. Lovely. Remember that rest days are part of the rhythm too.`;
}

export default function DailyChallenge() {
  const store = useStoredState<Done[]>("challenge-completions", FALLBACK, validate);
  const today = useToday();

  if (!today || !store.ready) {
    return <p className="text-ink-muted">Loading today&apos;s challenge...</p>;
  }

  const ch = challengeForDate(today);
  const dates = new Set(store.value.map((d) => d.date));
  const doneToday = dates.has(today);
  const streak = currentStreak(dates, today);
  const history = [...store.value].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 14);

  function complete() {
    store.set((prev) => (prev.some((d) => d.date === today) ? prev : [...prev, { date: today as string, id: ch.id }]));
  }
  function undo() {
    store.set((prev) => prev.filter((d) => d.date !== today));
  }

  return (
    <div className="space-y-8">
      <section className={cardBox} aria-labelledby="dc-title">
        <p className="text-sm font-medium text-ink-muted">{formatKey(today, { weekday: "long", month: "long", day: "numeric" })}</p>
        <h2 id="dc-title" className="mt-1 font-heading text-3xl font-semibold">
          {ch.title}
        </h2>
        <p className="mt-3 max-w-prose text-lg">{ch.instructions}</p>
        <p className="mt-2 text-sm text-ink-muted">About {ch.minutes} {ch.minutes === 1 ? "minute" : "minutes"}. Only if it suits you today.</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {doneToday ? (
            <>
              <p role="status" className="inline-flex items-center gap-2 font-semibold text-teal-700">
                <Check className="h-5 w-5" aria-hidden="true" /> Marked as done. Well done.
              </p>
              <button type="button" onClick={undo} className={btnSecondary}>
                <Undo2 className="h-4 w-4" aria-hidden="true" /> Undo
              </button>
            </>
          ) : (
            <button type="button" onClick={complete} className={btnPrimary}>
              Mark as completed
            </button>
          )}
        </div>
        {!store.persistent && (
          <p className="mt-3 text-sm text-ink-muted" role="status">
            Your browser is blocking local storage, so progress will only last until you leave this page.
          </p>
        )}
      </section>

      <section className={cardBox} aria-labelledby="dc-streak">
        <h2 id="dc-streak" className="font-heading text-xl font-semibold">
          Your rhythm
        </h2>
        <p className="mt-2 text-lg">{streakCopy(streak, doneToday)}</p>
        <p className="mt-1 text-sm text-ink-muted">
          {store.value.length} {store.value.length === 1 ? "challenge" : "challenges"} completed in total. Missing a day never
          erases that.
        </p>
        {store.corrupted && (
          <p className="mt-2 text-sm text-ink-muted" role="status">
            Saved progress could not be read, so it is hidden. Completing today&apos;s challenge will start a fresh record.
          </p>
        )}
      </section>

      <section aria-labelledby="dc-history">
        <h2 id="dc-history" className="font-heading text-2xl font-semibold">
          Completed so far
        </h2>
        {history.length === 0 ? (
          <p className="mt-3 text-ink-muted">Nothing yet. When you complete a challenge it will show up here.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {history.map((d) => (
              <li key={d.date} className="flex justify-between gap-3 px-4 py-3">
                <span>{challenges.find((c) => c.id === d.id)?.title ?? "A wellness challenge"}</span>
                <span className="text-ink-muted">{formatKey(d.date)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
