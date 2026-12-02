import Link from "next/link";
import { RecognitionBadge } from "./RecognitionBadge";
import { describeSchedule, TYPE_LABEL, type CalendarEventLite } from "./dates";

/** Server-renderable, date-independent list. Used as the no-JS / pre-hydration fallback and for SEO. */
export function StaticEventList({ events }: { events: CalendarEventLite[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {events.map((e) => (
        <li key={e.slug} className="rounded-card border border-line bg-surface p-5">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <RecognitionBadge recognition={e.recognition} />
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{TYPE_LABEL[e.type]}</span>
          </div>
          <h2 className="font-heading text-xl text-teal-700">
            <Link href={`/awareness-calendar/${e.slug}`} className="hover:underline">
              {e.name}
            </Link>
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{describeSchedule(e)}</p>
          <p className="mt-2 text-base">{e.summary}</p>
          {e.dateNeedsVerification ? (
            <p className="mt-2 text-sm text-ink-muted">Dates calculated, confirm with organizer.</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
