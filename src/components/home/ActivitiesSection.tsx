import Link from "next/link";
import { mindAndWellnessActivities } from "@/config/nav";
import { wellnessActivityIcons } from "@/lib/categories";
import { Container } from "@/components/ui/Container";
import { Icon, IconTile } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ideas = [
  { who: "Schools", what: "Classroom conversations, wellness weeks and student-led campaigns that keep help-seeking easy and normal." },
  { who: "Workplaces", what: "Manager guides, awareness-month events and clear information about support benefits." },
  { who: "Communities", what: "Faith groups, libraries and neighborhood events that bring people together without pressure." },
  { who: "Individuals", what: "Small daily habits, honest conversations with friends and learning the signs to look for." },
  { who: "Social media", what: "Sourced posts and kind language that reduce stigma instead of repeating myths." },
];

const iconFor: Record<string, string> = {
  "mood-check-in": wellnessActivityIcons["mood-check-in"],
  "mental-health-quiz": wellnessActivityIcons.quiz,
  "breathing-exercise": wellnessActivityIcons.breathing,
  "gratitude-journal": wellnessActivityIcons["gratitude-journal"],
  "daily-challenge": wellnessActivityIcons["daily-challenge"],
  "myth-vs-fact": wellnessActivityIcons["myth-vs-fact"],
  "word-search": wellnessActivityIcons["word-search"],
};

export function ActivitiesSection() {
  return (
    <section aria-labelledby="activities-title" className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          id="activities-title"
          title="Mental Health Awareness Activities"
          description="Practical ideas for raising awareness where you are, and short activities you can try yourself right now."
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {ideas.map((i) => (
                <div key={i.who} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-heading text-lg font-semibold text-teal-700">{i.who}</dt>
                  <dd className="text-ink-muted">{i.what}</dd>
                </div>
              ))}
            </dl>
            <Link href="/support-and-awareness" className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal-700 underline">
              See awareness ideas
              <Icon name="ArrowRight" size={18} />
            </Link>
          </div>
          <div className="rounded-[12px] bg-mist-100 p-6 sm:p-8">
            <h3 className="font-heading text-2xl font-semibold">Mind &amp; Wellness</h3>
            <p className="mt-2 text-ink-muted">Seven small activities. Anything you write stays on your device.</p>
            <ul className="mt-5 divide-y divide-teal-700/10">
              {mindAndWellnessActivities.map((a, idx) => {
                const key = a.href.split("/").pop() ?? "";
                return (
                  <li key={a.href}>
                    <Link href={a.href} className="flex min-h-14 items-center gap-4 rounded-lg px-2 py-2.5 text-ink hover:bg-surface">
                      <IconTile name={iconFor[key] ?? "Sprout"} tone={idx === 2 ? "accent" : "default"} className="!h-10 !w-10 bg-surface" />
                      <span>
                        <span className="block text-base font-medium text-teal-700">{a.label}</span>
                        {a.description ? <span className="block text-sm text-ink-muted">{a.description}</span> : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
