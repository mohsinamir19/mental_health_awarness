import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

const description = `About ${siteConfig.name}: an independent, educational website about mental health for a US audience, how we work, and what we do not do.`;
export const metadata = buildMetadata({ title: "About Us", description, path: "/about" });

export default function AboutPage() {
  return (
    <StaticPage
      title="About Us"
      path="/about"
      updated="2026-12-03"
      intro={`${siteConfig.name} publishes clear, calm and sourced information about mental health, written for people in the United States.`}
    >
      <h2>Why this site exists</h2>
      <p>
        Good information about mental health can be hard to find in one place. Much of it is scattered across
        campaign pages, government sites and commercial pages that lead to a sales pitch. We aim to explain the
        basics in plain language, point to primary sources, and help people find support.
      </p>
      <h2>What we are, and what we are not</h2>
      <ul>
        <li>We are an independent educational website. We are not a clinic, a hospital or a healthcare provider.</li>
        <li>
          We do not diagnose, treat or give personal medical advice. Nothing here replaces care from a licensed
          professional.
        </li>
        <li>
          Our content is prepared by an editorial team. We do not claim that our writers are clinicians, and we
          do not display clinical credentials we cannot verify. See{" "}
          <Link href="/medical-review-policy">how medical review is shown</Link>.
        </li>
        <li>We do not sell therapy, supplements or any treatment, and we do not run advertising on article pages.</li>
      </ul>
      <h2>How we work</h2>
      <p>
        We draw on the National Institute of Mental Health (NIMH), SAMHSA, the CDC, the World Health Organization
        and NAMI, and we cite what we use. Read the full <Link href="/editorial-policy">editorial policy</Link>{" "}
        and the <Link href="/corrections-policy">corrections policy</Link>.
      </p>
      <h2>If you need help now</h2>
      <p>
        If you or someone you know is in crisis or thinking about suicide, call or text 988 in the US. It is free,
        confidential and open 24/7. If there is immediate danger, call 911. This website does not provide
        emergency services.
      </p>
      <h2>Get in touch</h2>
      <p>
        Spotted an error or have a suggestion? Visit the <Link href="/contact">contact page</Link>.
      </p>
    </StaticPage>
  );
}
