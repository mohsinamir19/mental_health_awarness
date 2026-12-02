import Link from "next/link";
import { getPublishedArticles } from "@/lib/content";
import { getCategory } from "@/lib/categories";
import type { Article, CategorySlug } from "@/lib/types";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "./ArticleCard";
import { formatDate } from "./calendar-utils";

function LinkList({ slug, title, intro, articles }: { slug: CategorySlug; title: string; intro: string; articles: Article[] }) {
  const cat = getCategory(slug);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
      <div className="lg:pt-1">
        <SectionHeading as="h2" title={title} description={intro} />
        {cat ? (
          <Link href={cat.path} className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal-700 underline">
            All of {cat.title}
            <Icon name="ArrowRight" size={18} />
          </Link>
        ) : null}
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {articles.map((a) => (
          <li key={a.path}>
            <Link href={a.path} className="group block py-4">
              <span className="block font-heading text-lg font-semibold text-teal-700 group-hover:underline">{a.frontmatter.title}</span>
              <span className="mt-1 block text-base text-ink-muted">{a.frontmatter.description}</span>
              <span className="mt-1 block text-sm text-ink-muted">
                {a.readingTime} min read, updated{" "}
                <time dateTime={a.frontmatter.updatedDate ?? a.frontmatter.publishedDate}>
                  {formatDate(a.frontmatter.updatedDate ?? a.frontmatter.publishedDate)}
                </time>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sections 5 and 6: beginner articles and condition overviews. Renders only what exists. */
export function UnderstandingAndConditions() {
  const basics = getPublishedArticles("mental-health-basics").slice(0, 3);
  const conditions = getPublishedArticles("mental-health-conditions").slice(0, 3);
  if (basics.length === 0 && conditions.length === 0) return null;
  return (
    <section aria-label="Understanding mental health and common conditions" className="py-16 lg:py-24">
      <Container className="flex flex-col gap-14 lg:gap-20">
        {basics.length > 0 ? (
          <LinkList
            slug="mental-health-basics"
            title="Understanding Mental Health"
            intro="Start here if the terms are new. Plain-language explainers on what mental health is and why awareness matters."
            articles={basics}
          />
        ) : null}
        {conditions.length > 0 ? (
          <LinkList
            slug="mental-health-conditions"
            title="Common Mental Health Conditions"
            intro="Educational overviews of signs, causes and ways to find support. Not a way to diagnose yourself or others."
            articles={conditions}
          />
        ) : null}
      </Container>
    </section>
  );
}

/** Section 8: latest published articles. Renders nothing when there are none. */
export function FeaturedArticles() {
  const articles = getPublishedArticles().slice(0, 5);
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;
  return (
    <section aria-labelledby="featured-title" className="bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading id="featured-title" title="Featured Educational Articles" description="Recently published and updated guides." />
        <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[1.3fr_1fr]">
          <ArticleCard article={lead} featured />
          {others.length > 0 ? (
            <div className="flex flex-col gap-10">
              {others.slice(0, 2).map((a) => (
                <ArticleCard key={a.path} article={a} />
              ))}
            </div>
          ) : null}
        </div>
        {others.length > 2 ? (
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {others.slice(2).map((a) => (
              <ArticleCard key={a.path} article={a} />
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
