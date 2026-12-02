"use client";

import { useSyncExternalStore } from "react";
import { DATE_CONFIRM_NOTE, describeSchedule, formatRange, occurrencesBetween, toIso, type CalendarEventLite } from "./dates";

const noopSubscribe = () => () => {};
function localTodayIso(): string {
  const d = new Date();
  return toIso(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

/** Shows the next occurrence dates, computed in the browser from today's date. Falls back to the year-independent rule on the server. */
export function EventDates({ event }: { event: CalendarEventLite }) {
  const today = useSyncExternalStore(noopSubscribe, localTodayIso, () => null);
  const schedule = describeSchedule(event);
  let upcoming: { start: string; end: string }[] = [];
  if (today) {
    const y = Number(today.slice(0, 4));
    upcoming = occurrencesBetween([event], y, y + 2)
      .filter((o) => o.end >= today)
      .slice(0, 2);
  }
  return (
    <div>
      <p className="text-lg font-semibold">{schedule}</p>
      {today ? (
        upcoming.length > 0 ? (
          <ul className="mt-2 list-disc pl-5">
            {upcoming.map((o) => (
              <li key={o.start}>{formatRange(o.start, o.end)}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-ink-muted">No upcoming dates are listed yet. Check the organizer for the next edition.</p>
        )
      ) : null}
      {event.dateNeedsVerification ? <p className="mt-2 text-sm text-ink-muted">{DATE_CONFIRM_NOTE}</p> : null}
    </div>
  );
}
