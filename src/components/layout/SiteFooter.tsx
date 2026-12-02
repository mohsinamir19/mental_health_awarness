import Link from "next/link";
import { footerGroups } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Sprig } from "@/components/illustrations";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative mt-24 overflow-hidden bg-teal-700 text-mist-100">
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-paper">
              <Sprig className="h-10 w-7" />
              <span className="font-heading text-2xl font-semibold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-base text-mist-100">{siteConfig.tagline}</p>
            <p className="mt-6 max-w-sm text-sm text-mist-100">
              Need support now? <a href={siteConfig.crisis.callHref} className="font-semibold text-paper underline">Call</a> or{" "}
              <a href={siteConfig.crisis.smsHref} className="font-semibold text-paper underline">text 988</a> in the US, or chat at{" "}
              <a href="https://chat.988lifeline.org" className="font-semibold text-paper underline" target="_blank" rel="noopener noreferrer">
                chat.988lifeline.org
              </a>
              . In immediate danger, call 911.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-paper">{group.title}</h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-block py-1 text-[15px] text-mist-100 underline-offset-4 hover:text-paper hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 border-t border-white/20 pt-6 text-sm text-mist-100">
          <p className="max-w-3xl">{siteConfig.crisis.disclaimer} Information here does not replace advice from a qualified professional.</p>
          <p className="mt-2">&copy; {year} {siteConfig.name}</p>
        </div>
      </Container>
    </footer>
  );
}
