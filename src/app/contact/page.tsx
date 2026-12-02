import Link from "next/link";
import { StaticPage } from "@/components/article/StaticPage";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { ContactForm } from "./ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Send feedback, suggest a topic or report an error on Steady Ground. This form is not for emergencies; in a crisis, call or text 988 (US).",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact Us"
      path="/contact"
      intro="Questions, feedback or a correction? Send us a message."
    >
      <div className="rounded-[12px] border-2 border-apricot-400 bg-surface p-5">
        <p className="!my-0">
          <strong>This form is not for emergencies and no one monitors it in real time.</strong>{" "}
          {siteConfig.crisis.summary}
        </p>
      </div>
      <p>
        We cannot give medical advice or respond to personal health questions. Please do not include sensitive
        health information. To report an error, see the <Link href="/corrections-policy">corrections policy</Link>.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </StaticPage>
  );
}
