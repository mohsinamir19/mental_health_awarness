import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { articleMetadata } from "@/components/article/meta";
import { ARTICLE_ROUTE_CATEGORIES, isPillar } from "@/components/article/paths";
import { getAllArticleParams, getArticle } from "@/lib/content";

export const dynamicParams = false;

type Params = { category: string; slug: string };

/**
 * Pillar decision: the pillar article is served ONLY at /mental-health-awareness.
 * It is excluded here, so /mental-health-basics/mental-health-awareness is a 404 (not a duplicate indexable URL).
 */
export function generateStaticParams(): Params[] {
  return getAllArticleParams().filter((p) => {
    if (!ARTICLE_ROUTE_CATEGORIES.includes(p.category)) return false;
    const a = getArticle(p.category, p.slug);
    return a ? !isPillar(a) : false;
  });
}

function load({ category, slug }: Params) {
  if (!(ARTICLE_ROUTE_CATEGORIES as readonly string[]).includes(category)) return null;
  const article = getArticle(category, slug);
  return article && !isPillar(article) ? article : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const article = load(await params);
  return article ? articleMetadata(article) : {};
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const article = load(await params);
  if (!article) notFound();
  return <ArticleLayout article={article} />;
}
