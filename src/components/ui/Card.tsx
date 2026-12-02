import type { ElementType, ReactNode } from "react";
import { cn } from "./cn";

interface CardProps {
  as?: ElementType;
  /** surface = white; mist = soft section tone; flat = no fill, hairline only. */
  tone?: "surface" | "mist" | "flat";
  className?: string;
  children: ReactNode;
}

const tones = {
  surface: "bg-surface border border-line",
  mist: "bg-mist-100",
  flat: "border border-line",
};

/** 12px radius, hairline, no shadow stack. Never nest cards. */
export function Card({ as: Tag = "div", tone = "surface", className, children }: CardProps) {
  return <Tag className={cn("rounded-[12px] p-6", tones[tone], className)}>{children}</Tag>;
}
