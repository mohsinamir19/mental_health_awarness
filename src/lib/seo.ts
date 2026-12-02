import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Article, ArticleFaq } from "./types";

/** Absolute URL for a site path. */
export function absoluteUrl(pathname = "/"): string {
  const p = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.url}${p === "/" ? "" : p}`;
}

export interface BuildMetadataInput {
  title: string;
  description: string;
  /** Site path starting with "/", e.g. "/mental-health-basics/what-is-mental-health". */
  path: string;
  /** Image path or absolute URL. Optional. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
  /** If true, title is used as-is (no " | Site name" suffix). */
  absoluteTitle?: boolean;
}

/** Default Open Graph / Twitter image (1200x630) used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE = "/images/og-default.png";

/** Metadata for a page: title, description, canonical, Open Graph, Twitter. */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const url = absoluteUrl(input.path);
  const image = input.image ?? DEFAULT_OG_IMAGE;
  const images = [
    {
      url: image.startsWith("http") ? image : absoluteUrl(image),
      alt: input.image ? input.imageAlt : `${siteConfig.name}: ${siteConfig.tagline}`,
      ...(input.image ? {} : { width: 1200, height: 630 }),
    },
  ];
  const withSuffix = `${input.title} | ${siteConfig.name}`;
  // Drop the site-name suffix when it would push the title past 60 characters.
  const useAbsolute = input.absoluteTitle || withSuffix.length > 60;
  const fullTitle = useAbsolute ? input.title : withSuffix;
  return {
    title: useAbsolute ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url },
    robots: input.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle,
      description: input.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: input.type ?? "website",
      images,
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: images.map((i) => i.url),
    },
  };
}

/** Metadata for an Article object from the content layer. */
export function buildArticleMetadata(article: Article): Metadata {
  const fm = article.frontmatter;
  return buildMetadata({
    title: fm.seoTitle ?? fm.title,
    description: fm.description,
    path: article.path,
    // Social platforms and Google don't render SVG; fall back to the default PNG card.
    image: fm.featuredImage && !/\.svg(\?|$)/i.test(fm.featuredImage) ? fm.featuredImage : undefined,
    imageAlt: fm.featuredImageAlt,
    type: "article",
    publishedTime: fm.publishedDate,
    modifiedTime: fm.updatedDate ?? fm.publishedDate,
    authors: [fm.author],
  });
}

// ---------------------------------------------------------------------------
// JSON-LD builders. Render with <JsonLd data={...} /> (script type application/ld+json).
// Only describe what is visible on the page. Never fabricate authors, ratings or reviews.
// ---------------------------------------------------------------------------

export type JsonLdObject = Record<string, unknown>;

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.publisher.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.publisher.logoPath),
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function articleJsonLd(article: Article): JsonLdObject {
  const fm = article.frontmatter;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: fm.title,
    description: fm.description,
    mainEntityOfPage: absoluteUrl(article.path),
    datePublished: fm.publishedDate,
    dateModified: fm.updatedDate ?? fm.publishedDate,
    inLanguage: "en-US",
    image: (() => {
      const src = fm.featuredImage && !/\.svg(\?|$)/i.test(fm.featuredImage) ? fm.featuredImage : DEFAULT_OG_IMAGE;
      return src.startsWith("http") ? src : absoluteUrl(src);
    })(),
    author: { "@type": siteConfig.author.type, name: fm.author },
    publisher: {
      "@type": "Organization",
      name: siteConfig.publisher.name,
      logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.publisher.logoPath) },
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  /** Site path, e.g. "/mental-health-basics". */
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Only use when the same Q&A is visible on the page. */
export function faqJsonLd(faqs: ArticleFaq[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Serialize for a script tag, escaping "<" to prevent breaking out of the tag. */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
