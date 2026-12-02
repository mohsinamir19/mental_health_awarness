/**
 * Client-safe site search. No dependencies, no fs. The index is built at build time by
 * src/lib/search-index.ts and served from /search-index.json (and passed to /search).
 */

export type SearchType = "Article" | "Category" | "Calendar" | "Resource" | "Activity" | "Page";

export interface SearchEntry {
  title: string;
  url: string;
  type: SearchType;
  /** Category label, e.g. "Mental Health Basics". */
  category: string;
  description: string;
  /** Extra search terms (focus keyword, related keywords, organizer). */
  keywords?: string;
}

export interface SearchResult {
  entry: SearchEntry;
  score: number;
}

const STOP = new Set(["a", "an", "the", "of", "and", "or", "to", "in", "on", "for", "is", "are", "what", "how"]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0);
}

/** Light stemming so "conditions" matches "condition". */
function stem(t: string): string {
  return t.length > 4 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t;
}

function queryTerms(query: string): string[] {
  const all = tokenize(query).map(stem);
  const useful = all.filter((t) => !STOP.has(t));
  return useful.length > 0 ? useful : all;
}

const W_TITLE = 10;
const W_KEYWORDS = 5;
const W_DESC = 2;
const W_CATEGORY = 1;

function scoreField(tokens: string[], term: string, weight: number): number {
  let best = 0;
  for (const tok of tokens) {
    if (tok === term) best = Math.max(best, weight);
    else if (tok.startsWith(term)) best = Math.max(best, weight * 0.6);
    else if (term.length >= 4 && tok.includes(term)) best = Math.max(best, weight * 0.3);
  }
  return best;
}

/** Every query term must match somewhere (AND). Weighted title > keywords > description > category. */
export function searchEntries(entries: readonly SearchEntry[], query: string, limit = 50): SearchResult[] {
  const terms = queryTerms(query);
  if (terms.length === 0) return [];
  const phrase = query.trim().toLowerCase();
  const results: SearchResult[] = [];
  for (const entry of entries) {
    const title = tokenize(entry.title).map(stem);
    const kw = tokenize(entry.keywords ?? "").map(stem);
    const desc = tokenize(entry.description).map(stem);
    const cat = tokenize(entry.category).map(stem);
    let score = 0;
    let all = true;
    for (const term of terms) {
      const s =
        scoreField(title, term, W_TITLE) +
        scoreField(kw, term, W_KEYWORDS) +
        scoreField(desc, term, W_DESC) +
        scoreField(cat, term, W_CATEGORY);
      if (s === 0) {
        all = false;
        break;
      }
      score += s;
    }
    if (!all) continue;
    if (phrase.length > 2 && entry.title.toLowerCase().includes(phrase)) score += 8;
    results.push({ entry, score });
  }
  return results
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit);
}
