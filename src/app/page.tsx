import { buildMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { CrisisBanner } from "@/components/ui/CrisisBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  ActivitiesSection,
  CalendarPreview,
  FeaturedArticles,
  Hero,
  TopicsSection,
  TrustedResources,
  UnderstandingAndConditions,
} from "@/components/home";

export const metadata = buildMetadata({
  title: "Steady Ground: Mental Health Information, Calendar & Tools",
  description:
    "Plain-language mental health information for the US: an awareness calendar, condition guides, printable resources and private wellness tools.",
  path: "/",
  absoluteTitle: true,
});

/** Rebuild daily so the calendar preview moves on. */
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Hero />
      <TopicsSection />
      <CalendarPreview />
      <UnderstandingAndConditions />
      <ActivitiesSection />
      <FeaturedArticles />
      <TrustedResources />
      <section aria-label="Important support notice" className="pb-4">
        <Container>
          <CrisisBanner />
        </Container>
      </section>
    </>
  );
}
