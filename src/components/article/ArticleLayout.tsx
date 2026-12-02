import Image from "next/image";
import GithubSlugger from "github-slugger";
import { getCategory } from "@/lib/categories";
import { getRelatedArticles, extractHeadings } from "@/lib/content";
import { ArticleBody } from "@/lib/mdx";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, faqJsonLd, type BreadcrumbItem } from "@/lib/seo";
import type { Article } from "@/lib/types";
import {
  AuthorBox,
  EducationalDisclaimer,
  MedicalReviewBlock,
  References,
  RelatedArticles,
  SupportBlock,
  TocDesktop,
  TocMobile,
} from "./ArticleParts";
import { parseFaqSection } from "./faq";
import { formatDate } from "./format";
import { JsonLd } from "./JsonLd";
import { articlePublicPath, isResourceGuide } from "./paths";
import { SimpleBreadcrumbs } from "./SimpleBreadcrumbs";

/**
 * TOC ids must equal the ids rehype-slug generates. rehype-slug uses one github-slugger instance per
 * document across ALL headings (h1-h6, in order), so duplicates get -1, -2 suffixes. Run the same slugger
 * over every h2/h3 heading, then keep the h2 entries.
 */
function buildToc(source: string) {
  const slugger = new GithubSlugger();
  const all = extractHeadings(source, true).map((h) => ({ ...h, id: slugger.slug(h.text) }));
  return all.filter((h) => h.level === 2);
}

/** Article page template (prompt.txt section 10). Server component. */
export function ArticleLayout({ article }: { article: Article }) {
  const fm = article.frontmatter;
  const category = getCategory(fm.category);
  const publicPath = articlePublicPath(article);
  const toc = buildToc(article.content);
  const related = getRelatedArticles(article);
  const faqs = parseFaqSection(article.content);

  const crumbs: BreadcrumbItem[] = [
    { name: "Home", path: "/" },
    ...(isResourceGuide(article)
      ? [
          { name: "Resources", path: "/mental-health-resources" },
          { name: "Guides", path: "/mental-health-resources#guides-heading" },
        ]
      : category
        ? [{ name: category.title, path: category.path }]
        : []),
    { name: fm.title, path: publicPath },
  ];

  const ld = [
    { ...articleJsonLd(article), mainEntityOfPage: absoluteUrl(publicPath) },
    breadcrumbJsonLd(crumbs),
    ...(faqs.length > 0 ? [faqJsonLd(faqs)] : []),
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={ld} />
      <SimpleBreadcrumbs items={crumbs} />

      <header className="mt-6 max-w-[68ch]">
        {category && (
          <p className="text-sm font-semibold uppercase tracking-wide text-ink-muted">{category.title}</p>
        )}
        <h1 className="mt-2 font-heading text-3xl font-semibold leading-tight text-teal-700 md:text-4xl">
          {fm.title}
        </h1>
        <p className="mt-4 text-lg text-ink">{fm.description}</p>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
          <span>By {fm.author}</span>
          <span>
            Published <time dateTime={fm.publishedDate}>{formatDate(fm.publishedDate)}</time>
          </span>
          {fm.updatedDate && (
            <span>
              Updated <time dateTime={fm.updatedDate}>{formatDate(fm.updatedDate)}</time>
            </span>
          )}
          <span>{article.readingTime} min read</span>
        </p>
      </header>

      {fm.featuredImage && (
        <figure className="mt-8 max-w-3xl">
          <Image
            src={fm.featuredImage}
            alt={fm.featuredImageAlt ?? ""}
            width={1200}
            height={630}
            priority
            sizes="(min-width: 1024px) 768px, 100vw"
            className="h-auto w-full rounded-[12px]"
          />
        </figure>
      )}

      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,68ch)_16rem] lg:justify-between lg:gap-12">
        <div className="min-w-0">
          <TocMobile items={toc} />
          <ArticleBody source={article.content} />
          <RelatedArticles articles={related} />
          <AuthorBox author={fm.author} />
          <MedicalReviewBlock review={fm.medicalReview} />
          <References references={fm.references} />
          <SupportBlock />
          <EducationalDisclaimer />
        </div>
        <TocDesktop items={toc} />
      </div>
    </div>
  );
}
