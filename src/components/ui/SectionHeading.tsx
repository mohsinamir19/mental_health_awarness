import type { ReactNode } from "react";
import { cn } from "./cn";

interface SectionHeadingProps {
  id?: string;
  title: string;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Right-aligned slot, e.g. a "View all" link. */
  action?: ReactNode;
}

export function SectionHeading({ id, title, description, as: Tag = "h2", className, action }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-4", className)}>
      <div className="max-w-2xl">
        <Tag id={id} className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </Tag>
        {description ? <p className="mt-3 text-ink-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
