import type { Resource, ResourceCategory } from "@/lib/types";

export const RESOURCE_CATEGORY_LABEL: Record<ResourceCategory, string> = {
  guide: "Trusted organizations and guides",
  poster: "Awareness posters",
  checklist: "Printable checklists",
  "campaign-planning": "Campaign planning",
  "social-media": "Social media materials",
  school: "School resources",
  workplace: "Workplace resources",
};

export const RESOURCE_CATEGORY_BLURB: Record<ResourceCategory, string> = {
  guide: "Links to trusted public-health and nonprofit organizations, each with a short, honest description.",
  poster: "Original posters you can print and share. Each includes 988 information.",
  checklist: "Original one-page checklists for conversations and awareness planning.",
  "campaign-planning": "Planning materials for awareness campaigns.",
  "social-media": "Shareable social media materials.",
  school: "Materials for schools and students.",
  workplace: "Materials for workplaces.",
};

export const RESOURCE_CATEGORY_ORDER: ResourceCategory[] = [
  "poster",
  "checklist",
  "guide",
  "campaign-planning",
  "social-media",
  "school",
  "workplace",
];

export function isResourceCategory(v: string): v is ResourceCategory {
  return (RESOURCE_CATEGORY_ORDER as string[]).includes(v);
}

export function linkLabel(r: Resource): string {
  return r.linkType === "download" ? "Download (SVG, print-ready)" : `Visit ${r.publisher ?? "website"}`;
}

/** Detail pages exist only for our own downloads. */
export function resourcePath(r: Resource): string {
  return `/mental-health-resources/item/${r.slug}`;
}
