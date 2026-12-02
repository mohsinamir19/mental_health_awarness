import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  Article,
  ArticleFrontmatter,
  CalendarEvent,
  CategorySlug,
  Resource,
  TocItem,
} from "./types";
import { CATEGORY_SLUGS } from "./types";

/** Server-only module (uses fs). Import from Server Components, route handlers and metadata functions only. */

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");
const ARTICLES_DIR = path.join(CONTENT_ROOT, "articles");
const EVENTS_DIR = path.join(CONTENT_ROOT, "events");
const RESOURCES_DIR = path.join(CONTENT_ROOT, "resources");

const WORDS_PER_MINUTE = 220;

/** Estimated reading time in whole minutes (minimum 1). */
export function computeReadingTime(text: string): number {
  const words = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** GitHub-style slug, matching rehype-slug output for plain headings. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

/** Extract H2 (and optionally H3) headings from MDX source for a table of contents. Skips fenced code. */
export function extractHeadings(source: string, includeH3 = false): TocItem[] {
  const withoutCode = source.replace(/```[\s\S]*?```/g, "");
  const items: TocItem[] = [];
  for (const line of withoutCode.split(/\r?\n/)) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    if (level === 3 && !includeH3) continue;
    const text = m[2].replace(/[*_`]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    items.push({ id: slugifyHeading(text), text, level });
  }
  return items;
}

function readArticleFile(filePath: string, category: CategorySlug): Article {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as Partial<ArticleFrontmatter>;
  const slug = fm.slug ?? path.basename(filePath, ".mdx");
  const frontmatter = {
    ...fm,
    slug,
    category,
    references: fm.references ?? [],
    relatedSlugs: fm.relatedSlugs ?? [],
    medicalReview: fm.medicalReview ?? { status: "pending" },
    status: fm.status ?? "draft",
  } as ArticleFrontmatter;
  return {
    frontmatter,
    content,
    readingTime: frontmatter.readingTime ?? computeReadingTime(content),
    // The pillar article lives at its own top-level URL, never under its category folder.
    path:
      category === "mental-health-basics" && slug === "mental-health-awareness"
        ? "/mental-health-awareness"
        : category === "mental-health-resources"
          ? `/mental-health-resources/guides/${slug}`
          : `/${category}/${slug}`,
  };
}

/** All articles including drafts, most recently updated first. */
export function getAllArticles(): Article[] {
  const articles: Article[] = [];
  for (const category of CATEGORY_SLUGS) {
    const dir = path.join(ARTICLES_DIR, category);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue;
      articles.push(readArticleFile(path.join(dir, file), category));
    }
  }
  const stamp = (a: Article) => a.frontmatter.updatedDate ?? a.frontmatter.publishedDate ?? "";
  return articles.sort((a, b) => stamp(b).localeCompare(stamp(a)));
}

/** Published articles only. Set SHOW_DRAFTS=1 in dev to include drafts. */
export function getPublishedArticles(category?: CategorySlug): Article[] {
  const showDrafts = process.env.SHOW_DRAFTS === "1" && process.env.NODE_ENV !== "production";
  return getAllArticles().filter(
    (a) =>
      (showDrafts || a.frontmatter.status === "published") &&
      (!category || a.frontmatter.category === category),
  );
}

export function getArticle(category: string, slug: string): Article | null {
  return (
    getPublishedArticles().find(
      (a) => a.frontmatter.category === category && a.frontmatter.slug === slug,
    ) ?? null
  );
}

/** Find a published article by slug alone (for relatedSlugs). */
export function getArticleBySlug(slug: string): Article | null {
  return getPublishedArticles().find((a) => a.frontmatter.slug === slug) ?? null;
}

/** Params for generateStaticParams of /[category]/[slug]. */
export function getAllArticleParams(): { category: CategorySlug; slug: string }[] {
  return getPublishedArticles().map((a) => ({
    category: a.frontmatter.category,
    slug: a.frontmatter.slug,
  }));
}

export function getRelatedArticles(article: Article, limit = 4): Article[] {
  const out: Article[] = [];
  for (const slug of article.frontmatter.relatedSlugs) {
    const rel = getArticleBySlug(slug);
    if (rel) out.push(rel);
  }
  return out.slice(0, limit);
}

function readJsonDir<T>(dir: string): T[] {
  if (!fs.existsSync(dir)) return [];
  const items: T[] = [];
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    const parsed = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) as T | T[];
    if (Array.isArray(parsed)) items.push(...parsed);
    else items.push(parsed);
  }
  return items;
}

/** Published calendar events from src/content/events/*.json (each file: one event or an array). */
export function getEvents(): CalendarEvent[] {
  return readJsonDir<CalendarEvent>(EVENTS_DIR).filter((e) => e.status === "published");
}

export function getEvent(slug: string): CalendarEvent | null {
  return getEvents().find((e) => e.slug === slug) ?? null;
}

/** Published resources from src/content/resources/*.json (each file: one resource or an array). */
export function getResources(): Resource[] {
  return readJsonDir<Resource>(RESOURCES_DIR).filter((r) => r.status === "published");
}
