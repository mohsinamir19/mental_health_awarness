import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { articleMetadata } from "@/components/article/meta";
import { getArticle, getPublishedArticles } from "@/lib/content";

export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getPublishedArticles("mental-health-resources").map((a) => ({ slug: a.frontmatter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const article = getArticle("mental-health-resources", (await params).slug);
  return article ? articleMetadata(article) : {};
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const article = getArticle("mental-health-resources", (await params).slug);
  if (!article) notFound();
  return <ArticleLayout article={article} />;
}
