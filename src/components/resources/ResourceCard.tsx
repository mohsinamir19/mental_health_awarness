import Image from "next/image";
import Link from "next/link";
import type { Resource } from "@/lib/types";
import { RESOURCE_CATEGORY_LABEL, linkLabel, resourcePath } from "./meta";

export function ResourceCard({ resource: r, as: Heading = "h3" }: { resource: Resource; as?: "h2" | "h3" }) {
  const isDownload = r.linkType === "download";
  return (
    <li className="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
      {r.previewImage ? (
        <Link href={resourcePath(r)} tabIndex={-1} aria-hidden="true" className="block bg-mist-100">
          <Image
            src={r.previewImage}
            alt=""
            width={850}
            height={1100}
            unoptimized
            className="mx-auto h-56 w-auto object-contain py-3"
          />
        </Link>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          {RESOURCE_CATEGORY_LABEL[r.category]}
        </p>
        <Heading className="mt-1 font-heading text-xl text-teal-700">
          {isDownload ? (
            <Link href={resourcePath(r)} className="hover:underline">
              {r.title}
            </Link>
          ) : (
            r.title
          )}
        </Heading>
        <p className="mt-2 flex-1 text-base">{r.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {isDownload ? (
            <a
              href={r.url}
              download
              className="inline-flex min-h-11 items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-ink"
            >
              {linkLabel(r)}
              <span className="sr-only">: {r.title}</span>
            </a>
          ) : (
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-mist-100"
            >
              {linkLabel(r)}
              <span className="sr-only">: {r.title} (opens in a new tab)</span>
            </a>
          )}
          {isDownload ? (
            <Link href={resourcePath(r)} className="text-sm text-teal-700 underline">
              Preview
            </Link>
          ) : null}
        </div>
      </div>
    </li>
  );
}
