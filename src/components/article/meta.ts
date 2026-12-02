import type { Metadata } from "next";
import { buildArticleMetadata } from "@/lib/seo";
import type { Article } from "@/lib/types";
import { articlePublicPath } from "./paths";

/** buildArticleMetadata, with canonical/og:url pointed at the public URL (matters for the pillar). */
export function articleMetadata(article: Article): Metadata {
  const publicPath = articlePublicPath(article);
  if (publicPath === article.path) return buildArticleMetadata(article);
  return buildArticleMetadata({ ...article, path: publicPath });
}
