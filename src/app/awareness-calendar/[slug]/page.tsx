import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventDates } from "@/components/calendar/EventDates";
import { RecognitionBadge } from "@/components/calendar/RecognitionBadge";
import { RECOGNITION_HELP, TYPE_LABEL } from "@/components/calendar/dates";
import { Breadcrumbs, Container, CrisisBanner } from "@/components/ui";
import { getArticleBySlug, getEvent, getEvents } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const event = getEvent((await params).slug);
  if (!event) return {};
  return buildMetadata({
    title: event.shortName ?? event.name,
    description: event.summary,
    path: `/awareness-calendar/${event.slug}`,
  });
}

export default async function EventPage({ params }: { params: Promise<Params> }) {
  const event = getEvent((await params).slug);
  if (!event) notFound();

  const related = event.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => a !== null);

  return (
    <Container className="py-10">
      <Breadcrumbs
        items={[
          { name: "Awareness Calendar", path: "/awareness-calendar" },
          { name: event.name, path: `/awareness-calendar/${event.slug}` },
        ]}
        className="mb-4"
      />
      <article className="max-w-3xl">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <RecognitionBadge recognition={event.recognition} />
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{TYPE_LABEL[event.type]}</span>
        </div>
        <h1 className="font-heading text-4xl">{event.name}</h1>
        <p className="mt-3 text-lg">{event.summary}</p>

        <section aria-labelledby="when" className="mt-8 rounded-card border border-line bg-surface p-5">
          <h2 id="when" className="font-heading text-xl">
            When
          </h2>
          <div className="mt-2">
            <EventDates
              event={{
                slug: event.slug,
                name: event.name,
                type: event.type,
                recognition: event.recognition,
                organizer: event.organizer,
                summary: event.summary,
                recurrence: event.recurrence,
                startDate: event.startDate,
                endDate: event.endDate,
                dateNeedsVerification: event.dateNeedsVerification,
              }}
            />
          </div>
          {event.organizer ? (
            <p className="mt-3 text-sm text-ink-muted">
              <span className="font-semibold">Organizer:</span> {event.organizer}. {RECOGNITION_HELP[event.recognition]}
            </p>
          ) : null}
        </section>

        <h2 className="mt-8 font-heading text-2xl">Why it is observed</h2>
        <p className="mt-2">{event.whyObserved}</p>

        <h2 className="mt-8 font-heading text-2xl">Ways to take part</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {event.activities.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>

        <h2 className="mt-8 font-heading text-2xl">Official information</h2>
        {event.sources.length > 0 ? (
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {event.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
                  {s.title}
                </a>
                {s.publisher ? <span className="text-ink-muted"> ({s.publisher})</span> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-ink-muted">
            We have not yet confirmed an official page for this observance, so none is linked. Check the organizer
            directly before sharing dates.
          </p>
        )}

        {related.length > 0 ? (
          <>
            <h2 className="mt-8 font-heading text-2xl">Related reading</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {related.map((a) => (
                <li key={a.frontmatter.slug}>
                  <Link href={a.path} className="text-teal-700 underline">
                    {a.frontmatter.title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <p className="mt-8">
          <Link href="/awareness-calendar" className="text-teal-700 underline">
            Back to the calendar
          </Link>
        </p>
      </article>
      <CrisisBanner variant="compact" className="mt-10" />
    </Container>
  );
}
