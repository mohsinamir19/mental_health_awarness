import Link from "next/link";
import type { Article } from "@/lib/types";
import { getCategory } from "@/lib/categories";
import { CategoryArt } from "@/components/illustrations/CategoryArt";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/components/ui/cn";
import { formatDate } from "./calendar-utils";
import { ArticleImage } from "./ArticleImage";

interface ArticleCardProps {
  article: Article;
  /** Large variant for the lead story. */
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const fm = article.frontmatter;
  const category = getCategory(fm.category);
  const art = <CategoryArt category={fm.category} />;
  const stamp = fm.updatedDate ?? fm.publishedDate;
  return (
    <article className={cn("group flex flex-col", featured && "lg:h-full")}>
      <Link href={article.path} className="block">
        <div className={cn("relative overflow-hidden rounded-[12px] bg-mist-100 text-teal-700", featured ? "aspect-[16/10]" : "aspect-[16/9]")}>
          {fm.featuredImage ? (
            <ArticleImage src={fm.featuredImage} alt={fm.featuredImageAlt ?? ""} sizes="(min-width: 1024px) 50vw, 100vw" fallback={art} />
          ) : (
            art
          )}
        </div>
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
        {category ? <Tag>{category.title}</Tag> : null}
        <span>
          {fm.updatedDate ? "Updated " : ""}
          <time dateTime={stamp}>{formatDate(stamp)}</time>
        </span>
        <span>{article.readingTime} min read</span>
      </div>
      <h3 className={cn("mt-3 font-heading font-semibold", featured ? "text-3xl" : "text-xl")}>
        <Link href={article.path} className="text-teal-700 hover:underline">
          {fm.title}
        </Link>
      </h3>
      <p className="mt-2 text-base text-ink-muted">{fm.description}</p>
      <Link href={article.path} className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal-700 underline">
        Read more<span className="sr-only">: {fm.title}</span>
        <Icon name="ArrowRight" size={18} />
      </Link>
    </article>
  );
}
