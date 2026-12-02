import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarView } from "@/components/calendar/CalendarView";
import { StaticEventList } from "@/components/calendar/StaticEventList";
import type { CalendarEventLite } from "@/components/calendar/dates";
import { Breadcrumbs, Container, CrisisBanner } from "@/components/ui";
import { getEvents } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mental Health Awareness Calendar",
  description:
    "Browse mental health awareness months, weeks and days with sourced dates, short explanations and links to the organizations behind them.",
  path: "/awareness-calendar",
});

export default function AwarenessCalendarPage() {
  const events: CalendarEventLite[] = getEvents().map((e) => ({
    slug: e.slug,
    name: e.name,
    type: e.type,
    recognition: e.recognition,
    organizer: e.organizer,
    summary: e.summary,
    recurrence: e.recurrence,
    startDate: e.startDate,
    endDate: e.endDate,
    dateNeedsVerification: e.dateNeedsVerification,
  }));

  return (
    <Container className="py-10">
      <Breadcrumbs items={[{ name: "Awareness Calendar", path: "/awareness-calendar" }]} className="mb-4" />
      <h1 className="font-heading text-4xl">Mental Health Awareness Calendar</h1>
      <p className="mt-3 max-w-prose text-lg">
        Awareness months, weeks and days in one place. Each entry says who recognizes it: a federal agency, an
        organization, an international body or an independent campaign. Entries whose dates we calculated are marked, so
        confirm them with the organizer before planning.
      </p>

      <div className="mt-8">
        <Suspense fallback={<StaticEventList events={events} />}>
          <CalendarView events={events} />
        </Suspense>
      </div>

      <section aria-labelledby="badges-heading" className="mt-10 rounded-card bg-mist-100 p-6">
        <h2 id="badges-heading" className="font-heading text-xl">
          How to read the recognition labels
        </h2>
        <dl className="mt-3 grid gap-3 text-base md:grid-cols-2">
          <div>
            <dt className="font-semibold">Federal agency</dt>
            <dd>Promoted by a US federal agency.</dd>
          </div>
          <div>
            <dt className="font-semibold">Organization-led</dt>
            <dd>Led by a nonprofit or professional group. Not created by law.</dd>
          </div>
          <div>
            <dt className="font-semibold">International</dt>
            <dd>Observed worldwide, usually coordinated by an international body.</dd>
          </div>
          <div>
            <dt className="font-semibold">Independent campaign</dt>
            <dd>Run by an independent group. Not an official designation.</dd>
          </div>
        </dl>
      </section>

      <CrisisBanner variant="compact" className="mt-8" />
    </Container>
  );
}
