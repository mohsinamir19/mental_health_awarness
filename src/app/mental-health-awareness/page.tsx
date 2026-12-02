import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { articleMetadata } from "@/components/article/meta";
import { isPillar } from "@/components/article/paths";
import { getArticleBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

/** Pillar page: canonical home of the 'mental-health-awareness' article (canonical /mental-health-awareness/). */
function loadPillar() {
  const a = getArticleBySlug("mental-health-awareness");
  return a && isPillar(a) ? a : null;
}

export function generateMetadata(): Metadata {
  const a = loadPillar();
  if (!a) {
    return buildMetadata({
      title: "Mental Health Awareness",
      description: "A plain-language guide to mental health awareness. Coming soon.",
      path: "/mental-health-awareness",
      noIndex: true,
    });
  }
  return articleMetadata(a);
}

export default function PillarPage() {
  const article = loadPillar();
  if (!article) notFound();
  return <ArticleLayout article={article} />;
}
