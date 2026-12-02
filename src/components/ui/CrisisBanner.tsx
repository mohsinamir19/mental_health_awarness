import { siteConfig } from "@/config/site";
import { Icon } from "./Icon";
import { cn } from "./cn";

interface CrisisBannerProps {
  /** compact = single-row note for article footers; full = complete block. */
  variant?: "full" | "compact";
  className?: string;
}

const CHAT_URL = "https://chat.988lifeline.org";

/** 988 support block. Mist + teal, no alarm colors. */
export function CrisisBanner({ variant = "full", className }: CrisisBannerProps) {
  const { crisis } = siteConfig;
  if (variant === "compact") {
    return (
      <aside aria-label="Crisis support" className={cn("rounded-[12px] bg-mist-100 px-5 py-4 text-teal-700", className)}>
        <p className="flex items-start gap-3 text-base">
          <Icon name="Phone" size={20} className="mt-1 shrink-0" />
          <span>
            Need support now?{" "}
            <a href={crisis.callHref} className="font-semibold underline">
              Call
            </a>{" "}
            or{" "}
            <a href={crisis.smsHref} className="font-semibold underline">
              text 988
            </a>
            , or{" "}
            <a href={CHAT_URL} className="font-semibold underline" target="_blank" rel="noopener noreferrer">
              chat online
            </a>
            . Free, 24/7. This site is educational and does not provide emergency services.
          </span>
        </p>
      </aside>
    );
  }
  return (
    <aside aria-labelledby="crisis-heading" className={cn("rounded-[12px] bg-mist-100 p-6 text-teal-700 sm:p-8", className)}>
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <h2 id="crisis-heading" className="flex items-center gap-3 font-heading text-2xl font-semibold">
            <Icon name="Phone" size={24} className="shrink-0" />
            If you need support right now
          </h2>
          <p className="mt-3 text-ink">
            In the US, you can call or text <strong>988</strong> to reach the {crisis.name}. It is free, confidential and open 24 hours a
            day. If there is immediate danger, call 911.
          </p>
          <p className="mt-3 text-sm text-ink-muted">{crisis.disclaimer}</p>
        </div>
        <ul className="flex shrink-0 flex-col gap-2 text-base font-semibold">
          <li>
            <a
              href={crisis.callHref}
              className="inline-flex min-h-11 w-full items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-paper hover:bg-ink"
            >
              Call 988
            </a>
          </li>
          <li>
            <a
              href={crisis.smsHref}
              className="inline-flex min-h-11 w-full items-center gap-2 rounded-lg border border-teal-700 px-4 py-2 hover:bg-surface"
            >
              Text 988
            </a>
          </li>
          <li>
            <a
              href={CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center gap-2 rounded-lg border border-teal-700 px-4 py-2 hover:bg-surface"
            >
              Chat online
              <Icon name="ExternalLink" size={16} />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
