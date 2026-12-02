import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: "Terms for using this educational mental health website, including content use, disclaimers and limits of liability. Draft for legal review.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <StaticPage
      title="Terms and Conditions"
      path="/terms"
      updated="2026-12-03"
      draftLabel="Draft for legal review"
      intro="By using this website you agree to these terms. This draft has not yet been reviewed by a lawyer."
    >
      <h2>Educational use only</h2>
      <p>
        The site is provided for general education. It is not medical advice. See the{" "}
        <Link href="/medical-disclaimer">medical disclaimer</Link>. It is not an emergency service.
      </p>
      <h2>Use of content</h2>
      <p>
        Unless noted otherwise, the text and original materials on this site belong to the site owner. You may
        read, share links to, and quote short excerpts with attribution. Do not republish whole articles or
        present our content as your own. Third-party materials remain the property of their owners.
      </p>
      <h2>No warranties</h2>
      <p>
        We try to keep information accurate and current but provide it &quot;as is&quot; without warranties of any
        kind. To the extent allowed by law, we are not liable for losses arising from your use of, or reliance
        on, the site.
      </p>
      <h2>External links</h2>
      <p>We are not responsible for the content or practices of linked websites.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site, attempt to disrupt it, or use the contact form to send spam or unlawful content.</p>
      <h2>Changes</h2>
      <p>We may update these terms. Continued use means you accept the updated terms.</p>
    </StaticPage>
  );
}
