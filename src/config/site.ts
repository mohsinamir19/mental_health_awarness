/**
 * Central site configuration. Change the placeholder name/tagline here only.
 */
export const siteConfig = {
  name: "Steady Ground", // PLACEHOLDER: replace once the brand is decided
  tagline: "Clear, calm, sourced information about mental health.",
  description:
    "Educational information about mental health, awareness months, conditions and support, written for a US audience. Not a substitute for professional care.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_US",
  /** Default byline and publisher. No invented people or credentials. */
  author: {
    name: "Steady Ground Editorial Team",
    type: "Organization" as "Organization" | "Person",
  },
  publisher: {
    name: "Steady Ground Editorial Team",
    logoPath: "/images/logo.png", // add file before relying on it in JSON-LD
  },
  /** Text shown while no qualified reviewer has signed off. */
  medicalReviewPendingLabel: "Editorial review pending",
  crisis: {
    name: "988 Suicide & Crisis Lifeline",
    phone: "988",
    callHref: "tel:988",
    smsHref: "sms:988",
    url: "https://988lifeline.org",
    summary:
      "If you or someone you know is in crisis or thinking about suicide, call or text 988 (US). Free, confidential, 24/7. If there is immediate danger, call 911.",
    disclaimer:
      "This website is educational and does not provide emergency services, diagnosis or treatment.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
