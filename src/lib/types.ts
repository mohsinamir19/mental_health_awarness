/**
 * Shared content types. Content lives in src/content (MDX + JSON), UI in src/components.
 */

/** URL slugs of the categories that hold articles. Files live in src/content/articles/<CategorySlug>/<slug>.mdx */
export type CategorySlug =
  | "mental-health-basics"
  | "awareness-months"
  | "mental-health-conditions"
  | "support-and-awareness"
  | "mental-health-by-audience"
  | "mental-health-resources";

export const CATEGORY_SLUGS: readonly CategorySlug[] = [
  "mental-health-basics",
  "awareness-months",
  "mental-health-conditions",
  "support-and-awareness",
  "mental-health-by-audience",
  "mental-health-resources",
];

/** Medical review state. Only 'reviewed' may show reviewer details. Never invent reviewers. */
export type MedicalReviewStatus = "pending" | "reviewed";

export type PublishStatus = "draft" | "published";

/** Article template. Controls which layout component renders the article. */
export type ArticleTemplate = "standard" | "awareness-month" | "condition" | "resource";

export interface ArticleReference {
  title: string;
  url: string;
  /** Publishing organization, e.g. "NIMH", "CDC". */
  publisher?: string;
  /** Year of the data or publication, shown next to statistics. */
  year?: number;
  /** ISO date the source was last checked by an editor. */
  accessed?: string;
}

export interface MedicalReview {
  status: MedicalReviewStatus;
  /** Required only when status === 'reviewed'. */
  reviewerName?: string;
  reviewerCredentials?: string;
  /** ISO date (YYYY-MM-DD) */
  reviewedDate?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

/** Frontmatter of every MDX article (prompt.txt section 14). Dates are ISO strings YYYY-MM-DD. */
export interface ArticleFrontmatter {
  title: string;
  slug: string;
  /** Meta description, ~150-160 chars. */
  description: string;
  /** Optional SEO title override (defaults to title). */
  seoTitle?: string;
  focusKeyword: string;
  relatedKeywords?: string[];
  category: CategorySlug;
  template?: ArticleTemplate;
  author: string;
  publishedDate: string;
  updatedDate?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  /** Minutes. Computed from the body when omitted. */
  readingTime?: number;
  references: ArticleReference[];
  /** Slugs of related articles (any category). */
  relatedSlugs: string[];
  medicalReview: MedicalReview;
  status: PublishStatus;
  /** Visible FAQ; also used for FAQPage JSON-LD (only when shown on the page). */
  faq?: ArticleFaq[];
}

/** Article as loaded from disk. */
export interface Article {
  frontmatter: ArticleFrontmatter;
  /** Raw MDX source without frontmatter. */
  content: string;
  /** Minutes (frontmatter value or computed). */
  readingTime: number;
  /** Canonical path, e.g. /mental-health-basics/what-is-mental-health */
  path: string;
}

export interface TocItem {
  id: string;
  text: string;
  /** 2 for H2, 3 for H3 */
  level: 2 | 3;
}

// ---------------------------------------------------------------------------
// Calendar (prompt.txt section 11). Stored as JSON in src/content/events.
// ---------------------------------------------------------------------------

export type EventType = "month" | "week" | "day";

/** Who recognizes the observance. Official vs independent must be clearly distinguished in the UI. */
export type EventRecognition = "federal" | "organization" | "international" | "independent";

/** Recurrence for observances that repeat yearly. Avoids hardcoding unverified dates. */
export interface RecurrenceRule {
  frequency: "yearly";
  /** 1-12 */
  month: number;
  /** Fixed day of month (1-31). */
  day?: number;
  /** 'nth weekday' rule, e.g. first Monday: { nth: 1, weekday: 1 }. weekday: 0=Sun..6=Sat. nth -1 = last. */
  nth?: number;
  weekday?: number;
  /** Length in days (e.g. 7 for a week observance). Omit for single days. */
  durationDays?: number;
  /** Whole calendar month observance (e.g. May). */
  wholeMonth?: boolean;
}

export interface EventSource {
  title: string;
  url: string;
  publisher?: string;
  /** ISO date the editor verified the dates against this source. */
  verifiedDate?: string;
}

export interface CalendarEvent {
  slug: string;
  name: string;
  /** Optional shorter name used for the page title when the official name is long (keeps titles under 60 chars). */
  shortName?: string;
  type: EventType;
  recognition: EventRecognition;
  /** Organization that designates it, e.g. "SAMHSA", "Mental Health America". */
  organizer?: string;
  /** One-off ISO dates (YYYY-MM-DD). Provide these OR `recurrence`. */
  startDate?: string;
  endDate?: string;
  recurrence?: RecurrenceRule;
  summary: string;
  whyObserved: string;
  activities: string[];
  relatedArticleSlugs: string[];
  sources: EventSource[];
  /** 'draft' events are hidden. */
  status: PublishStatus;
  /** True if the date still needs checking against an official source. */
  dateNeedsVerification?: boolean;
}

// ---------------------------------------------------------------------------
// Resources (prompt.txt section 12). Stored as JSON in src/content/resources.
// ---------------------------------------------------------------------------

export type ResourceCategory =
  | "guide"
  | "poster"
  | "checklist"
  | "campaign-planning"
  | "social-media"
  | "school"
  | "workplace";

export type ResourceLinkType = "download" | "external";

export interface Resource {
  slug: string;
  title: string;
  category: ResourceCategory;
  description: string;
  /** Preview image path under /images; optional. */
  previewImage?: string;
  previewImageAlt?: string;
  linkType: ResourceLinkType;
  /** /downloads/... for original files, or an external URL. */
  url: string;
  fileType?: "pdf" | "png" | "docx" | "html" | "svg";
  /** License/authorization for distribution. Do not publish third-party material without permission. */
  license: string;
  publisher?: string;
  status: PublishStatus;
  publishedDate?: string;
  updatedDate?: string;
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export interface CategoryInfo {
  slug: string;
  title: string;
  description: string;
  /** Lucide icon component name (see project.md 4.2). */
  icon: string;
  /** Route path, e.g. /mental-health-basics */
  path: string;
  /** True when articles live in src/content/articles/<slug>/. */
  hasArticles: boolean;
}
