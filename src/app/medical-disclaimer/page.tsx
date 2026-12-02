import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Medical Disclaimer",
  description: "Our content is educational and is not medical advice, diagnosis or treatment. Learn what this website does and does not provide, and where to get help.",
  path: "/medical-disclaimer",
});

export default function MedicalDisclaimerPage() {
  const c = siteConfig.crisis;
  return (
    <StaticPage
      title="Medical Disclaimer"
      path="/medical-disclaimer"
      updated="2026-12-03"
      intro="Everything on this website is for general education."
    >
      <h2>Not medical advice</h2>
      <p>
        The information here does not constitute medical, psychological or other professional advice, and it is
        not a diagnosis or a treatment plan. It does not create a provider-patient relationship. Do not ignore
        professional advice or delay seeking it because of something you read here.
      </p>
      <h2>Talk to a professional</h2>
      <p>
        If you are worried about your mental health or someone else&apos;s, contact a licensed health professional
        such as a doctor, psychologist, counselor or social worker.
      </p>
      <h2>In an emergency</h2>
      <p>
        {c.summary} {c.disclaimer}
      </p>
      <h2>Accuracy</h2>
      <p>
        We work to keep content accurate and current, but information changes and errors happen. Check important
        details with the original source or a professional. External links are provided for convenience and do
        not imply endorsement.
      </p>
    </StaticPage>
  );
}
