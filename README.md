# Steady Ground (placeholder name)

An educational website about mental health awareness for a US audience: articles, an awareness calendar, a resource library and a small set of interactive Mind & Wellness tools. It does not diagnose, treat or provide emergency services. "Steady Ground" is a placeholder brand name that can be changed in one place (`src/config/site.ts`).

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Content as files: MDX articles (`next-mdx-remote`, `gray-matter`, `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`) and JSON for events and resources
- `lucide-react` icons
- No database, no CMS, no analytics, no tracking

## Local setup

Requires Node.js 20.9 or newer (Next.js 16 requirement) and npm. Development so far used Node 24.

```bash
npm install
cp .env.example .env.local   # then edit NEXT_PUBLIC_SITE_URL if needed
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

To preview draft articles locally only: set `SHOW_DRAFTS=1` in `.env.local` (ignored in production builds).

Mind & Wellness data sanity checks (needs a Node version that runs `.ts` files natively, 22.18+ or 24):

```bash
node src/data/wellness/__checks__/verify.mjs
```

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes for production | Public origin, with `https://` and no trailing slash, e.g. `https://www.example.org`. Canonical URLs, sitemap, robots, JSON-LD and Open Graph all derive from it. Defaults to `http://localhost:3000`. |
| `SHOW_DRAFTS` | No | `1` shows `status: draft` articles in development only. |

## Folder map

```
src/app/                  Routes: home, category pages, [category]/[slug] articles,
                          /mental-health-awareness (pillar), /awareness-calendar,
                          /mental-health-resources, /mind-and-wellness, policy pages,
                          /search, /api/contact, sitemap.ts, robots.ts, search-index.json
src/components/           UI, article layout, calendar, resources, wellness tools
src/config/site.ts        Site name, tagline, author/publisher, 988 crisis text, site URL
src/config/nav.ts         Navigation
src/content/articles/     MDX articles, one folder per category
src/content/events/       Awareness calendar events (JSON)
src/content/resources/    Resource library entries (JSON)
src/data/wellness/        Quiz, myths, challenges, moods, prompts, word search data
src/lib/                  Content loading (content.ts), SEO helpers (seo.ts), types.ts
public/images/            Logo, default Open Graph image, article images
public/downloads/         Original downloadable resources (posters, checklists)
docs/                     Guides and research notes (see below)
vercel.json               Security headers for Vercel
```

## Documentation

- `docs/CONTENT-GUIDE.md`: how to add and update content
- `docs/DEPLOYMENT.md`: GitHub and Vercel steps, domain, Search Console
- `docs/launch-checklist.md`: pre-launch checks and known limitations
- `docs/research-verified.md`: verified and unverified facts behind the content
- `docs/seo-audit.md`, `docs/qa-report-1.md`, `docs/qa-report-2.md`, `docs/wellness-test-notes.md`: audit and test notes
- `prompt.txt`, `project.md`, `PRODUCT.md`: original brief and project notes

## Important status notes

- Medical review is pending on all articles. The site must not claim otherwise.
- The privacy policy and terms are drafts and need legal review.
- The contact form validates input but stores and sends nothing yet.
