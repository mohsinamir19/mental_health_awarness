import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Medical Review Policy",
  description: "How medical review is shown on our articles: a reviewer is named only when a qualified professional has actually reviewed the page.",
  path: "/medical-review-policy",
});

export default function MedicalReviewPolicyPage() {
  return (
    <StaticPage
      title="Medical Review Policy"
      path="/medical-review-policy"
      updated="2026-12-03"
      intro="We would rather tell you an article has not been clinically reviewed than imply that it has."
    >
      <h2>What the status means</h2>
      <ul>
        <li>
          <strong>{siteConfig.medicalReviewPendingLabel}:</strong> the article was researched and edited by our
          editorial team against public sources. No qualified clinician has reviewed it yet. This is the default
          status.
        </li>
        <li>
          <strong>Reviewed:</strong> a named, qualified professional has reviewed the article. Only then do we
          show the reviewer&apos;s name, credentials and the review date.
        </li>
      </ul>
      <h2>What we will not do</h2>
      <ul>
        <li>We will not invent reviewers, credentials or review dates.</li>
        <li>We will not show a reviewer for an article they have not reviewed.</li>
        <li>We will not imply that our editorial team is a team of healthcare professionals.</li>
      </ul>
      <h2>When content changes</h2>
      <p>
        If an article changes in a way that affects medical content after a review, we show the status as pending
        until it is reviewed again.
      </p>
      <p>
        Review is not a guarantee of suitability for any individual. See the{" "}
        <Link href="/medical-disclaimer">medical disclaimer</Link>.
      </p>
    </StaticPage>
  );
}
