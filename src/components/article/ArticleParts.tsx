import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Article, ArticleReference, MedicalReview, TocItem } from "@/lib/types";
import { articlePublicPath } from "./paths";
import { formatDate } from "./format";

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ol className="space-y-2 text-[0.95rem] leading-snug">
      {items.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`} className="text-ink-muted underline-offset-4 hover:text-teal-700 hover:underline">
            {t.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Mobile: collapsible table of contents. */
export function TocMobile({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;
  return (
    <details className="mb-6 rounded-[12px] border border-line bg-surface p-4 lg:hidden">
      <summary className="cursor-pointer font-semibold text-teal-700">On this page</summary>
      <nav aria-label="Table of contents" className="mt-3">
        <TocList items={items} />
      </nav>
    </details>
  );
}

/** Desktop: sticky sidebar. */
export function TocDesktop({ items }: { items: TocItem[] }) {
  if (items.length < 2) return <div className="hidden lg:block" />;
  return (
    <div className="hidden lg:block">
      <nav aria-label="Table of contents" className="sticky top-24">
        <p className="mb-3 font-heading text-lg font-semibold text-teal-700">On this page</p>
        <TocList items={items} />
      </nav>
    </div>
  );
}

export function ArticleCard({ article, as: Heading = "h3" }: { article: Article; as?: "h2" | "h3" }) {
  const fm = article.frontmatter;
  return (
    <article className="rounded-[12px] border border-line bg-surface p-5 transition-colors focus-within:border-teal-700 hover:border-teal-700">
      <Heading className="font-heading text-lg font-semibold leading-snug text-teal-700">
        <Link href={articlePublicPath(article)} className="after:absolute after:inset-0">
          {fm.title}
        </Link>
      </Heading>
      <p className="mt-2 text-[0.95rem] text-ink-muted">{fm.description}</p>
      <p className="mt-3 text-sm text-ink-muted">{article.readingTime} min read</p>
    </article>
  );
}

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="mt-14">
      <h2 id="related-heading" className="mb-4 font-heading text-2xl font-semibold text-teal-700">
        Related articles
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {articles.map((a) => (
          <li key={a.path} className="relative">
            <ArticleCard article={a} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AuthorBox({ author }: { author: string }) {
  const isTeam = author === siteConfig.author.name;
  return (
    <section aria-labelledby="author-heading" className="mt-12 rounded-[12px] border border-line bg-surface p-5">
      <h2 id="author-heading" className="font-heading text-xl font-semibold text-teal-700">
        About the author
      </h2>
      <p className="mt-2 font-semibold">{author}</p>
      <p className="mt-1 text-[0.95rem] text-ink-muted">
        {isTeam
          ? "Articles are prepared by our editorial team from public sources such as NIMH, SAMHSA, CDC and WHO. The team does not provide medical care, and we do not claim clinical credentials."
          : "Written for Steady Ground. See our editorial policy for how articles are researched and updated."}{" "}
        <Link href="/authors" className="text-teal-700 underline underline-offset-4">
          Authors and contributors
        </Link>
        {" | "}
        <Link href="/editorial-policy" className="text-teal-700 underline underline-offset-4">
          Editorial policy
        </Link>
      </p>
    </section>
  );
}

/** Reviewer details appear only when status is 'reviewed' AND a name is present. Never invented. */
export function MedicalReviewBlock({ review }: { review: MedicalReview }) {
  const verified = review.status === "reviewed" && !!review.reviewerName && !!review.reviewedDate;
  return (
    <section
      aria-labelledby="review-heading"
      className="mt-8 rounded-[12px] border border-line bg-mist-100 p-5"
    >
      <h2 id="review-heading" className="font-heading text-xl font-semibold text-teal-700">
        Medical review status
      </h2>
      {verified ? (
        <p className="mt-2 text-[0.95rem]">
          Reviewed by <strong>{review.reviewerName}</strong>
          {review.reviewerCredentials ? `, ${review.reviewerCredentials}` : ""}, on{" "}
          {formatDate(review.reviewedDate!)}.
        </p>
      ) : (
        <p className="mt-2 text-[0.95rem]">
          <strong>{siteConfig.medicalReviewPendingLabel}.</strong> This article has not yet been reviewed by a
          qualified clinician.
        </p>
      )}
      <p className="mt-2 text-sm text-ink-muted">
        <Link href="/medical-review-policy" className="text-teal-700 underline underline-offset-4">
          How we handle medical review
        </Link>
      </p>
    </section>
  );
}

export function References({ references }: { references: ArticleReference[] }) {
  if (references.length === 0) return null;
  return (
    <section aria-labelledby="refs-heading" className="mt-12">
      <h2 id="refs-heading" className="mb-3 font-heading text-2xl font-semibold text-teal-700">
        References and sources
      </h2>
      <ol className="list-decimal space-y-3 pl-6 text-[0.95rem] marker:text-teal-700">
        {references.map((r) => (
          <li key={r.url}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline underline-offset-4"
            >
              {r.title}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {(r.publisher || r.year) && (
              <span className="text-ink-muted">
                {" "}
                {[r.publisher, r.year].filter(Boolean).join(", ")}
              </span>
            )}
            {r.accessed && <span className="text-ink-muted">. Checked {formatDate(r.accessed)}.</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function EducationalDisclaimer() {
  return (
    <aside aria-label="Educational disclaimer" className="mt-10 border-t border-line pt-6 text-sm text-ink-muted">
      <p>
        This article is for general education only. It is not medical advice and does not diagnose, treat or
        prevent any condition. For personal guidance, talk with a licensed health professional.{" "}
        <Link href="/medical-disclaimer" className="text-teal-700 underline underline-offset-4">
          Read the full medical disclaimer
        </Link>
        .
      </p>
    </aside>
  );
}

export function SupportBlock() {
  const c = siteConfig.crisis;
  return (
    <aside
      aria-labelledby="support-heading"
      className="mt-8 rounded-[12px] border-2 border-apricot-400 bg-surface p-5"
    >
      <h2 id="support-heading" className="font-heading text-xl font-semibold text-teal-700">
        Need support now?
      </h2>
      <p className="mt-2 text-[0.95rem]">{c.summary}</p>
      <p className="mt-3 flex flex-wrap gap-3 text-[0.95rem]">
        <a href={c.callHref} className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">
          Call {c.phone}
        </a>
        <a href={c.smsHref} className="rounded-lg border border-teal-700 px-4 py-2 font-semibold text-teal-700">
          Text {c.phone}
        </a>
        <Link
          href="/mental-health-resources"
          className="px-2 py-2 text-teal-700 underline underline-offset-4"
        >
          More resources
        </Link>
      </p>
    </aside>
  );
}
