"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Tag } from "@/components/ui";
import { searchEntries, type SearchEntry } from "@/lib/search";

const POPULAR: { label: string; q: string }[] = [
  { label: "Anxiety", q: "anxiety" },
  { label: "Awareness month", q: "awareness month" },
  { label: "Stigma", q: "stigma" },
  { label: "Breathing", q: "breathing" },
  { label: "Crisis support", q: "988" },
];

export function SearchClient({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");

  // Read ?q= on mount (kept client-side so the page stays statically rendered).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q) setQuery(q);
  }, []);

  function update(value: string) {
    setQuery(value);
    const url = new URL(window.location.href);
    if (value.trim()) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  const results = useMemo(() => searchEntries(entries, query), [entries, query]);
  const trimmed = query.trim();

  return (
    <div className="mt-6 max-w-3xl">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="site-search" className="block text-sm font-semibold text-ink">
          Search this site
        </label>
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => update(e.target.value)}
          placeholder="For example: anxiety, stigma, breathing"
          autoComplete="off"
          className="mt-2 h-12 w-full rounded-lg border border-line bg-surface px-4 text-base text-ink focus:border-teal-700"
        />
      </form>

      <div aria-live="polite" className="mt-4 text-sm text-ink-muted">
        {trimmed ? `${results.length} ${results.length === 1 ? "result" : "results"} for "${trimmed}"` : ""}
      </div>

      {!trimmed && (
        <div className="mt-4">
          <p className="text-sm text-ink-muted">Try one of these:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {POPULAR.map((p) => (
              <li key={p.q}>
                <button
                  type="button"
                  onClick={() => update(p.q)}
                  className="rounded-md border border-line px-3 py-2 text-sm text-teal-700 underline hover:bg-mist-100"
                >
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {trimmed && results.length === 0 && (
        <div className="mt-4 rounded-lg border border-line bg-surface p-5">
          <p className="font-medium text-ink">No matches found.</p>
          <p className="mt-2 text-ink-muted">
            Try a shorter or different word. You can also browse the{" "}
            <Link href="/mental-health-basics" className="text-teal-700 underline">
              Mental Health Basics
            </Link>{" "}
            or{" "}
            <Link href="/awareness-calendar" className="text-teal-700 underline">
              awareness calendar
            </Link>
            . If you need help right now, call or text 988 (US).
          </p>
        </div>
      )}

      {results.length > 0 && (
        <ul className="mt-4 space-y-3">
          {results.map(({ entry }) => (
            <li key={`${entry.url}|${entry.title}`} className="rounded-lg border border-line bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="mist">{entry.type}</Tag>
                <span className="text-sm text-ink-muted">{entry.category}</span>
              </div>
              <h2 className="mt-2 text-lg font-semibold">
                <Link href={entry.url} className="text-teal-700 underline">
                  {entry.title}
                </Link>
              </h2>
              {entry.description && <p className="mt-1 text-ink">{entry.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
