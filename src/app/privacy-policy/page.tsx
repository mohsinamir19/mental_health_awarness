import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "What information this website collects, what stays on your device, and how contact messages are handled. Draft for legal review.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="2026-12-03"
      draftLabel="Draft for legal review"
      intro="A plain-language summary of how this site handles information. This draft has not yet been reviewed by a lawyer."
    >
      <h2>No accounts</h2>
      <p>This website has no user accounts, sign-in or comments. We do not ask you to register.</p>
      <h2>Tools that stay in your browser</h2>
      <p>
        Some interactive activities (for example a mood check-in, journal or quiz) may save your entries using
        your browser&apos;s local storage so they are there when you return. This data stays on your device. It is
        not sent to us. You can remove it at any time by clearing site data in your browser.
      </p>
      <h2>Contact form</h2>
      <p>
        If you use the <Link href="/contact">contact form</Link>, the name, email and message you enter are sent
        to our server for validation. In the current version of the site, messages are not stored or forwarded.
        Please do not include sensitive health information. Do not use the form to ask for help in an
        emergency.
      </p>
      <h2>Server logs and analytics</h2>
      <p>
        Our hosting provider may keep standard technical logs (such as IP address and pages requested) for
        security and reliability. If we add analytics or cookies, we will update this page and describe them
        before they are used.
      </p>
      <h2>Third-party links</h2>
      <p>We link to other websites. Their privacy practices are their own.</p>
      <h2>Children</h2>
      <p>This site is not directed to children under 13, and we do not knowingly collect their information.</p>
      <h2>Changes and contact</h2>
      <p>
        We may update this policy and will change the date above. Questions? Use the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </StaticPage>
  );
}
