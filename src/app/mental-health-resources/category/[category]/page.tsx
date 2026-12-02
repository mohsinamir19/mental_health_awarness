import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceCard } from "@/components/resources/ResourceCard";
import {
  RESOURCE_CATEGORY_BLURB,
  RESOURCE_CATEGORY_LABEL,
  RESOURCE_CATEGORY_ORDER,
  isResourceCategory,
} from "@/components/resources/meta";
import { Breadcrumbs, Container, CrisisBanner } from "@/components/ui";
import { getResources } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Params = { category: string };

export function generateStaticParams(): Params[] {
  const resources = getResources();
  return RESOURCE_CATEGORY_ORDER.filter((c) => resources.some((r) => r.category === c)).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  if (!isResourceCategory(category)) return {};
  return buildMetadata({
    title: RESOURCE_CATEGORY_LABEL[category],
    description: RESOURCE_CATEGORY_BLURB[category],
    path: `/mental-health-resources/category/${category}`,
  });
}

export default async function ResourceCategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  if (!isResourceCategory(category)) notFound();
  const items = getResources().filter((r) => r.category === category);
  if (items.length === 0) notFound();

  return (
    <Container className="py-10">
      <Breadcrumbs
        items={[
          { name: "Resources", path: "/mental-health-resources" },
          { name: RESOURCE_CATEGORY_LABEL[category], path: `/mental-health-resources/category/${category}` },
        ]}
        className="mb-4"
      />
      <h1 className="font-heading text-4xl">{RESOURCE_CATEGORY_LABEL[category]}</h1>
      <p className="mt-3 max-w-prose text-lg">{RESOURCE_CATEGORY_BLURB[category]}</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => (
          <ResourceCard key={r.slug} resource={r} as="h2" />
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/mental-health-resources" className="text-teal-700 underline">
          All resources
        </Link>
      </p>
      <CrisisBanner variant="compact" className="mt-8" />
    </Container>
  );
}
