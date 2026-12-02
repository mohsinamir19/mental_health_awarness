import type { CalendarEvent } from "@/lib/types";
import { formatRange as formatCalendarRange, utcToIso } from "@/components/calendar/dates";

export interface Occurrence {
  event: CalendarEvent;
  start: Date;
  end: Date;
}

const DAY = 86_400_000;

function utc(y: number, m: number, d: number): Date {
  return new Date(Date.UTC(y, m, d));
}

function parseIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return utc(y, m - 1, d);
}

/** Resolve one occurrence of an event for a given year, or null when it has no usable date. */
function occurrenceInYear(event: CalendarEvent, year: number): Occurrence | null {
  const r = event.recurrence;
  if (!r) {
    if (!event.startDate) return null;
    const start = parseIso(event.startDate);
    const end = event.endDate ? parseIso(event.endDate) : start;
    return start.getUTCFullYear() === year || end.getUTCFullYear() === year ? { event, start, end } : null;
  }
  const m = r.month - 1;
  if (r.wholeMonth) return { event, start: utc(year, m, 1), end: utc(year, m + 1, 0) };
  let start: Date;
  if (r.nth !== undefined && r.weekday !== undefined) {
    if (r.nth > 0) {
      const first = utc(year, m, 1);
      const offset = (r.weekday - first.getUTCDay() + 7) % 7;
      start = utc(year, m, 1 + offset + (r.nth - 1) * 7);
    } else {
      const last = utc(year, m + 1, 0);
      const offset = (last.getUTCDay() - r.weekday + 7) % 7;
      start = utc(year, m, last.getUTCDate() - offset);
    }
  } else if (r.day !== undefined) {
    start = utc(year, m, r.day);
  } else {
    return null;
  }
  const end = new Date(start.getTime() + ((r.durationDays ?? 1) - 1) * DAY);
  return { event, start, end };
}

/** Next (or current) occurrences, soonest first. Events whose dates still need verification are skipped. */
export function upcomingOccurrences(events: CalendarEvent[], today: Date, limit: number): Occurrence[] {
  const t = utc(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const out: Occurrence[] = [];
  for (const event of events) {
    if (event.dateNeedsVerification) continue;
    for (const year of [t.getUTCFullYear(), t.getUTCFullYear() + 1]) {
      const occ = occurrenceInYear(event, year);
      if (occ && occ.end >= t) {
        out.push(occ);
        break;
      }
    }
  }
  return out.sort((a, b) => a.start.getTime() - b.start.getTime()).slice(0, limit);
}

const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-US", { timeZone: "UTC", ...opts });

/** Delegates to the calendar's own formatter so the home preview and the calendar page always agree. */
export function formatRange(start: Date, end: Date): string {
  return formatCalendarRange(utcToIso(start.getTime()), utcToIso(end.getTime()));
}

export function formatDate(iso: string): string {
  return fmt(parseIso(iso), { month: "short", day: "numeric", year: "numeric" });
}
