import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** URLs checked in docs/research-verified.md (fetched or resolving). */
const sources = [
  { name: "NIMH", full: "National Institute of Mental Health", note: "Research-based guides to conditions, treatments and statistics.", href: "https://www.nimh.nih.gov/" },
  { name: "SAMHSA", full: "Substance Abuse and Mental Health Services Administration", note: "Treatment locator and national data on mental health and substance use.", href: "https://www.samhsa.gov/" },
  { name: "CDC", full: "Centers for Disease Control and Prevention", note: "Public health explainers on mental health and stigma.", href: "https://www.cdc.gov/mental-health/about/index.html" },
  { name: "WHO", full: "World Health Organization", note: "Global facts and policy on mental health.", href: "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response" },
  { name: "NAMI", full: "National Alliance on Mental Illness", note: "Education, peer support and family programs across the US.", href: "https://www.nami.org/" },
  { name: "988 Lifeline", full: "988 Suicide & Crisis Lifeline", note: "Call or text 988, or chat online, any time.", href: "https://988lifeline.org/about/" },
];

export function TrustedResources() {
  return (
    <section aria-labelledby="trusted-title" className="py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading
          id="trusted-title"
          title="Trusted Mental Health Resources"
          description="Our articles are written against these sources. We link out so you can read the originals. Steady Ground is independent and not affiliated with any of them."
        />
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {sources.map((s) => (
            <li key={s.name} className="border-t border-line py-5">
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="flex items-center gap-2 font-heading text-xl font-semibold text-teal-700 group-hover:underline">
                  {s.name}
                  <Icon name="ExternalLink" size={16} />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
                <span className="mt-0.5 block text-sm text-ink-muted">{s.full}</span>
                <span className="mt-2 block text-base text-ink">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
