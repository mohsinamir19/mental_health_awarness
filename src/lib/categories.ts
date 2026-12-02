import type { CategoryInfo, CategorySlug } from "./types";

/**
 * Main categories (prompt.txt section 5) plus Mind & Wellness.
 * `icon` is a lucide-react export name (project.md section 4.2); resolve it in a UI component.
 */
export const categories: readonly CategoryInfo[] = [
  {
    slug: "mental-health-basics",
    title: "Mental Health Basics",
    description: "Fundamental mental health concepts explained in plain, beginner-friendly language.",
    icon: "BookOpen",
    path: "/mental-health-basics",
    hasArticles: true,
  },
  {
    slug: "awareness-months",
    title: "Awareness Months",
    description: "Mental health awareness months, weeks, days and campaigns, with sourced dates.",
    icon: "CalendarDays",
    path: "/awareness-months",
    hasArticles: true,
  },
  {
    slug: "mental-health-conditions",
    title: "Mental Health Conditions",
    description: "Educational overviews of common conditions: signs, causes and ways to find support.",
    icon: "Brain",
    path: "/mental-health-conditions",
    hasArticles: true,
  },
  {
    slug: "support-and-awareness",
    title: "Support & Awareness",
    description: "Practical ways to support others, reduce stigma and raise awareness.",
    icon: "HeartHandshake",
    path: "/support-and-awareness",
    hasArticles: true,
  },
  {
    slug: "mental-health-by-audience",
    title: "Mental Health by Audience",
    description: "Information for specific groups such as students, workers, parents and veterans.",
    icon: "Users",
    path: "/mental-health-by-audience",
    hasArticles: true,
  },
  {
    slug: "mental-health-resources",
    title: "Resources",
    description: "Guides, checklists and printable materials, plus trusted organizations.",
    icon: "LifeBuoy",
    path: "/mental-health-resources",
    hasArticles: true,
  },
  {
    slug: "mind-and-wellness",
    title: "Mind & Wellness",
    description: "Interactive activities: mood check-in, quiz, breathing, journaling and more.",
    icon: "Sprout",
    path: "/mind-and-wellness",
    hasArticles: false,
  },
];

/** Mind & Wellness activity icons (project.md 4.2). */
export const wellnessActivityIcons = {
  "mood-check-in": "Smile",
  quiz: "CircleHelp",
  breathing: "Wind",
  "gratitude-journal": "NotebookPen",
  "daily-challenge": "Flag",
  "myth-vs-fact": "Scale",
  "word-search": "Grid3x3",
} as const;

/** Utility icons. */
export const utilityIcons = { search: "Search", crisis: "Phone" } as const;

export function getCategory(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}

/** Categories that hold MDX articles. */
export function getArticleCategories(): CategoryInfo[] {
  return categories.filter((c) => c.hasArticles);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categories.some((c) => c.hasArticles && c.slug === value);
}
