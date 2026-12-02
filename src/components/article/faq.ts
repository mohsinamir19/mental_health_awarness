import type { ArticleFaq } from "@/lib/types";

const FAQ_HEADING = /^##\s+frequently asked questions\s*#*\s*$/i;

function plain(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/^>\s?/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parse '### question' entries under a '## Frequently Asked Questions' H2.
 * Returns [] when the section is absent, so FAQPage JSON-LD is only emitted for visible Q&As.
 */
export function parseFaqSection(source: string): ArticleFaq[] {
  const lines = source.replace(/```[\s\S]*?```/g, "").split(/\r?\n/);
  const start = lines.findIndex((l) => FAQ_HEADING.test(l.trim()));
  if (start === -1) return [];
  const faqs: ArticleFaq[] = [];
  let q: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (q) {
      const answer = plain(buf.join("\n"));
      if (answer) faqs.push({ question: plain(q), answer });
    }
    buf = [];
  };
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (/^##\s/.test(line)) break;
    const h3 = /^###\s+(.+?)\s*#*\s*$/.exec(line);
    if (h3) {
      flush();
      q = h3[1];
    } else if (q) buf.push(line);
  }
  flush();
  return faqs;
}
