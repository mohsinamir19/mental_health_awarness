import type { Metadata } from "next";
import { SearchClient } from "@/components/search/SearchClient";
import { Breadcrumbs, Container } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { buildSearchIndex } from "@/lib/search-index";

export const metadata: Metadata = buildMetadata({
  title: "Search the site",
  description: "Search articles, awareness months, conditions, resources, the awareness calendar and wellness activities.",
  path: "/search",
  noIndex: true,
});

export default function SearchPage() {
  const entries = buildSearchIndex();
  return (
    <Container className="py-10">
      <Breadcrumbs items={[{ name: "Search", path: "/search" }]} className="mb-4" />
      <h1 className="font-heading text-3xl font-semibold text-teal-700 md:text-4xl">Search</h1>
      <p className="mt-3 max-w-[68ch] text-ink">
        Find articles, awareness days, resources and activities. Searching happens on your device and is not stored.
      </p>
      <SearchClient entries={entries} />
    </Container>
  );
}
