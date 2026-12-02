import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  Flag,
  Grid3x3,
  HeartHandshake,
  LifeBuoy,
  Menu,
  MessageCircle,
  NotebookPen,
  Phone,
  Scale,
  Search,
  Smile,
  Sprout,
  Users,
  Wind,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "./cn";

/** Lucide names used on the site (project.md 4.2). Add names here before using them in data files. */
const icons = {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  Flag,
  Grid3x3,
  HeartHandshake,
  LifeBuoy,
  Menu,
  MessageCircle,
  NotebookPen,
  Phone,
  Scale,
  Search,
  Smile,
  Sprout,
  Users,
  Wind,
  X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function isIconName(name: string): name is IconName {
  return name in icons;
}

interface IconProps {
  /** Lucide export name, e.g. categories[i].icon. Unknown names render nothing. */
  name: string;
  size?: number;
  className?: string;
}

/** Bare icon: stroke 1.75, currentColor, hidden from assistive tech. */
export function Icon({ name, size = 20, className }: IconProps) {
  if (!isIconName(name)) return null;
  const Cmp = icons[name];
  return <Cmp size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" className={className} />;
}

interface IconTileProps extends Omit<IconProps, "size"> {
  /** `accent` = ink on apricot. Use at most once per section. */
  tone?: "default" | "accent";
  size?: "md" | "lg";
}

/** Icon on a rounded tile: teal on mist (default) or ink on apricot (accent). */
export function IconTile({ name, tone = "default", size = "md", className }: IconTileProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg",
        size === "lg" ? "h-14 w-14" : "h-11 w-11",
        tone === "accent" ? "bg-apricot-400 text-ink" : "bg-mist-100 text-teal-700",
        className,
      )}
    >
      <Icon name={name} size={size === "lg" ? 28 : 24} />
    </span>
  );
}
