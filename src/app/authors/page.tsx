import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Authors and Contributors",
  description: "Who writes our mental health articles: the Steady Ground Editorial Team, how we work, and how review and corrections are handled.",
  path: "/authors",
});

export default function AuthorsPage() {
  return (
    <StaticPage
      title="Authors and Contributors"
      path="/authors"
      updated="2026-12-03"
      intro="Our articles are published under a team byline."
    >
      <h2>{siteConfig.author.name}</h2>
      <p>
        The editorial team researches, writes and edits every article using public sources such as NIMH,
        SAMHSA, the CDC, WHO and NAMI. The team does not provide medical care, and we do not claim clinical
        credentials for it.
      </p>
      <p>
        When a qualified professional reviews an article, their name and credentials appear on that article
        only. Until then it shows &quot;{siteConfig.medicalReviewPendingLabel}&quot;. We will add individual
        contributor profiles here only for real people who agree to be listed.
      </p>
      <p>
        Read the <Link href="/editorial-policy">editorial policy</Link> and the{" "}
        <Link href="/medical-review-policy">medical review policy</Link>.
      </p>
    </StaticPage>
  );
}
