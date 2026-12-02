import Link from "next/link";
import { getEvents } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatRange, upcomingOccurrences } from "./calendar-utils";

const recognitionLabel = {
  federal: "Federally recognized",
  organization: "Organization-led",
  international: "International",
  independent: "Independent campaign",
} as const;

export function CalendarPreview() {
  const items = upcomingOccurrences(getEvents(), new Date(), 4);
  const [next, ...rest] = items;

  return (
    <section aria-labelledby="calendar-title" className="bg-mist-100 py-16 lg:py-24">
      <Container>
        <SectionHeading
          id="calendar-title"
          title="Mental Health Awareness Calendar"
          description="Awareness months, weeks and days, with the organization behind each one and where the dates come from."
          action={
            <LinkButton href="/awareness-calendar" variant="secondary" className="bg-surface">
              Open the full calendar
            </LinkButton>
          }
        />
        {next ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <article className="rounded-[12px] bg-surface p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <Tag tone="accent">Next up</Tag>
                <Tag tone="outline">{recognitionLabel[next.event.recognition]}</Tag>
              </div>
              <h3 className="mt-5 font-heading text-3xl font-semibold">{next.event.name}</h3>
              <p className="mt-2 flex items-center gap-2 font-medium text-ink">
                <Icon name="CalendarDays" size={20} className="text-teal-700" />
                <time>{formatRange(next.start, next.end)}</time>
              </p>
              <p className="mt-4 text-ink-muted">{next.event.summary}</p>
              <Link href={`/awareness-calendar#${next.event.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-teal-700 underline">
                Learn more<span className="sr-only"> about {next.event.name}</span>
                <Icon name="ArrowRight" size={18} />
              </Link>
            </article>
            {rest.length > 0 ? (
              <ul className="divide-y divide-teal-700/15 self-start border-y border-teal-700/15">
                {rest.map((o) => (
                  <li key={o.event.slug} className="py-5">
                    <p className="text-sm font-medium text-ink-muted">
                      <time>{formatRange(o.start, o.end)}</time>
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-semibold">{o.event.name}</h3>
                    <p className="mt-1 text-base text-ink-muted">{o.event.summary}</p>
                    <Link href={`/awareness-calendar#${o.event.slug}`} className="mt-2 inline-block py-1 font-semibold text-teal-700 underline">
                      Learn more<span className="sr-only"> about {o.event.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : (
          <p className="mt-10 max-w-xl text-ink-muted">
            Verified observances are being added. Browse the full calendar for the dates we have confirmed so far.
          </p>
        )}
      </Container>
    </section>
  );
}
