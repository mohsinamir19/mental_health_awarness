import type { CalendarEvent, EventRecognition, EventType, RecurrenceRule } from "@/lib/types";

/** Client-safe date helpers for the awareness calendar. All dates are ISO strings (YYYY-MM-DD), computed in UTC so there are no timezone shifts. */

/** Fields the client needs. Keeps the page payload small. */
export type CalendarEventLite = Pick<
  CalendarEvent,
  | "slug"
  | "name"
  | "type"
  | "recognition"
  | "organizer"
  | "summary"
  | "recurrence"
  | "startDate"
  | "endDate"
  | "dateNeedsVerification"
>;

export interface Occurrence {
  event: CalendarEventLite;
  /** ISO start date, inclusive. */
  start: string;
  /** ISO end date, inclusive. */
  end: string;
}

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const ORDINALS = ["", "first", "second", "third", "fourth", "fifth"];

export const RECOGNITION_LABEL: Record<EventRecognition, string> = {
  federal: "Federal agency",
  organization: "Organization-led",
  international: "International",
  independent: "Independent campaign",
};

export const RECOGNITION_HELP: Record<EventRecognition, string> = {
  federal: "Promoted by a US federal agency.",
  organization: "Led by a nonprofit or professional organization, not created by law.",
  international: "Observed worldwide, usually coordinated by an international body.",
  independent: "A campaign run by an independent group, not an official designation.",
};

export const TYPE_LABEL: Record<EventType, string> = { month: "Month", week: "Week", day: "Day" };

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function toIso(y: number, m: number, d: number): string {
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** Parse YYYY-MM-DD to a UTC timestamp. */
export function isoToUtc(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function utcToIso(ms: number): string {
  const dt = new Date(ms);
  return toIso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

export function addDays(iso: string, days: number): string {
  return utcToIso(isoToUtc(iso) + days * 86_400_000);
}

export function daysInMonth(y: number, m: number): number {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function nthWeekdayOfMonth(y: number, m: number, weekday: number, nth: number): number {
  if (nth === -1) {
    const last = daysInMonth(y, m);
    const lastWd = new Date(Date.UTC(y, m - 1, last)).getUTCDay();
    return last - ((lastWd - weekday + 7) % 7);
  }
  const firstWd = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  return 1 + ((weekday - firstWd + 7) % 7) + (nth - 1) * 7;
}

function ruleRange(rule: RecurrenceRule, year: number): { start: string; end: string } | null {
  const { month } = rule;
  if (rule.wholeMonth) {
    return { start: toIso(year, month, 1), end: toIso(year, month, daysInMonth(year, month)) };
  }
  let day: number | undefined;
  if (rule.nth !== undefined && rule.weekday !== undefined) {
    day = nthWeekdayOfMonth(year, month, rule.weekday, rule.nth);
  } else if (rule.day !== undefined) {
    day = rule.day;
  }
  if (day === undefined || day < 1 || day > daysInMonth(year, month)) return null;
  const start = toIso(year, month, day);
  return { start, end: addDays(start, Math.max(1, rule.durationDays ?? 1) - 1) };
}

/** Occurrences of an event that overlap the given year. One-off events return their fixed dates only. */
export function occurrencesInYear(event: CalendarEventLite, year: number): Occurrence[] {
  if (event.recurrence) {
    const r = ruleRange(event.recurrence, year);
    return r ? [{ event, ...r }] : [];
  }
  if (event.startDate) {
    const end = event.endDate ?? event.startDate;
    if (Number(event.startDate.slice(0, 4)) <= year && Number(end.slice(0, 4)) >= year) {
      return [{ event, start: event.startDate, end }];
    }
  }
  return [];
}

/** All occurrences across a range of years, sorted by start date. */
export function occurrencesBetween(events: CalendarEventLite[], fromYear: number, toYear: number): Occurrence[] {
  const out: Occurrence[] = [];
  for (const e of events) {
    for (let y = fromYear; y <= toYear; y++) {
      for (const o of occurrencesInYear(e, y)) {
        if (!out.some((x) => x.event.slug === o.event.slug && x.start === o.start)) out.push(o);
      }
    }
  }
  return out.sort((a, b) => a.start.localeCompare(b.start) || a.event.name.localeCompare(b.event.name));
}

export function overlapsMonth(o: Occurrence, year: number, month: number): boolean {
  return o.start <= toIso(year, month, daysInMonth(year, month)) && o.end >= toIso(year, month, 1);
}

/** "May 1 to May 31, 2027" style label. Uses plain words, no dashes. */
export function formatRange(start: string, end: string): string {
  const [sy, sm, sd] = start.split("-").map(Number);
  const [ey, em, ed] = end.split("-").map(Number);
  const s = `${MONTH_NAMES[sm - 1]} ${sd}`;
  if (start === end) return `${s}, ${sy}`;
  if (sy === ey && sm === em) return `${s} to ${ed}, ${sy}`;
  if (sy === ey) return `${s} to ${MONTH_NAMES[em - 1]} ${ed}, ${sy}`;
  return `${s}, ${sy} to ${MONTH_NAMES[em - 1]} ${ed}, ${ey}`;
}

/** Year-independent description of when an event happens, safe to render on the server. */
export function describeSchedule(event: CalendarEventLite): string {
  const r = event.recurrence;
  if (r) {
    if (r.wholeMonth) return `All of ${MONTH_NAMES[r.month - 1]}`;
    if (r.nth !== undefined && r.weekday !== undefined) {
      const which = r.nth === -1 ? "last" : ORDINALS[r.nth];
      const base = `Starts the ${which} ${WEEKDAY_NAMES[r.weekday]} of ${MONTH_NAMES[r.month - 1]}`;
      return r.durationDays && r.durationDays > 1 ? `${base} and runs ${r.durationDays} days` : base;
    }
    if (r.day !== undefined) return `${MONTH_NAMES[r.month - 1]} ${r.day} each year`;
  }
  if (event.startDate) return formatRange(event.startDate, event.endDate ?? event.startDate);
  return "Dates to be confirmed";
}

export const DATE_CONFIRM_NOTE =
  "Dates calculated, confirm with organizer before planning around them.";
