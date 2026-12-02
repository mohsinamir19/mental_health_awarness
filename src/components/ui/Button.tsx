import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "ghost";

/** Primary = apricot fill + ink text (7.1:1). Secondary = teal outline. Ghost = text link style. */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold leading-none transition-colors duration-150";
const variants: Record<Variant, string> = {
  primary: "bg-apricot-400 text-ink hover:bg-apricot-500",
  secondary: "border border-teal-700 text-teal-700 hover:bg-mist-100",
  ghost: "px-3 text-teal-700 underline hover:bg-mist-100",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClasses(variant), "disabled:cursor-not-allowed disabled:opacity-50", className)}
      {...rest}
    />
  );
}

interface LinkButtonProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  external?: boolean;
}

export function LinkButton({ href, variant = "primary", className, children, external }: LinkButtonProps) {
  const cls = buttonClasses(variant, className);
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
