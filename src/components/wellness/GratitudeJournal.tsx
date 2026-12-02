"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Pencil, Trash2 } from "lucide-react";
import { useStoredState } from "@/lib/storage";
import { gratitudePrompts } from "@/data/wellness/prompts";
import { dateKey, dayNumber, formatKey, isDateKey, parseKey } from "@/data/wellness/dates";
import { btnPrimary, btnQuiet, btnSecondary, cardBox, fieldBox } from "./shared";
import { isRecord, listOf, str } from "./validators";
import { useToday } from "./useToday";

interface Entry {
  id: string;
  date: string;
  items: [string, string, string];
  prompt: string;
  reflection: string;
  updatedAt: number;
}

const FALLBACK: Entry[] = [];

const validate = listOf<Entry>((v) => {
  if (!isRecord(v)) return null;
  const id = str(v.id, 60);
  if (!id || !isDateKey(v.date) || !Array.isArray(v.items)) return null;
  const items = [0, 1, 2].map((i) => str(v.items instanceof Array ? v.items[i] : "", 500) ?? "") as [string, string, string];
  if (!items.some((x) => x.trim())) return null;
  return {
    id,
    date: v.date,
    items,
    prompt: str(v.prompt, 300) ?? "",
    reflection: str(v.reflection) ?? "",
    updatedAt: typeof v.updatedAt === "number" ? v.updatedAt : 0,
  };
});

function newId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export default function GratitudeJournal() {
  const store = useStoredState<Entry[]>("gratitude-entries", FALLBACK, validate);
  const today = useToday();
  const [items, setItems] = useState<[string, string, string]>(["", "", ""]);
  const [reflection, setReflection] = useState("");
  const [promptOffset, setPromptOffset] = useState(0);
  const [usePrompt, setUsePrompt] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [monthAnchor, setMonthAnchor] = useState<string | null>(null);
  const [historyMsg, setHistoryMsg] = useState("");
  const pendingFocus = useRef<string | null>(null);
  const historyHeading = useRef<HTMLHeadingElement>(null);

  const prompt = gratitudePrompts[(((today ? dayNumber(today) : 0) + promptOffset) % gratitudePrompts.length + gratitudePrompts.length) % gratitudePrompts.length];

  const sorted = useMemo(
    () => [...store.value].sort((a, b) => (a.date === b.date ? b.updatedAt - a.updatedAt : a.date < b.date ? 1 : -1)),
    [store.value],
  );

  useEffect(() => {
    const target = pendingFocus.current;
    if (target === null) return;
    pendingFocus.current = null;
    const btn = target ? document.querySelector<HTMLElement>(`[data-del-id="${target}"]`) : null;
    (btn ?? historyHeading.current)?.focus();
  }, [store.value]);

  function removeEntry(id: string) {
    const i = sorted.findIndex((x) => x.id === id);
    const neighbour = sorted[i + 1] ?? sorted[i - 1];
    pendingFocus.current = neighbour ? neighbour.id : "";
    store.set((prev) => prev.filter((x) => x.id !== id));
    if (editingId === id) reset();
    setConfirmDelete(null);
    setHistoryMsg("Entry deleted.");
  }

  const canSave = items.some((i) => i.trim());

  function reset() {
    setItems(["", "", ""]);
    setReflection("");
    setEditingId(null);
  }

  function save() {
    if (!canSave) return;
    const clean = items.map((i) => i.trim()) as [string, string, string];
    if (editingId) {
      store.set((prev) =>
        prev.map((e) => (e.id === editingId ? { ...e, items: clean, reflection: reflection.trim(), updatedAt: Date.now() } : e)),
      );
      setMessage("Entry updated.");
    } else {
      const entry: Entry = {
        id: newId(),
        date: today ?? dateKey(),
        items: clean,
        prompt: usePrompt ? prompt : "",
        reflection: reflection.trim(),
        updatedAt: Date.now(),
      };
      store.set((prev) => [...prev, entry]);
      setMessage("Saved on this device.");
    }
    reset();
  }

  function startEdit(e: Entry) {
    setEditingId(e.id);
    setItems([...e.items] as [string, string, string]);
    setReflection(e.reflection);
    setMessage("");
    document.getElementById("gratitude-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(store.value, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gratitude-journal.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  // Month view
  const anchor = monthAnchor ?? today;
  const monthCells = useMemo(() => {
    if (!anchor) return null;
    const d = parseKey(anchor);
    const y = d.getFullYear();
    const m = d.getMonth();
    const first = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    const counts = new Map<string, number>();
    store.value.forEach((e) => counts.set(e.date, (counts.get(e.date) ?? 0) + 1));
    const cells: ({ day: number; key: string; count: number } | null)[] = Array(first).fill(null);
    for (let day = 1; day <= days; day++) {
      const key = dateKey(new Date(y, m, day));
      cells.push({ day, key, count: counts.get(key) ?? 0 });
    }
    return { title: d.toLocaleDateString("en-US", { month: "long", year: "numeric" }), cells, y, m };
  }, [anchor, store.value]);

  function shiftMonth(n: number) {
    if (!monthCells) return;
    setMonthAnchor(dateKey(new Date(monthCells.y, monthCells.m + n, 1)));
  }

  return (
    <div className="space-y-10">
      <p className="rounded-card bg-mist-100 px-4 py-3 text-sm text-ink">
        <strong className="font-semibold text-teal-700">Private by default.</strong> Entries are stored only on this device,
        in this browser. They are not sent anywhere and no account is needed. Clearing your browser data will remove them.
      </p>

      <section id="gratitude-form" className={cardBox} aria-labelledby="gj-form-title" style={{ scrollMarginTop: "1rem" }}>
        <h2 id="gj-form-title" className="font-heading text-2xl font-semibold">
          {editingId ? "Edit entry" : today ? `Today, ${formatKey(today, { weekday: "long", month: "long", day: "numeric" })}` : "Today"}
        </h2>
        {!editingId && (
          <div className="mt-3 rounded-card bg-paper px-4 py-3">
            <p className="text-sm font-medium text-ink-muted">Optional prompt</p>
            <p className="mt-1 text-lg">{prompt}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <button type="button" className={btnQuiet} onClick={() => setPromptOffset((n) => n + 1)}>
                Another prompt
              </button>
              <label className="flex min-h-11 items-center gap-2 text-sm">
                <input type="checkbox" checked={usePrompt} onChange={(e) => setUsePrompt(e.target.checked)} className="h-4 w-4 accent-teal-700" />
                Save the prompt with my entry
              </label>
            </div>
          </div>
        )}
        <form
          className="mt-4 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <label htmlFor={`gj-item-${i}`} className="font-medium">
                I appreciate... <span className="text-ink-muted">({i + 1} of 3)</span>
              </label>
              <input
                id={`gj-item-${i}`}
                type="text"
                maxLength={300}
                value={items[i]}
                onChange={(e) => setItems((prev) => prev.map((v, k) => (k === i ? e.target.value : v)) as [string, string, string])}
                className={`${fieldBox} mt-1`}
                placeholder={["A person", "Something small", "Something about today"][i]}
              />
            </div>
          ))}
          <div>
            <label htmlFor="gj-reflection" className="font-medium">
              Reflection <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <textarea
              id="gj-reflection"
              rows={3}
              maxLength={1500}
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              className={`${fieldBox} mt-1`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={!canSave} className={btnPrimary}>
              {editingId ? "Save changes" : "Save entry"}
            </button>
            {editingId && (
              <button type="button" onClick={reset} className={btnQuiet}>
                Cancel edit
              </button>
            )}
            {message && (
              <span role="status" className="text-sm font-medium text-teal-700">
                {message}
              </span>
            )}
          </div>
          <p className="text-sm text-ink-muted">One or two lines is enough. You do not need to fill all three.</p>
        </form>
      </section>

      <section aria-labelledby="gj-month">
        <h2 id="gj-month" className="font-heading text-2xl font-semibold">
          Month view
        </h2>
        {monthCells ? (
          <div className={`${cardBox} mt-3`}>
            <div className="flex items-center justify-between">
              <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-mist-100">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="font-semibold text-teal-700" aria-live="polite">
                {monthCells.title}
              </p>
              <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-mist-100">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-ink-muted" aria-hidden="true">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <ul className="mt-1 grid grid-cols-7 gap-1">
              {monthCells.cells.map((c, i) =>
                c ? (
                  <li
                    key={c.key}
                    aria-label={`${formatKey(c.key, { month: "long", day: "numeric" })}${c.count ? `, ${c.count} ${c.count === 1 ? "entry" : "entries"}` : ""}`}
                    className={`flex aspect-square items-center justify-center rounded-lg text-sm ${
                      c.count ? "bg-teal-700 font-semibold text-surface" : "bg-paper text-ink-muted"
                    } ${c.key === today ? "ring-2 ring-apricot-500" : ""}`}
                  >
                    {c.day}
                  </li>
                ) : (
                  <li key={`b${i}`} aria-hidden="true" />
                ),
              )}
            </ul>
            <p className="mt-2 text-xs text-ink-muted">Filled days have at least one entry. The ringed day is today.</p>
          </div>
        ) : (
          <p className="mt-3 text-ink-muted">Loading calendar...</p>
        )}
      </section>

      <section aria-labelledby="gj-history">
        <h2 id="gj-history" ref={historyHeading} tabIndex={-1} className="font-heading text-2xl font-semibold outline-none">
          Your entries
        </h2>
        <p role="status" aria-live="polite" className="mt-1 min-h-5 text-sm font-medium text-teal-700">
          {historyMsg}
        </p>
        {!store.ready ? (
          <p className="mt-3 text-ink-muted">Loading your journal...</p>
        ) : (
          <>
            {store.corrupted && (
              <p className="mt-3 rounded-card bg-mist-100 px-4 py-3 text-sm" role="status">
                Saved entries could not be read, so they are hidden. Saving a new entry will start a fresh journal.
              </p>
            )}
            {!store.persistent && (
              <p className="mt-3 rounded-card bg-mist-100 px-4 py-3 text-sm" role="status">
                Your browser is blocking local storage, so entries will only last until you leave this page.
              </p>
            )}
            {sorted.length === 0 ? (
              <p className="mt-3 text-ink-muted">Nothing here yet. Your first entry will appear here, newest first.</p>
            ) : (
              <>
                <ul className="mt-4 space-y-4">
                  {sorted.map((e) => (
                    <li key={e.id} className={cardBox}>
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-semibold text-teal-700">{formatKey(e.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</p>
                        <div className="flex shrink-0">
                          <button type="button" aria-label={`Edit entry from ${formatKey(e.date)}`} onClick={() => startEdit(e)} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-muted hover:bg-mist-100 hover:text-teal-700">
                            <Pencil className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button type="button" aria-label={`Delete entry from ${formatKey(e.date)}`} data-del-id={e.id} onClick={() => setConfirmDelete(e.id)} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-muted hover:bg-mist-100 hover:text-teal-700">
                            <Trash2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      {e.prompt && <p className="mt-1 text-sm italic text-ink-muted">{e.prompt}</p>}
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {e.items.filter((x) => x.trim()).map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                      {e.reflection && <p className="mt-2 whitespace-pre-wrap text-ink-muted">{e.reflection}</p>}
                      {confirmDelete === e.id && (
                        <div role="alert" className="mt-3 flex flex-wrap items-center gap-3 rounded-card bg-mist-100 px-4 py-2">
                          <span>Delete this entry?</span>
                          <button
                            type="button"
                            className={btnSecondary}
                            onClick={() => removeEntry(e.id)}
                          >
                            Delete
                          </button>
                          <button type="button" className={btnQuiet} onClick={() => setConfirmDelete(null)}>
                            Keep it
                          </button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="button" className={btnSecondary} onClick={exportData}>
                    <Download className="h-5 w-5" aria-hidden="true" /> Export as a file
                  </button>
                  {confirmClear ? (
                    <span className="flex flex-wrap items-center gap-3" role="alert">
                      Delete every entry from this device?
                      <button
                        type="button"
                        className={btnSecondary}
                        onClick={() => {
                          store.clear();
                          reset();
                          setConfirmClear(false);
                        }}
                      >
                        Yes, delete all
                      </button>
                      <button type="button" className={btnQuiet} onClick={() => setConfirmClear(false)}>
                        Keep them
                      </button>
                    </span>
                  ) : (
                    <button type="button" className={btnQuiet} onClick={() => setConfirmClear(true)}>
                      Clear all entries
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
