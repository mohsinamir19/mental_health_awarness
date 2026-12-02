"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import type { EventType } from "@/lib/types";
import { RecognitionBadge } from "./RecognitionBadge";
import { StaticEventList } from "./StaticEventList";
import {
  DATE_CONFIRM_NOTE,
  MONTH_NAMES,
  TYPE_LABEL,
  daysInMonth,
  formatRange,
  occurrencesBetween,
  overlapsMonth,
  toIso,
  type CalendarEventLite,
  type Occurrence,
} from "./dates";

const noopSubscribe = () => () => {};
function localTodayIso(): string {
  const d = new Date();
  return toIso(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TYPES: EventType[] = ["month", "week", "day"];
const MONTH_RE = /^(\d{4})-(0[1-9]|1[0-2])$/;

function monthLabel(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}
function shiftMonth(ym: string, delta: number): string {
  const [y, m] = ym.split("-").map(Number);
  const idx = y * 12 + (m - 1) + delta;
  return `${Math.floor(idx / 12)}-${String((idx % 12) + 1).padStart(2, "0")}`;
}

const btn =
  "inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold transition-colors";

export function CalendarView({ events }: { events: CalendarEventLite[] }) {
  // null on the server and during hydration; real local date afterwards. No hardcoded years.
  const today = useSyncExternalStore(noopSubscribe, localTodayIso, () => null);
  if (!today) {
    return (
      <div>
        <p className="mb-4 text-ink-muted">Loading calendar...</p>
        <StaticEventList events={events} />
      </div>
    );
  }
  return <CalendarInner events={events} today={today} />;
}

function CalendarInner({ events, today }: { events: CalendarEventLite[]; today: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const filtersRef = useRef<HTMLDetailsElement>(null);

  // Filters are always open on wide screens; collapsed by default on mobile so results show first.
  useEffect(() => {
    if (filtersRef.current && !window.matchMedia("(min-width: 768px)").matches) {
      filtersRef.current.open = false;
    }
  }, []);

  const view = params.get("view") === "month" ? "month" : "list";
  const monthParam = params.get("month");
  const validMonth = monthParam && MONTH_RE.test(monthParam) ? monthParam : "";
  const q = params.get("q") ?? "";
  const typeParam = params.get("type");
  const type = TYPES.includes(typeParam as EventType) ? (typeParam as EventType) : "";

  const currentMonth = today.slice(0, 7);
  const cursor = validMonth || currentMonth;

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    if (next.get("view") !== "month") next.delete("view");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return events.filter(
      (e) =>
        (!type || e.type === type) &&
        (!needle ||
          e.name.toLowerCase().includes(needle) ||
          e.summary.toLowerCase().includes(needle) ||
          (e.organizer ?? "").toLowerCase().includes(needle)),
    );
  }, [events, q, type]);

  const curYear = Number(today.slice(0, 4));
  const cursorYear = Number(cursor.slice(0, 4));
  const occurrences = useMemo(
    () => occurrencesBetween(filtered, Math.min(curYear, cursorYear), Math.max(curYear + 1, cursorYear)),
    [filtered, curYear, cursorYear],
  );

  // Month options: this month plus the next 23, plus the cursor if outside that window.
  const monthOptions = useMemo(() => {
    const list = Array.from({ length: 24 }, (_, i) => shiftMonth(currentMonth, i));
    if (!list.includes(cursor)) list.push(cursor);
    return list.sort();
  }, [currentMonth, cursor]);

  const hasFilters = Boolean(q || type || (view === "list" && validMonth));
  const clearAll = () => update({ q: "", type: "", month: view === "list" ? "" : validMonth });

  const [cy, cm] = cursor.split("-").map(Number);

  // List data
  const listItems: Occurrence[] = validMonth
    ? occurrences.filter((o) => overlapsMonth(o, cy, cm))
    : occurrences.filter((o) => o.end >= today);

  const activeCount = [q.trim(), type, view === "list" ? validMonth : ""].filter(Boolean).length;

  return (
    <div>
      <details ref={filtersRef} open className="group mb-6">
        <summary className="flex min-h-11 cursor-pointer items-center justify-between rounded-card border border-line bg-surface px-4 py-2 font-semibold text-teal-700 md:hidden">
          <span>
            Search and filters{activeCount > 0 ? ` (${activeCount} active)` : ""}
          </span>
          <span aria-hidden="true" className="text-sm group-open:rotate-180">&#9662;</span>
        </summary>
      <form
        role="search"
        aria-label="Filter awareness calendar"
        onSubmit={(e) => e.preventDefault()}
        className="mt-3 grid gap-4 rounded-card border border-line bg-surface p-4 md:mt-0 md:grid-cols-[1fr_auto_auto_auto] md:items-end"
      >
        <div>
          <label htmlFor="cal-q" className="mb-1 block text-sm font-semibold">
            Search by name
          </label>
          <input
            id="cal-q"
            type="search"
            defaultValue={q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="e.g. World Mental Health Day"
            className="min-h-11 w-full rounded-lg border border-line bg-paper px-3"
          />
        </div>
        <div>
          <label htmlFor="cal-type" className="mb-1 block text-sm font-semibold">
            Type
          </label>
          <select
            id="cal-type"
            value={type}
            onChange={(e) => update({ type: e.target.value })}
            className="min-h-11 w-full rounded-lg border border-line bg-paper px-3"
          >
            <option value="">All types</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {TYPE_LABEL[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cal-month" className="mb-1 block text-sm font-semibold">
            Month
          </label>
          <select
            id="cal-month"
            value={view === "list" ? validMonth : cursor}
            onChange={(e) => update({ month: e.target.value })}
            className="min-h-11 w-full rounded-lg border border-line bg-paper px-3"
          >
            {view === "list" ? <option value="">All upcoming</option> : null}
            {monthOptions.map((ym) => (
              <option key={ym} value={ym}>
                {monthLabel(ym)}
              </option>
            ))}
          </select>
        </div>
        <div role="group" aria-label="Calendar view" className="flex gap-2">
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => update({ view: "" })}
            className={`${btn} ${view === "list" ? "bg-teal-700 text-white" : "bg-surface text-teal-700 hover:bg-mist-100"}`}
          >
            List
          </button>
          <button
            type="button"
            aria-pressed={view === "month"}
            onClick={() => update({ view: "month" })}
            className={`${btn} ${view === "month" ? "bg-teal-700 text-white" : "bg-surface text-teal-700 hover:bg-mist-100"}`}
          >
            Month
          </button>
        </div>
      </form>
      </details>

      <p className="sr-only" role="status" aria-live="polite">
        {view === "list" ? `${listItems.length} observances shown` : `Showing ${monthLabel(cursor)}`}
      </p>

      {view === "list" ? (
        <ListView
          items={listItems}
          today={today}
          heading={validMonth ? monthLabel(validMonth) : "Upcoming observances"}
          hasFilters={hasFilters}
          onClear={clearAll}
        />
      ) : (
        <MonthView
          year={cy}
          month={cm}
          cursor={cursor}
          occurrences={occurrences.filter((o) => overlapsMonth(o, cy, cm))}
          allOccurrences={occurrences}
          today={today}
          onNavigate={(ym) => update({ month: ym })}
          hasFilters={hasFilters}
          onClear={clearAll}
          searchText={q.trim()}
        />
      )}

      <p className="mt-6 text-sm text-ink-muted">
        Observances are listed for education and are not endorsements. Verify dates with each organizer before planning.
      </p>
    </div>
  );
}

function EventCard({ o, today }: { o: Occurrence; today: string }) {
  const e = o.event;
  const now = o.start <= today && o.end >= today;
  return (
    <li className="rounded-card border border-line bg-surface p-5">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <RecognitionBadge recognition={e.recognition} />
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{TYPE_LABEL[e.type]}</span>
        {now ? (
          <span className="rounded-full bg-apricot-400 px-2.5 py-0.5 text-xs font-semibold text-ink">Happening now</span>
        ) : null}
      </div>
      <h3 className="font-heading text-xl text-teal-700">
        <Link href={`/awareness-calendar/${e.slug}`} className="hover:underline">
          {e.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm font-semibold">{formatRange(o.start, o.end)}</p>
      <p className="mt-2 text-base">{e.summary}</p>
      {e.dateNeedsVerification ? <p className="mt-2 text-sm text-ink-muted">{DATE_CONFIRM_NOTE}</p> : null}
    </li>
  );
}

function EmptyState({
  title,
  hasFilters,
  onClear,
  action,
}: {
  title: string;
  hasFilters: boolean;
  onClear: () => void;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-dashed border-line bg-surface p-6 text-center">
      <p className="font-heading text-lg text-teal-700">{title}</p>
      <p className="mt-1 text-ink-muted">
        Our calendar lists a limited set of verified observances, so a quiet month does not mean nothing is happening.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {action}
        {hasFilters ? (
          <button type="button" onClick={onClear} className={`${btn} bg-surface text-teal-700 hover:bg-mist-100`}>
            Clear filters
          </button>
        ) : null}
      </div>
    </div>
  );
}

function ListView({
  items,
  today,
  heading,
  hasFilters,
  onClear,
}: {
  items: Occurrence[];
  today: string;
  heading: string;
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <section aria-labelledby="cal-list-heading">
      <h2 id="cal-list-heading" className="mb-4 font-heading text-2xl">
        {heading}
      </h2>
      {items.length === 0 ? (
        <EmptyState title="No observances match." hasFilters={hasFilters} onClear={onClear} />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((o) => (
            <EventCard key={`${o.event.slug}-${o.start}`} o={o} today={today} />
          ))}
        </ul>
      )}
    </section>
  );
}

function MonthView({
  year,
  month,
  cursor,
  occurrences,
  allOccurrences,
  today,
  onNavigate,
  hasFilters,
  onClear,
  searchText,
}: {
  year: number;
  month: number;
  cursor: string;
  occurrences: Occurrence[];
  allOccurrences: Occurrence[];
  today: string;
  onNavigate: (ym: string) => void;
  hasFilters: boolean;
  onClear: () => void;
  searchText: string;
}) {
  const first = toIso(year, month, 1);
  const last = toIso(year, month, daysInMonth(year, month));
  const wholeMonth = occurrences.filter((o) => o.start <= first && o.end >= last);
  const partial = occurrences.filter((o) => !(o.start <= first && o.end >= last));
  const lead = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const total = Math.ceil((lead + daysInMonth(year, month)) / 7) * 7;
  const cells = Array.from({ length: total }, (_, i) => {
    const day = i - lead + 1;
    return day >= 1 && day <= daysInMonth(year, month) ? day : null;
  });
  const rows = Array.from({ length: total / 7 }, (_, r) => cells.slice(r * 7, r * 7 + 7));

  const nextOcc = allOccurrences.find((o) => o.start > last);
  const jump = nextOcc ? (
    <button
      type="button"
      onClick={() => onNavigate(nextOcc.start.slice(0, 7))}
      className={`${btn} bg-teal-700 text-white hover:bg-teal-700/90`}
    >
      Jump to next observance
    </button>
  ) : null;

  return (
    <section aria-labelledby="cal-month-heading">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button type="button" onClick={() => onNavigate(shiftMonth(cursor, -1))} className={`${btn} bg-surface text-teal-700 hover:bg-mist-100`}>
          <span aria-hidden="true">&larr;&nbsp;</span>
          <span className="sr-only">Previous month</span>
          <span aria-hidden="true" className="hidden sm:inline">Previous</span>
        </button>
        <h2 id="cal-month-heading" className="text-center font-heading text-2xl">
          {monthLabel(cursor)}
        </h2>
        <button type="button" onClick={() => onNavigate(shiftMonth(cursor, 1))} className={`${btn} bg-surface text-teal-700 hover:bg-mist-100`}>
          <span aria-hidden="true" className="hidden sm:inline">Next</span>
          <span className="sr-only">Next month</span>
          <span aria-hidden="true">&nbsp;&rarr;</span>
        </button>
      </div>

      {occurrences.length === 0 ? (
        <EmptyState title={searchText ? `No observances match "${searchText}" in ${monthLabel(cursor)}.` : `No observances listed for ${monthLabel(cursor)}.`} hasFilters={hasFilters} onClear={onClear} action={jump} />
      ) : (
        <>
          {wholeMonth.length > 0 ? (
            <div className="mb-3 rounded-card border border-line bg-mist-100 p-3">
              <p className="mb-1 text-sm font-semibold">All month</p>
              <ul className="flex flex-wrap gap-2">
                {wholeMonth.map((o) => (
                  <li key={o.event.slug}>
                    <Link
                      href={`/awareness-calendar/${o.event.slug}`}
                      className="inline-block rounded-lg bg-surface px-3 py-1.5 text-sm font-semibold text-teal-700 underline-offset-2 hover:underline"
                    >
                      {o.event.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Wide screens: month grid */}
          <table className="hidden w-full table-fixed border-collapse md:table">
            <caption className="sr-only">Awareness observances in {monthLabel(cursor)}</caption>
            <thead>
              <tr>
                {WEEKDAYS.map((d) => (
                  <th key={d} scope="col" className="border border-line bg-mist-100 p-2 text-sm font-semibold">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((day, ci) => {
                    if (day === null) return <td key={ci} className="h-24 border border-line bg-paper" />;
                    const iso = toIso(year, month, day);
                    const dayEvents = partial.filter((o) => o.start <= iso && o.end >= iso);
                    return (
                      <td
                        key={ci}
                        className={`h-24 align-top border border-line p-1.5 ${iso === today ? "bg-apricot-400/20" : "bg-surface"}`}
                      >
                        <span className={`text-sm ${iso === today ? "font-bold text-teal-700" : "text-ink-muted"}`}>
                          {day}
                          {iso === today ? <span className="sr-only"> (today)</span> : null}
                        </span>
                        <ul className="mt-1 space-y-1">
                          {dayEvents.map((o) => (
                            <li key={o.event.slug}>
                              <Link
                                href={`/awareness-calendar/${o.event.slug}`}
                                className={`block truncate rounded px-1.5 py-0.5 text-xs font-semibold text-teal-700 hover:underline ${o.event.type === "day" ? "bg-apricot-400/30" : "bg-mist-100"}`}
                                title={o.event.name}
                              >
                                {o.event.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Narrow screens: agenda */}
          <ul className="grid gap-3 md:hidden">
            {occurrences.map((o) => (
              <EventCard key={`${o.event.slug}-${o.start}`} o={o} today={today} />
            ))}
          </ul>
          <p className="mt-3 hidden text-sm text-ink-muted md:block">
            Week and day observances appear on their dates. Hover or focus a title for the full name.
          </p>
        </>
      )}
    </section>
  );
}
