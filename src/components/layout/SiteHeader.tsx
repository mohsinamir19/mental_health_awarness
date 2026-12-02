import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Sprig } from "@/components/illustrations";
import { Container } from "@/components/ui/Container";
import { SiteNav } from "./SiteNav";

/** Slim help strip + header. Not sticky: nothing follows the reader around. */
export function SiteHeader() {
  return (
    <header className="relative z-30" style={{ ["--header-h" as string]: "7.25rem" }}>
      <div className="on-dark bg-teal-700 text-paper">
        <Container className="flex min-h-10 items-center justify-between gap-4 text-sm">
          <p>
            Need support now? <a href={siteConfig.crisis.callHref} className="inline-block py-3 font-semibold underline">Call</a> or{" "}
            <a href={siteConfig.crisis.smsHref} className="inline-block py-3 font-semibold underline">text 988</a>, free and open 24/7.
          </p>
          <Link href="/medical-disclaimer" className="hidden underline sm:inline">
            Educational site, not emergency care
          </Link>
        </Container>
      </div>
      <div className="border-b border-line bg-paper">
        <Container className="flex min-h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5 py-2 text-teal-700" aria-label={`${siteConfig.name}, home`}>
            <Sprig className="h-9 w-6" />
            <span className="font-heading text-2xl font-semibold tracking-tight">{siteConfig.name}</span>
          </Link>
          <div className="flex items-center gap-2">
            <SiteNav />
          </div>
        </Container>
      </div>
    </header>
  );
}
