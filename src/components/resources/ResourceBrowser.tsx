"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { Resource } from "@/lib/types";
import { ResourceCard } from "./ResourceCard";
import { RESOURCE_CATEGORY_LABEL, RESOURCE_CATEGORY_ORDER, isResourceCategory } from "./meta";

/** Search and category filter, with state in the URL (?q= and ?category=) so views are linkable. */
export function ResourceBrowser({ resources }: { resources: Resource[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const catParam = params.get("category") ?? "";
  const category = isResourceCategory(catParam) ? catParam : "";

  const present = RESOURCE_CATEGORY_ORDER.filter((c) => resources.some((r) => r.category === c));

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return resources.filter(
      (r) =>
        (!category || r.category === category) &&
        (!needle ||
          r.title.toLowerCase().includes(needle) ||
          r.description.toLowerCase().includes(needle) ||
          (r.publisher ?? "").toLowerCase().includes(needle)),
    );
  }, [resources, q, category]);

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold ${
      active ? "border-teal-700 bg-teal-700 text-white" : "border-teal-700 bg-surface text-teal-700 hover:bg-mist-100"
    }`;

  return (
    <div>
      <form role="search" aria-label="Search resources" onSubmit={(e) => e.preventDefault()} className="mb-4">
        <label htmlFor="res-q" className="mb-1 block text-sm font-semibold">
          Search resources
        </label>
        <input
          id="res-q"
          type="search"
          defaultValue={q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="e.g. poster, 988, veterans"
          className="min-h-11 w-full max-w-xl rounded-lg border border-line bg-surface px-3"
        />
      </form>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!category} onClick={() => update({ category: "" })} className={chip(!category)}>
          All
        </button>
        {present.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => update({ category: c })} className={chip(category === c)}>
            {RESOURCE_CATEGORY_LABEL[c]}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {filtered.length} resources shown
      </p>
      {filtered.length === 0 ? (
        <div className="rounded-card border border-dashed border-line bg-surface p-6 text-center">
          <p className="font-heading text-lg text-teal-700">No resources match your search.</p>
          <p className="mt-1 text-ink-muted">Try a different word, or clear the filters to see everything.</p>
          <button
            type="button"
            onClick={() => update({ q: "", category: "" })}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-mist-100"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <ResourceCard key={r.slug} resource={r} as="h2" />
          ))}
        </ul>
      )}
    </div>
  );
}
