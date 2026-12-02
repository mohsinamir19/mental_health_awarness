import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Corrections Policy",
  description: "How to report an error on Steady Ground, how quickly we respond, and how corrections and updates are recorded on each article.",
  path: "/corrections-policy",
});

export default function CorrectionsPolicyPage() {
  return (
    <StaticPage
      title="Corrections Policy"
      path="/corrections-policy"
      updated="2026-12-03"
      intro="We want to fix mistakes quickly and openly."
    >
      <h2>Reporting an error</h2>
      <p>
        Use the <Link href="/contact">contact page</Link>. Please include the page address, what looks wrong, and
        a source if you have one. Do not include personal health information.
      </p>
      <h2>How we handle reports</h2>
      <ol>
        <li>We check the claim against the original source.</li>
        <li>If it is an error, we correct the article and update its &quot;Updated&quot; date.</li>
        <li>For significant factual changes, we add a short correction note to the article.</li>
        <li>If a claim cannot be verified, we remove it or mark it as unverified.</li>
      </ol>
      <h2>Response times</h2>
      <p>
        We read every message, but we cannot promise a reply time or an individual answer. Reports about unsafe
        or harmful information are prioritized.
      </p>
      <p>
        See also the <Link href="/editorial-policy">editorial policy</Link>.
      </p>
    </StaticPage>
  );
}
