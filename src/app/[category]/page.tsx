import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article/ArticleParts";
import { ARTICLE_ROUTE_CATEGORIES } from "@/components/article/paths";
import { SimpleBreadcrumbs } from "@/components/article/SimpleBreadcrumbs";
import { JsonLd } from "@/components/article/JsonLd";
import { getCategory } from "@/lib/categories";
import { getPublishedArticles } from "@/lib/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import type { CategorySlug } from "@/lib/types";

export const dynamicParams = false;

type Params = { category: string };

/** Excludes mind-and-wellness, mental-health-resources and awareness-calendar (fixed routes owned elsewhere). */
export function generateStaticParams(): Params[] {
  return ARTICLE_ROUTE_CATEGORIES.map((category) => ({ category }));
}

/** Meta descriptions (120-155 chars) for category hubs; the shorter card blurbs live in categories.ts. */
const SEO_DESCRIPTION: Record<string, string> = {
  "mental-health-basics":
    "Plain-language mental health basics: what mental health is, how it differs from mental illness, common myths and facts, and where to learn more.",
  "awareness-months":
    "Mental health awareness months, weeks and days explained, with sourced dates, who organizes them and ways to take part throughout the year.",
  "mental-health-conditions":
    "Educational overviews of common mental health conditions: signs, possible causes and how to find support. Not a diagnosis or medical advice.",
  "support-and-awareness":
    "Practical guides to supporting others, reducing stigma and raising mental health awareness at home, at work, in schools and in your community.",
  "mental-health-by-audience":
    "Mental health information for specific groups such as students, workers, parents and veterans, with sourced guidance and where to find support.",
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const cat = getCategory((await params).category);
  if (!cat) return {};
  return buildMetadata({ title: cat.title, description: SEO_DESCRIPTION[cat.slug] ?? cat.description, path: cat.path });
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat || !(ARTICLE_ROUTE_CATEGORIES as readonly string[]).includes(category)) notFound();

  const articles = getPublishedArticles(category as CategorySlug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: cat.title, path: cat.path },
  ];

  // Group by template when more than one kind exists; otherwise a single flat list.
  const groups = new Map<string, typeof articles>();
  for (const a of articles) {
    const key = a.frontmatter.template ?? "standard";
    groups.set(key, [...(groups.get(key) ?? []), a]);
  }
  const labels: Record<string, string> = {
    standard: "Articles",
    "awareness-month": "Awareness months",
    condition: "Conditions",
    resource: "Guides and resources",
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <SimpleBreadcrumbs items={crumbs} />
      <header className="mt-6 max-w-[68ch]">
        <h1 className="font-heading text-3xl font-semibold text-teal-700 md:text-4xl">{cat.title}</h1>
        <p className="mt-3 text-lg">{cat.description}</p>
      </header>

      {articles.length === 0 ? (
        <p className="mt-10 max-w-[68ch] rounded-[12px] border border-line bg-mist-100 p-5">
          Articles in this category are being added. Please check back soon.
        </p>
      ) : (
        [...groups.entries()].map(([key, list]) => (
          <section key={key} className="mt-10" aria-labelledby={`g-${key}`}>
            {groups.size > 1 && (
              <h2 id={`g-${key}`} className="mb-4 font-heading text-2xl font-semibold text-teal-700">
                {labels[key] ?? key}
              </h2>
            )}
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((a) => (
                <li key={a.path} className="relative">
                  <ArticleCard article={a} as={groups.size > 1 ? "h3" : "h2"} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
