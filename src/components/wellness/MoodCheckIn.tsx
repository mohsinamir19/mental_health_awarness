"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { useStoredState } from "@/lib/storage";
import { moods, getMood, type MoodId } from "@/data/wellness/moods";
import { dateKey, formatKey, isDateKey } from "@/data/wellness/dates";
import { btnPrimary, btnQuiet, btnSecondary, cardBox, fieldBox } from "./shared";
import { isRecord, listOf, str } from "./validators";

interface MoodEntry {
  id: string;
  date: string;
  mood: MoodId;
  note: string;
}

const FALLBACK: MoodEntry[] = [];

const validate = listOf<MoodEntry>((v) => {
  if (!isRecord(v)) return null;
  const id = str(v.id, 60);
  const mood = str(v.mood, 30);
  const note = str(v.note) ?? "";
  if (!id || !mood || !getMood(mood) || !isDateKey(v.date)) return null;
  return { id, date: v.date, mood: mood as MoodId, note };
});

export default function MoodCheckIn() {
  const history = useStoredState<MoodEntry[]>("mood-history", FALLBACK, validate);
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [historyMsg, setHistoryMsg] = useState("");
  const pendingFocus = useRef<string | null>(null);
  const historyHeading = useRef<HTMLHeadingElement>(null);

  const mood = selected ? getMood(selected) : undefined;
  const entries = [...history.value].reverse();

  useEffect(() => {
    const target = pendingFocus.current;
    if (target === null) return;
    pendingFocus.current = null;
    const btn = target ? document.querySelector<HTMLElement>(`[data-del-id="${target}"]`) : null;
    (btn ?? historyHeading.current)?.focus();
  }, [history.value]);

  function removeEntry(id: string) {
    const visible = entries.slice(0, 30);
    const i = visible.findIndex((x) => x.id === id);
    const neighbour = visible[i + 1] ?? visible[i - 1];
    pendingFocus.current = neighbour ? neighbour.id : "";
    history.set((prev) => prev.filter((x) => x.id !== id));
    setHistoryMsg("Check-in deleted.");
  }

  function save() {
    if (!selected) return;
    const entry: MoodEntry = {
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      date: dateKey(),
      mood: selected,
      note: note.trim(),
    };
    history.set((prev) => [...prev, entry].slice(-365));
    setSavedMsg("Saved to this device.");
    setSelected(null);
    setNote("");
  }

  return (
    <div className="space-y-8">
      <p className="rounded-card bg-mist-100 px-4 py-3 text-sm text-ink">
        This is a self-reflection activity. It is not a mental health assessment and cannot diagnose anything.
      </p>

      <section className={cardBox} aria-labelledby="mood-pick">
        <h2 id="mood-pick" className="font-heading text-2xl font-semibold">
          How are you feeling right now?
        </h2>
        <div role="radiogroup" aria-labelledby="mood-pick" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {moods.map((m) => {
            const on = selected === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setSelected(m.id);
                  setSavedMsg("");
                }}
                className={`min-h-16 rounded-card border px-3 py-3 text-left transition-colors ${
                  on ? "border-teal-700 bg-mist-100 ring-2 ring-teal-700" : "border-line bg-surface hover:bg-mist-100"
                }`}
              >
                <span className="block font-semibold text-teal-700">{m.label}</span>
                <span className="block text-sm text-ink-muted">{m.hint}</span>
              </button>
            );
          })}
        </div>
        {savedMsg && (
          <p role="status" className="mt-4 text-sm font-medium text-teal-700">
            {savedMsg}
          </p>
        )}
      </section>

      {mood && (
        <section className={cardBox} aria-labelledby="mood-response" aria-live="polite">
          <h2 id="mood-response" className="font-heading text-2xl font-semibold">
            Feeling {mood.label.toLowerCase()}
          </h2>
          <p className="mt-2 max-w-prose text-lg">{mood.message}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-heading text-lg font-semibold">Questions to reflect on</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {mood.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold">Gentle ideas to try</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {mood.suggestions.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6">
            <label htmlFor="mood-note" className="font-medium">
              Your reflection <span className="font-normal text-ink-muted">(optional, stays on this device)</span>
            </label>
            <textarea
              id="mood-note"
              rows={4}
              maxLength={1000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={`${fieldBox} mt-2`}
              placeholder="Anything you would like to remember about today"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={save} className={btnPrimary}>
              Save this check-in
            </button>
            <button type="button" onClick={() => setSelected(null)} className={btnQuiet}>
              Close without saving
            </button>
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            If these feelings are lasting or getting in the way of daily life, consider talking with a health professional
            or someone you trust.
          </p>
        </section>
      )}

      <section aria-labelledby="mood-history">
        <h2 id="mood-history" ref={historyHeading} tabIndex={-1} className="font-heading text-2xl font-semibold outline-none">
          Your check-in history
        </h2>
        <p role="status" aria-live="polite" className="mt-1 min-h-5 text-sm font-medium text-teal-700">
          {historyMsg}
        </p>
        {!history.ready ? (
          <p className="mt-3 text-ink-muted">Loading your history...</p>
        ) : (
          <>
            {history.corrupted && (
              <p className="mt-3 rounded-card bg-mist-100 px-4 py-3 text-sm" role="status">
                Saved history could not be read, so it is hidden. Saving a new check-in will start a fresh history.
              </p>
            )}
            {!history.persistent && (
              <p className="mt-3 rounded-card bg-mist-100 px-4 py-3 text-sm" role="status">
                Your browser is blocking local storage, so history will only last until you leave this page.
              </p>
            )}
            {entries.length === 0 ? (
              <p className="mt-3 text-ink-muted">
                No check-ins yet. When you save one it will appear here, stored only on this device.
              </p>
            ) : (
              <>
                <ul className="mt-4 divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
                  {entries.slice(0, 30).map((e) => (
                    <li key={e.id} className="flex items-start justify-between gap-3 px-4 py-3">
                      <div>
                        <p className="font-semibold text-teal-700">
                          {getMood(e.mood)?.label}{" "}
                          <span className="font-normal text-ink-muted">· {formatKey(e.date, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</span>
                        </p>
                        {e.note && <p className="mt-1 whitespace-pre-wrap text-ink">{e.note}</p>}
                      </div>
                      <button
                        type="button"
                        aria-label={`Delete check-in from ${formatKey(e.date)}`}
                        data-del-id={e.id}
                        onClick={() => removeEntry(e.id)}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-mist-100 hover:text-teal-700"
                      >
                        <Trash2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                {entries.length > 30 && <p className="mt-2 text-sm text-ink-muted">Showing the 30 most recent of {entries.length}.</p>}
                <div className="mt-4">
                  {confirmClear ? (
                    <div className="flex flex-wrap items-center gap-3" role="alert">
                      <span>Delete all check-ins from this device?</span>
                      <button
                        type="button"
                        className={btnSecondary}
                        onClick={() => {
                          history.clear();
                          setConfirmClear(false);
                        }}
                      >
                        Yes, delete all
                      </button>
                      <button type="button" className={btnQuiet} onClick={() => setConfirmClear(false)}>
                        Keep them
                      </button>
                    </div>
                  ) : (
                    <button type="button" className={btnQuiet} onClick={() => setConfirmClear(true)}>
                      Clear history
                    </button>
                  )}
                </div>
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
