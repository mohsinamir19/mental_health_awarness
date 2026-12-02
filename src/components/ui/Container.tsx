import type { ElementType, ReactNode } from "react";
import { cn } from "./cn";

interface ContainerProps {
  as?: ElementType;
  /** wide = site grid (1200px), prose = reading column (68ch). */
  size?: "wide" | "prose";
  className?: string;
  children: ReactNode;
}

export function Container({ as: Tag = "div", size = "wide", className, children }: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full px-5 sm:px-8", size === "wide" ? "max-w-[1200px]" : "max-w-[calc(68ch+4rem)]", className)}>
      {children}
    </Tag>
  );
}
