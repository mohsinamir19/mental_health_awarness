import type { ReactNode } from "react";
import { cn } from "./cn";

interface TagProps {
  children: ReactNode;
  tone?: "mist" | "outline" | "accent";
  className?: string;
}

export function Tag({ children, tone = "mist", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-sm font-medium leading-none",
        tone === "mist" && "bg-mist-100 text-teal-700",
        tone === "outline" && "border border-line text-ink-muted",
        tone === "accent" && "bg-apricot-400 text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
