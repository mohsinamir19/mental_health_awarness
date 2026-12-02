import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ResourceBrowser } from "@/components/resources/ResourceBrowser";
import { ResourceCard } from "@/components/resources/ResourceCard";
import { RESOURCE_CATEGORY_LABEL, RESOURCE_CATEGORY_ORDER } from "@/components/resources/meta";
import { Breadcrumbs, Container, CrisisBanner } from "@/components/ui";
import { getPublishedArticles, getResources } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mental Health Resources",
  description:
    "Free printable awareness posters and checklists, plus links to trusted mental health organizations such as 988, NIMH, SAMHSA and NAMI.",
  path: "/mental-health-resources",
});

export default function ResourcesPage() {
  const resources = getResources();
  const articles = getPublishedArticles("mental-health-resources");
  const present = RESOURCE_CATEGORY_ORDER.filter((c) => resources.some((r) => r.category === c));

  return (
    <Container className="py-10">
      <Breadcrumbs items={[{ name: "Resources", path: "/mental-health-resources" }]} className="mb-4" />
      <h1 className="font-heading text-4xl">Mental Health Resources</h1>
      <p className="mt-3 max-w-prose text-lg">
        Printables we made ourselves and links to trusted organizations. Our posters and checklists are original and free
        to print and share. External links go to the organization&rsquo;s own site, and we do not control their content.
      </p>

      <nav aria-label="Resource categories" className="mt-6 flex flex-wrap gap-2">
        {present.map((c) => (
          <Link
            key={c}
            href={`/mental-health-resources/category/${c}`}
            className="inline-flex min-h-11 items-center rounded-full border border-teal-700 bg-surface px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-mist-100"
          >
            {RESOURCE_CATEGORY_LABEL[c]}
          </Link>
        ))}
      </nav>

      <div className="mt-8">
        <Suspense
          fallback={
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {resources.map((r) => (
                <ResourceCard key={r.slug} resource={r} as="h2" />
              ))}
            </ul>
          }
        >
          <ResourceBrowser resources={resources} />
        </Suspense>
      </div>

      {articles.length > 0 ? (
        <section aria-labelledby="guides-heading" className="mt-12">
          <h2 id="guides-heading" className="font-heading text-2xl">
            Guides
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {articles.map((a) => (
              <li key={a.frontmatter.slug} className="rounded-card border border-line bg-surface p-5">
                <h3 className="font-heading text-xl text-teal-700">
                  <Link href={a.path} className="hover:underline">
                    {a.frontmatter.title}
                  </Link>
                </h3>
                <p className="mt-1">{a.frontmatter.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="about-lib" className="mt-12 rounded-card bg-mist-100 p-6">
        <h2 id="about-lib" className="font-heading text-xl">
          About this library
        </h2>
        <p className="mt-2">
          We only publish materials that are original, licensed or otherwise authorized for distribution. School,
          workplace and social media materials will appear here as they are created.
        </p>
      </section>

      <CrisisBanner className="mt-10" />
    </Container>
  );
}
