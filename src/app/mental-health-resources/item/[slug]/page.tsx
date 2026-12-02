import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RESOURCE_CATEGORY_LABEL, resourcePath } from "@/components/resources/meta";
import { Breadcrumbs, Container, CrisisBanner } from "@/components/ui";
import { getResources } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Params = { slug: string };

function downloads() {
  return getResources().filter((r) => r.linkType === "download");
}

export function generateStaticParams(): Params[] {
  return downloads().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = downloads().find((x) => x.slug === slug);
  if (!r) return {};
  return buildMetadata({
    title: r.title,
    description: r.description,
    path: resourcePath(r),
    image: r.previewImage,
    imageAlt: r.previewImageAlt,
  });
}

export default async function ResourceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = downloads().find((x) => x.slug === slug);
  if (!r) notFound();

  return (
    <Container className="py-10">
      <Breadcrumbs
        items={[
          { name: "Resources", path: "/mental-health-resources" },
          { name: RESOURCE_CATEGORY_LABEL[r.category], path: `/mental-health-resources/category/${r.category}` },
          { name: r.title, path: resourcePath(r) },
        ]}
        className="mb-4"
      />
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="rounded-card border border-line bg-mist-100 p-4">
          {r.previewImage ? (
            <Image
              src={r.previewImage}
              alt={r.previewImageAlt ?? r.title}
              width={850}
              height={1100}
              unoptimized
              className="mx-auto h-auto w-full max-w-md"
              priority
            />
          ) : null}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{RESOURCE_CATEGORY_LABEL[r.category]}</p>
          <h1 className="mt-1 font-heading text-4xl">{r.title}</h1>
          <p className="mt-3 text-lg">{r.description}</p>
          <p className="mt-4">
            <a
              href={r.url}
              download
              className="inline-flex min-h-11 items-center rounded-lg bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-ink"
            >
              Download SVG
            </a>
          </p>
          <h2 className="mt-8 font-heading text-xl">Printing tips</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>The file is a vector SVG sized 8.5 by 11 inches (US Letter). Open it in a browser and print, or import it into a design or office tool.</li>
            <li>Choose &ldquo;fit to page&rdquo; and turn on background graphics for the full color design.</li>
            <li>Check that local support details, if you add any, are current.</li>
          </ul>
          <h2 className="mt-6 font-heading text-xl">License</h2>
          <p className="mt-2">{r.license}</p>
          <p className="mt-6 text-sm text-ink-muted">
            This material is educational and is not a substitute for professional care.
          </p>
          <p className="mt-6">
            <Link href="/mental-health-resources" className="text-teal-700 underline">
              Back to all resources
            </Link>
          </p>
        </div>
      </div>
      <CrisisBanner variant="compact" className="mt-10" />
    </Container>
  );
}
