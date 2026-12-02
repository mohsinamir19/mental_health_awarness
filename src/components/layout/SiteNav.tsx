"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, type NavItem } from "@/config/nav";
import { Icon } from "@/components/ui/Icon";
import { SearchButton } from "@/components/ui/SearchButton";
import { cn } from "@/components/ui/cn";

function isActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
  return item.children?.some((c) => c.href !== "/" && (pathname === c.href || pathname.startsWith(`${c.href}/`))) ?? false;
}

/** Desktop dropdown item. Click/Enter/Space toggles, Escape closes and returns focus, focus leaving closes. */
function DesktopDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = `menu-${item.label.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          btn.current?.focus();
        }
      }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-[15px] 2xl:px-3 font-medium text-ink hover:bg-mist-100",
          active && "text-teal-700 underline decoration-apricot-400 decoration-2 underline-offset-8",
        )}
      >
        {item.shortLabel ?? item.label}
        <Icon name="ChevronDown" size={16} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className="absolute left-0 top-full z-50 w-72 rounded-[12px] border border-line bg-surface p-2 shadow-[0_12px_28px_-12px_rgba(31,42,46,0.25)]"
      >
        {item.children?.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="block rounded-lg px-3 py-2 hover:bg-mist-100" onClick={() => setOpen(false)}>
              <span className="block text-[15px] font-medium text-teal-700">{c.label}</span>
              {c.description ? <span className="block text-sm text-ink-muted">{c.description}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  // Open only for the page it was opened on, so navigating closes it without an effect.
  const drawerOpen = openAt === pathname;
  const setDrawerOpen = (v: boolean | ((o: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(drawerOpen) : v;
    setOpenAt(next ? pathname : null);
  };
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  return (
    <>
      <nav aria-label="Main" className="hidden xl:block">
        <ul className="flex items-center">
          {mainNav.map((item) =>
            item.children ? (
              <DesktopDropdown key={item.href} item={item} active={isActive(pathname, item)} />
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item) ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 text-[15px] 2xl:px-3 font-medium text-ink hover:bg-mist-100",
                    isActive(pathname, item) && "text-teal-700 underline decoration-apricot-400 decoration-2 underline-offset-8",
                  )}
                >
                  {item.shortLabel ?? item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      <div className="flex items-center gap-1">
        <SearchButton />
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-teal-700 hover:bg-mist-100 xl:hidden"
          aria-expanded={drawerOpen}
          aria-controls="mobile-menu"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          onClick={() => setDrawerOpen((o) => !o)}
        >
          <Icon name={drawerOpen ? "X" : "Menu"} size={24} />
        </button>
      </div>

      {drawerOpen ? (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[var(--header-h,7.25rem)] z-40 overflow-y-auto bg-paper xl:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-xl px-5 py-4 pb-24">
            <ul className="divide-y divide-line">
              {mainNav.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={openGroup === item.href}
                        aria-controls={`m-${item.href}`}
                        onClick={() => setOpenGroup(openGroup === item.href ? null : item.href)}
                        className="flex min-h-14 w-full items-center justify-between py-3 text-left font-heading text-xl text-teal-700"
                      >
                        {item.label}
                        <Icon name="ChevronDown" size={20} className={cn("transition-transform", openGroup === item.href && "rotate-180")} />
                      </button>
                      <ul id={`m-${item.href}`} hidden={openGroup !== item.href} className="mb-3 ml-1 space-y-1 border-l border-line pl-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block min-h-11 py-2 text-base text-ink">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link href={item.href} className="flex min-h-14 items-center py-3 font-heading text-xl text-teal-700">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </>
  );
}
