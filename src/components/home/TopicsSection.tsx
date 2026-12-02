import Link from "next/link";
import { categories } from "@/lib/categories";
import { Container } from "@/components/ui/Container";
import { Icon, IconTile } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Ruled list of categories rather than a grid of identical cards. */
export function TopicsSection() {
  return (
    <section aria-labelledby="topics-title" className="py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <SectionHeading
            id="topics-title"
            title="Explore Mental Health Topics"
            description="Start with the basics, follow an awareness month, or look up a condition. Every page is written in plain language and sourced to health authorities."
          />
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={c.path} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-5 hover:bg-mist-100/50 sm:px-3">
                <IconTile name={c.icon} />
                <span>
                  <span className="block font-heading text-xl font-semibold text-teal-700 group-hover:underline">{c.title}</span>
                  <span className="mt-1 block text-base text-ink-muted">{c.description}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
                  <span className="sr-only sm:not-sr-only">Explore</span>
                  <Icon name="ArrowRight" size={18} className="transition-transform group-hover:translate-x-0.5" />
                  <span className="sr-only">{c.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
