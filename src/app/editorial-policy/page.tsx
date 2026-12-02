import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Editorial Policy",
  description: "How we research, source, review, update and correct our mental health articles, and the standards every page on Steady Ground is held to.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <StaticPage
      title="Editorial Policy"
      path="/editorial-policy"
      updated="2026-12-03"
      intro="The standards we follow when we research, write, update and correct articles."
    >
      <h2>Purpose and independence</h2>
      <p>
        Our articles are educational. They are written to help readers understand mental health topics and find
        support, not to promote a product or service. Editorial decisions are not influenced by advertisers or
        treatment providers.
      </p>
      <h2>Research and source selection</h2>
      <p>We prefer primary and authoritative sources, in roughly this order:</p>
      <ol>
        <li>National Institute of Mental Health (NIMH)</li>
        <li>Substance Abuse and Mental Health Services Administration (SAMHSA)</li>
        <li>Centers for Disease Control and Prevention (CDC)</li>
        <li>World Health Organization (WHO)</li>
        <li>National Alliance on Mental Illness (NAMI)</li>
      </ol>
      <p>
        Peer-reviewed research and other recognized public-health bodies may be used when these sources do not
        cover a topic. We avoid anonymous, promotional or unsourced material.
      </p>
      <h2>Statistics</h2>
      <p>
        Statistics link to their original source and show the data year. If we cannot verify a figure against the
        source, we do not publish it.
      </p>
      <h2>Writing standards</h2>
      <ul>
        <li>Plain language, short paragraphs, and definitions for technical terms.</li>
        <li>Person-first, non-stigmatizing wording.</li>
        <li>No diagnosis, treatment instructions or promises of outcomes.</li>
        <li>Crisis support information (988 in the US) is easy to find.</li>
      </ul>
      <h2>Updates</h2>
      <p>
        Articles show a published date and, when changed in a meaningful way, an updated date. We re-check
        time-sensitive content such as dates, statistics and phone numbers on a regular basis.
      </p>
      <h2>Medical review</h2>
      <p>
        An article shows a named reviewer only after a qualified professional has actually reviewed it. Otherwise
        it is marked &quot;Editorial review pending&quot;. See the{" "}
        <Link href="/medical-review-policy">medical review policy</Link>.
      </p>
      <h2>Corrections</h2>
      <p>
        If you find an error, tell us through the <Link href="/contact">contact page</Link>. Our process is
        described in the <Link href="/corrections-policy">corrections policy</Link>.
      </p>
    </StaticPage>
  );
}
