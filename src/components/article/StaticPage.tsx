import type { ReactNode } from "react";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { SimpleBreadcrumbs } from "./SimpleBreadcrumbs";
import { formatDate } from "./format";

interface StaticPageProps {
  title: string;
  path: string;
  intro?: string;
  /** ISO date shown as "Last updated". */
  updated?: string;
  /** e.g. "Draft for legal review". */
  draftLabel?: string;
  children: ReactNode;
}

/** Shared shell for About, policies and legal pages. */
export function StaticPage({ title, path, intro, updated, draftLabel, children }: StaticPageProps) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <SimpleBreadcrumbs items={crumbs} />
      <header className="mt-6 max-w-[68ch]">
        <h1 className="font-heading text-3xl font-semibold text-teal-700 md:text-4xl">{title}</h1>
        {draftLabel && (
          <p className="mt-3 inline-block rounded-lg border border-apricot-500 bg-surface px-3 py-1 text-sm font-semibold">
            {draftLabel}
          </p>
        )}
        {intro && <p className="mt-4 text-lg">{intro}</p>}
        {updated && (
          <p className="mt-3 text-sm text-ink-muted">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
        )}
      </header>
      <div className="mt-6 max-w-[68ch] text-[18px] leading-[1.65] [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-teal-700 [&_li]:pl-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_p]:my-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </div>
  );
}
