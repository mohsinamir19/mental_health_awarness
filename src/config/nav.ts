/**
 * Navigation constants shared by header, footer, sitemap page and other agents.
 */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  /** Shorter label for the single-line desktop bar. Drawer and footer use `label`. */
  shortLabel?: string;
}

export interface NavItem extends NavLink {
  /** Dropdown children. The parent `href` is also reachable as the first "overview" entry. */
  children?: NavLink[];
}

export const mindAndWellnessActivities: readonly NavLink[] = [
  { label: "Mood check-in", href: "/mind-and-wellness/mood-check-in", description: "Notice how you feel today." },
  { label: "Mental health quiz", href: "/mind-and-wellness/mental-health-quiz", description: "A short, educational quiz." },
  { label: "Breathing exercise", href: "/mind-and-wellness/breathing-exercise", description: "A paced breathing guide." },
  { label: "Gratitude journal", href: "/mind-and-wellness/gratitude-journal", description: "Private notes, saved on your device." },
  { label: "Daily challenge", href: "/mind-and-wellness/daily-challenge", description: "One small wellness step a day." },
  { label: "Myth vs fact", href: "/mind-and-wellness/myth-vs-fact", description: "Test what you know." },
  { label: "Word search", href: "/mind-and-wellness/word-search", description: "A calm puzzle break." },
];

export const mainNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Mental Health Basics", shortLabel: "Basics", href: "/mental-health-basics" },
  {
    label: "Awareness Months",
    href: "/awareness-months",
    children: [
      { label: "All awareness months", href: "/awareness-months" },
      { label: "Awareness calendar", href: "/awareness-calendar", description: "Dates for the year, with sources." },
    ],
  },
  { label: "Mental Health Conditions", shortLabel: "Conditions", href: "/mental-health-conditions" },
  { label: "Support & Awareness", shortLabel: "Support", href: "/support-and-awareness" },
  {
    label: "Resources",
    href: "/mental-health-resources",
    children: [
      { label: "All resources", href: "/mental-health-resources" },
      { label: "Mental health by audience", href: "/mental-health-by-audience", description: "Students, workers, parents, veterans and more." },
    ],
  },
  {
    label: "Mind & Wellness",
    href: "/mind-and-wellness",
    children: [{ label: "Mind & Wellness overview", href: "/mind-and-wellness" }, ...mindAndWellnessActivities],
  },
];

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export const footerGroups: readonly FooterGroup[] = [
  {
    title: "Learn",
    links: [
      { label: "Mental Health Basics", href: "/mental-health-basics" },
      { label: "Awareness Months", href: "/awareness-months" },
      { label: "Awareness Calendar", href: "/awareness-calendar" },
      { label: "Mental Health Conditions", href: "/mental-health-conditions" },
      { label: "Support & Awareness", href: "/support-and-awareness" },
      { label: "Mental Health by Audience", href: "/mental-health-by-audience" },
      { label: "Resources", href: "/mental-health-resources" },
    ],
  },
  {
    title: "Mind & Wellness",
    links: [{ label: "All activities", href: "/mind-and-wellness" }, ...mindAndWellnessActivities.map(({ label, href }) => ({ label, href }))],
  },
  {
    title: "About this site",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Authors", href: "/authors" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Medical Review Policy", href: "/medical-review-policy" },
      { label: "Corrections Policy", href: "/corrections-policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Medical Disclaimer", href: "/medical-disclaimer" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
];

export const searchHref = "/search";
