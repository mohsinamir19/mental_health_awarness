import { CircleHelp, Flag, Grid3x3, NotebookPen, Scale, Smile, Wind, type LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";
import type { Activity } from "@/data/wellness/activities";

/** Shared class strings (own copy so this feature does not depend on src/components/ui). */
export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-apricot-400 px-6 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-apricot-500 disabled:cursor-not-allowed disabled:opacity-50";
export const btnSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-teal-700 bg-surface px-5 py-2.5 text-base font-semibold text-teal-700 transition-colors hover:bg-mist-100 disabled:cursor-not-allowed disabled:opacity-50";
export const btnQuiet =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-base font-medium text-teal-700 underline-offset-4 hover:underline disabled:opacity-50";
export const cardBox = "rounded-card border border-line bg-surface p-5 sm:p-6";
export const fieldBox =
  "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-teal-700";

const icons: Record<Activity["icon"], LucideIcon> = {
  Smile,
  CircleHelp,
  Wind,
  NotebookPen,
  Flag,
  Scale,
  Grid3x3,
};

export function ActivityIcon({ name, className = "h-6 w-6" }: { name: Activity["icon"]; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}

/** Icon on a mist tile. */
export function IconTile({ name, accent = false }: { name: Activity["icon"]; accent?: boolean }) {
  return (
    <span
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
        accent ? "bg-apricot-400 text-ink" : "bg-mist-100 text-teal-700"
      }`}
    >
      <ActivityIcon name={name} />
    </span>
  );
}

export function WellnessNote() {
  return (
    <aside
      aria-label="Important note"
      className="mt-10 rounded-card border border-line bg-mist-100 px-5 py-4 text-sm leading-relaxed text-ink"
    >
      <p>
        <strong className="font-semibold text-teal-700">An educational activity, not a diagnosis or treatment.</strong>{" "}
        It cannot replace advice from a health professional. If you are in crisis or thinking about suicide, call or text{" "}
        <a href="tel:988" className="font-semibold text-teal-700 underline underline-offset-2">
          988
        </a>{" "}
        (US, free, 24/7). If there is immediate danger, call 911.
      </p>
    </aside>
  );
}

export interface Crumb {
  name: string;
  path: string;
}

/** Thin wrapper over the shared Breadcrumbs (adds Home and JSON-LD). */
export function WellnessBreadcrumbs({ items }: { items: Crumb[] }) {
  return <Breadcrumbs items={items} />;
}
