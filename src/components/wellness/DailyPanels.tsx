"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { activities } from "@/data/wellness/activities";
import { dayNumber, formatKey } from "@/data/wellness/dates";
import { challenges } from "@/data/wellness/challenges";
import { btnPrimary, btnSecondary, IconTile } from "./shared";
import { useToday } from "./useToday";

/** Featured activity rotates by date, skipping the daily challenge (it has its own panel). */
const FEATURE_POOL = activities.filter((a) => a.slug !== "daily-challenge");

export default function DailyPanels() {
  const today = useToday();
  const feature = FEATURE_POOL[today ? dayNumber(today) % FEATURE_POOL.length : 0];
  const challenge = challenges[today ? dayNumber(today) % challenges.length : 0];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section aria-labelledby="featured-title" className="flex flex-col rounded-card border border-line bg-surface p-6">
        <p className="text-sm font-medium text-ink-muted">
          {today ? `Featured today, ${formatKey(today, { weekday: "long", month: "long", day: "numeric" })}` : "Featured today"}
        </p>
        <div className="mt-3 flex items-center gap-4">
          <IconTile name={feature.icon} accent />
          <h2 id="featured-title" className="font-heading text-2xl font-semibold">
            {feature.name}
          </h2>
        </div>
        <p className="mt-3 flex-1 text-ink-muted">{feature.blurb}</p>
        <div className="mt-5">
          <Link href={feature.href} className={btnPrimary}>
            Start this activity
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="challenge-preview-title" className="flex flex-col rounded-card border border-line bg-mist-100 p-6">
        <p className="text-sm font-medium text-ink-muted">Today&apos;s wellness challenge</p>
        <h2 id="challenge-preview-title" className="mt-3 font-heading text-2xl font-semibold">
          {today ? challenge.title : "A small idea for today"}
        </h2>
        <p className="mt-3 flex-1 text-ink">{today ? challenge.instructions : "Each day brings one small, optional idea."}</p>
        <div className="mt-5">
          <Link href="/mind-and-wellness/daily-challenge" className={btnSecondary}>
            See the challenge
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
