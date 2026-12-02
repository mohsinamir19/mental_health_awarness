import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { activities } from "@/data/wellness/activities";
import DailyPanels from "@/components/wellness/DailyPanels";
import { btnPrimary, IconTile, WellnessBreadcrumbs, WellnessNote } from "@/components/wellness/shared";

export const metadata = buildMetadata({
  title: "Mind & Wellness: Free Mental Health Activities",
  description:
    "Seven free, private mental health activities: mood check-in, quiz, guided breathing, gratitude journal, daily challenge, myth vs fact and word search.",
  path: "/mind-and-wellness",
});

const EXPLORE = [
  { href: "/mental-health-awareness", label: "Mental health awareness", text: "What awareness means and why it matters." },
  { href: "/mental-health-basics/what-is-mental-health", label: "What is mental health?", text: "A plain-language starting point." },
  {
    href: "/mental-health-basics/mental-health-myths-and-facts",
    label: "Myths and facts",
    text: "The long version of the myth vs fact game.",
  },
  {
    href: "/support-and-awareness/mental-health-awareness-activities",
    label: "Awareness activities",
    text: "Ideas for schools, workplaces and communities.",
  },
];

export default function MindAndWellnessPage() {
  return (
    <div>
      <section className="border-b border-line bg-mist-100">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:py-16">
          <div>
            <WellnessBreadcrumbs items={[{ name: "Mind & Wellness", path: "/mind-and-wellness" }]} />
            <h1 className="mt-5 font-heading text-4xl font-semibold text-teal-700 sm:text-5xl">Mind &amp; Wellness</h1>
            <p className="mt-4 max-w-prose text-lg text-ink">
              A quiet corner for learning about mental health and checking in with yourself. Seven short activities, each one
              free, private and ready in a minute.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/mind-and-wellness/mood-check-in" className={btnPrimary}>
                Start with a mood check-in
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href="#activities"
                className="inline-flex min-h-11 items-center px-3 font-semibold text-teal-700 underline underline-offset-4"
              >
                Browse all activities
              </a>
            </div>
          </div>
          {/* Decorative breathing-circle motif: concentric rings, no gradient. */}
          <div aria-hidden="true" className="hidden h-52 w-52 items-center justify-center rounded-full border border-teal-700/30 md:flex">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-teal-700/40 bg-surface/60">
              <div className="h-20 w-20 rounded-full bg-apricot-400" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl space-y-14 px-4 py-12 sm:px-6">
        <section aria-labelledby="intro-title" className="max-w-prose">
          <h2 id="intro-title" className="font-heading text-2xl font-semibold">
            What this is, and what it is not
          </h2>
          <p className="mt-3">
            These activities are here to make mental health easier to understand and to give you a few gentle ways to pause.
            You can learn something, notice how you feel, or just take a short break.
          </p>
          <p className="mt-3">
            Nothing here is a test of your mental health, and none of it replaces professional care. Anything you write is
            saved only in your own browser. There are no accounts and nothing is sent anywhere.
          </p>
        </section>

        <DailyPanels />

        <section id="activities" aria-labelledby="activities-title" style={{ scrollMarginTop: "1rem" }}>
          <h2 id="activities-title" className="font-heading text-2xl font-semibold sm:text-3xl">
            All seven activities
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <li key={a.slug} className="flex flex-col rounded-card border border-line bg-surface p-5">
                <IconTile name={a.icon} />
                <h3 className="mt-4 font-heading text-xl font-semibold">{a.name}</h3>
                <p className="mt-2 flex-1 text-ink-muted">{a.blurb}</p>
                <p className="mt-3 text-sm text-ink-muted">About {a.minutes}</p>
                <Link
                  href={a.href}
                  className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-apricot-400 px-5 py-2 font-semibold text-ink hover:bg-apricot-500"
                >
                  Start activity
                  <span className="sr-only">: {a.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="explore-title">
          <h2 id="explore-title" className="font-heading text-2xl font-semibold sm:text-3xl">
            Explore and keep learning
          </h2>
          <p className="mt-2 max-w-prose text-ink-muted">
            Try a different activity each visit, or read more about the ideas behind them.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {EXPLORE.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  className="block rounded-card border border-line bg-surface p-4 hover:bg-mist-100"
                >
                  <span className="font-semibold text-teal-700 underline underline-offset-4">{e.label}</span>
                  <span className="mt-1 block text-ink-muted">{e.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <WellnessNote />
      </div>
    </div>
  );
}
