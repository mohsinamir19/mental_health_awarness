import type { MetadataRoute } from "next";
import { articlePublicPath, PILLAR_PATH } from "@/components/article/paths";
import { RESOURCE_CATEGORY_ORDER, resourcePath } from "@/components/resources/meta";
import { mindAndWellnessActivities } from "@/config/nav";
import { categories } from "@/lib/categories";
import { getEvents, getPublishedArticles, getResources } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

/** Static pages that are indexable. /search and /api/* are intentionally excluded. */
const STATIC_PATHS = [
  "/",
  PILLAR_PATH,
  "/awareness-calendar",
  "/about",
  "/authors",
  "/contact",
  "/editorial-policy",
  "/medical-review-policy",
  "/corrections-policy",
  "/medical-disclaimer",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, lastModified?: string) => {
    if (seen.has(path)) return;
    seen.add(path);
    entries.push({ url: absoluteUrl(path), ...(lastModified ? { lastModified } : {}) });
  };

  for (const p of STATIC_PATHS) add(p);
  for (const c of categories) add(c.path); // includes /mental-health-resources and /mind-and-wellness
  for (const a of mindAndWellnessActivities) add(a.href);

  for (const a of getPublishedArticles()) {
    add(articlePublicPath(a), a.frontmatter.updatedDate ?? a.frontmatter.publishedDate);
  }

  for (const e of getEvents()) {
    const verified = e.sources.map((s) => s.verifiedDate).filter((d): d is string => !!d).sort().pop();
    add(`/awareness-calendar/${e.slug}`, verified);
  }

  const resources = getResources();
  for (const c of RESOURCE_CATEGORY_ORDER) {
    if (resources.some((r) => r.category === c)) add(`/mental-health-resources/category/${c}`);
  }
  for (const r of resources) {
    if (r.linkType === "download") add(resourcePath(r), r.updatedDate ?? r.publishedDate);
  }

  return entries;
}
