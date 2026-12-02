import { mindAndWellnessActivities } from "@/config/nav";
import { articlePublicPath } from "@/components/article/paths";
import { RESOURCE_CATEGORY_LABEL, resourcePath } from "@/components/resources/meta";
import { categories, getCategory } from "./categories";
import { getEvents, getPublishedArticles, getResources } from "./content";
import type { SearchEntry } from "./search";

/** Server-only. Builds the search index from published content. */
export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const a of getPublishedArticles()) {
    const fm = a.frontmatter;
    entries.push({
      title: fm.title,
      url: articlePublicPath(a),
      type: "Article",
      category: getCategory(fm.category)?.title ?? fm.category,
      description: fm.description,
      keywords: [fm.focusKeyword, ...(fm.relatedKeywords ?? [])].filter(Boolean).join(" "),
    });
  }

  for (const c of categories) {
    entries.push({ title: c.title, url: c.path, type: "Category", category: c.title, description: c.description });
  }

  for (const e of getEvents()) {
    entries.push({
      title: e.name,
      url: `/awareness-calendar/${e.slug}`,
      type: "Calendar",
      category: "Awareness Calendar",
      description: e.summary,
      keywords: [e.organizer, e.type].filter(Boolean).join(" "),
    });
  }

  for (const r of getResources()) {
    entries.push({
      title: r.title,
      // Downloads have an on-site detail page; external resources are listed on the library page.
      url: r.linkType === "download" ? resourcePath(r) : "/mental-health-resources",
      type: "Resource",
      category: RESOURCE_CATEGORY_LABEL[r.category],
      description: r.description,
      keywords: r.publisher,
    });
  }

  for (const act of mindAndWellnessActivities) {
    entries.push({
      title: act.label,
      url: act.href,
      type: "Activity",
      category: "Mind & Wellness",
      description: act.description ?? "",
    });
  }

  const pages: [string, string, string][] = [
    ["Awareness calendar", "/awareness-calendar", "Mental health awareness months, weeks and days with sources."],
    ["Mind & Wellness activities", "/mind-and-wellness", "Seven free, private mental health activities."],
    ["About us", "/about", "Who runs this site and why it exists."],
    ["Medical disclaimer", "/medical-disclaimer", "This site is educational and not medical advice."],
  ];
  for (const [title, url, description] of pages) {
    entries.push({ title, url, type: "Page", category: "Site", description });
  }

  // De-duplicate by URL + title.
  const seen = new Set<string>();
  return entries.filter((e) => {
    const k = `${e.url}|${e.title}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
