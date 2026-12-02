import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import type { ComponentPropsWithoutRef } from "react";

/** MDX renderer config. Server-only (RSC). Styles give a reading-optimized prose layout. */

type AnchorProps = ComponentPropsWithoutRef<"a">;

const linkClass =
  "text-teal-700 underline decoration-teal-700/40 underline-offset-4 hover:decoration-teal-700";

function MdxLink({ href = "", children, ...rest }: AnchorProps) {
  if (href.startsWith("#")) {
    return (
      <a href={href} className={linkClass} {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export const mdxComponents = {
  h2: (p: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-12 mb-4 scroll-mt-24 font-heading text-2xl font-semibold leading-tight text-teal-700 md:text-[1.75rem] [&_a]:no-underline"
      {...p}
    />
  ),
  h3: (p: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-8 mb-3 scroll-mt-24 font-heading text-xl font-semibold leading-snug text-teal-700 [&_a]:no-underline"
      {...p}
    />
  ),
  h4: (p: ComponentPropsWithoutRef<"h4">) => (
    <h4 className="mt-6 mb-2 scroll-mt-24 font-heading text-lg font-semibold text-teal-700" {...p} />
  ),
  p: (p: ComponentPropsWithoutRef<"p">) => <p className="my-5 text-ink" {...p} />,
  ul: (p: ComponentPropsWithoutRef<"ul">) => (
    <ul className="my-5 list-disc space-y-2 pl-6 marker:text-teal-700" {...p} />
  ),
  ol: (p: ComponentPropsWithoutRef<"ol">) => (
    <ol className="my-5 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-teal-700" {...p} />
  ),
  li: (p: ComponentPropsWithoutRef<"li">) => <li className="pl-1" {...p} />,
  a: MdxLink,
  strong: (p: ComponentPropsWithoutRef<"strong">) => <strong className="font-semibold" {...p} />,
  hr: () => <hr className="my-10 border-line" />,
  blockquote: (p: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 rounded-[12px] border border-line bg-mist-100 px-5 py-4 text-ink [&>p]:my-2"
      {...p}
    />
  ),
  table: (p: ComponentPropsWithoutRef<"table">) => (
    <div className="my-6 overflow-x-auto rounded-[12px] border border-line" tabIndex={0}>
      <table className="w-full border-collapse text-left text-[0.95em]" {...p} />
    </div>
  ),
  thead: (p: ComponentPropsWithoutRef<"thead">) => <thead className="bg-mist-100" {...p} />,
  th: (p: ComponentPropsWithoutRef<"th">) => (
    <th scope="col" className="border-b border-line px-4 py-2 font-semibold text-teal-700" {...p} />
  ),
  td: (p: ComponentPropsWithoutRef<"td">) => (
    <td className="border-b border-line px-4 py-2 align-top" {...p} />
  ),
  code: (p: ComponentPropsWithoutRef<"code">) => (
    <code className="rounded bg-mist-100 px-1.5 py-0.5 text-[0.9em]" {...p} />
  ),
};

export function ArticleBody({ source }: { source: string }) {
  return (
    <div className="max-w-[68ch] text-[18px] leading-[1.65]">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-link"] } }],
            ],
          },
        }}
      />
    </div>
  );
}
