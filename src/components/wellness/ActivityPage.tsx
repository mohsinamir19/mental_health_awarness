import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getActivity, activities, type ActivitySlug } from "@/data/wellness/activities";
import { ActivityIcon, IconTile, WellnessBreadcrumbs, WellnessNote } from "./shared";

export function activityMetadata(slug: ActivitySlug): Metadata {
  const a = getActivity(slug);
  return buildMetadata({ title: a.seoTitle, description: a.seoDescription, path: a.href });
}

/** Server component: page frame for one activity. The interactive client component is passed as children. */
export function ActivityPage({ slug, children }: { slug: ActivitySlug; children: ReactNode }) {
  const a = getActivity(slug);
  const others = activities.filter((x) => x.slug !== slug);
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6 sm:px-6">
      <WellnessBreadcrumbs
        items={[
          { name: "Mind & Wellness", path: "/mind-and-wellness" },
          { name: a.name, path: a.href },
        ]}
      />
      <header className="mt-6 flex items-start gap-4">
        <IconTile name={a.icon} />
        <div>
          <h1 className="font-heading text-3xl font-semibold text-teal-700 sm:text-4xl">{a.heading}</h1>
          <p className="mt-2 max-w-prose text-ink-muted">{a.intro}</p>
          <p className="mt-1 text-sm text-ink-muted">About {a.minutes}</p>
        </div>
      </header>

      <div className="mt-8">{children}</div>

      <section aria-labelledby="about-activity" className="mt-14 max-w-prose">
        <h2 id="about-activity" className="font-heading text-2xl font-semibold">
          About this activity
        </h2>
        {a.about.map((p) => (
          <p key={p} className="mt-3 text-ink">
            {p}
          </p>
        ))}
      </section>

      <section aria-labelledby="learn-more" className="mt-10">
        <h2 id="learn-more" className="font-heading text-2xl font-semibold">
          Keep learning
        </h2>
        <ul className="mt-3 space-y-2">
          {a.related.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="font-medium text-teal-700 underline underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-activities" className="mt-10">
        <h2 id="more-activities" className="font-heading text-2xl font-semibold">
          More to try
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={o.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-teal-700 hover:bg-mist-100"
              >
                <ActivityIcon name={o.icon} className="h-4 w-4" />
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link href="/mind-and-wellness" className="text-teal-700 underline underline-offset-4">
            Back to Mind &amp; Wellness
          </Link>
        </p>
      </section>

      <WellnessNote />
    </div>
  );
}
