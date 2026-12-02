import Link from "next/link";
import { searchHref } from "@/config/nav";
import { Icon } from "./Icon";
import { cn } from "./cn";

export function SearchButton({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <Link
      href={searchHref}
      aria-label="Search the site"
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-lg",
        onDark ? "text-paper hover:bg-white/10" : "text-teal-700 hover:bg-mist-100",
        className,
      )}
    >
      <Icon name="Search" size={22} />
    </Link>
  );
}
