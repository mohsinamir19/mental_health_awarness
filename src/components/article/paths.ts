import type { Article, CategorySlug } from "@/lib/types";

/** The five article categories this route group serves. Other categories have their own fixed routes. */
export const ARTICLE_ROUTE_CATEGORIES: readonly CategorySlug[] = [
  "mental-health-basics",
  "awareness-months",
  "mental-health-conditions",
  "support-and-awareness",
  "mental-health-by-audience",
];

/** The pillar article is served only at /mental-health-awareness (single indexable URL). */
export const PILLAR_SLUG = "mental-health-awareness";
export const PILLAR_PATH = "/mental-health-awareness";

export function isPillar(article: Article): boolean {
  return article.frontmatter.slug === PILLAR_SLUG && article.frontmatter.category === "mental-health-basics";
}

/** Resource-guide articles are served under the resources section, not /[category]/[slug]. */
export const GUIDES_BASE_PATH = "/mental-health-resources/guides";

export function isResourceGuide(article: Article): boolean {
  return article.frontmatter.category === "mental-health-resources";
}

/** Public URL path for an article (pillar and resource guides map to their own URLs). */
export function articlePublicPath(article: Article): string {
  if (isPillar(article)) return PILLAR_PATH;
  if (isResourceGuide(article)) return `${GUIDES_BASE_PATH}/${article.frontmatter.slug}`;
  return article.path;
}
