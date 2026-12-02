# QA Report 2: Steady Ground (fresh production build, localhost:3100)

Method: Chrome, 2026-12-03, own tab. Window is 1920 wide and cannot be resized, so 390/1280/1440 were tested with same-origin iframes. Crawl by fetch of 18 pages (63 distinct internal links) plus hands-on checks. Impeccable critique done by eye (no detector or launcher run, per the no-download rule).

## Round-1 verification

| # | Item | Status | Evidence |
|---|---|---|---|
| P0-1 | Header search 404 | FIXED | Icon (href /search) clicked on /about lands on /search (200, h1 "Search"). /search?q=stigma returns 6 results (article, CDC resource, poster). |
| P0-2 | Links to /mental-health-basics/mental-health-awareness | FIXED | 0 such hrefs on home; crawl of 63 internal links from 18 pages: all 200. |
| P0-3 | Sitemap lists 404, omits real URLs | FIXED | 55 URLs, all 200; contains /mental-health-awareness, /authors, word-search; bad URL gone. Host still localhost:3000 (see N-P1-1). |
| P0-4 | Article hero image 404 | FIXED | /images/mental-health-awareness.svg 200; pillar hero img naturalWidth 1200, rendered 403px high; home lead card image loads. |
| P0-5 | Garbled "Next up" dates | FIXED | "February 22 to 28, 2027", "May 1 to 31, 2027". |
| P0-6 | Word search #418 + first drag ignored | FIXED | Hard reload (read_console_messages after navigate): only Chrome-extension noise, no #418/hydration. First drag on a fresh load across CALM (computer left_click_drag) gave "Found CALM.", "1 of 13 found". |
| P1-1 | Footer headings invisible | FIXED | Computed rgb(251,249,245) on rgb(29,92,99), about 7.5:1; visible in screenshot. |
| P1-2 | Calendar Month view ignores search | FIXED | q=eating + Month: "No observances match 'eating' in December 2026" with Jump/Clear filters. |
| P1-3 | Identical Dec 3, 2026 dates | STILL BROKEN | All 5 home stamps read "Dec 3, 2026". |
| P1-4 | Privacy "Draft for legal review"; thin About | STILL BROKEN | Badge still on /privacy-policy; About main text 1,788 chars (was ~1.4k). |
| P1-5 | Same placeholder art on cards | PARTLY FIXED | Lead card now real illustration; but 3 of the other 4 featured cards render byte-identical SVG (same hash); only the Men's card differs. |
| P1-6 | Header nav wraps | FIXED | At 1440 and 1280 all 7 items on one row (same top, 44px tall, no wrap). |
| P1-7 | Home right-hand voids | MOSTLY FIXED | "Understanding" and Activities/Mind & Wellness panel balanced. Calendar "Next up" card still has about 40% empty white space at the bottom beside the 3-item list. |
| P1-8 | Broken anchor #try-the-mind-wellness-tools | FIXED | All in-page #anchors on 10 pages (incl. article TOC, 71 anchors) resolve to real ids. |
| P2-1 | localhost:3000 baked into canonical/sitemap/JSON-LD | STILL BROKEN | Canonical, og:url, og:image, sitemap and robots Sitemap line all http://localhost:3000. |
| P2-2 | Heading order h1 to h3 | FIXED | 18 pages: exactly one h1 and no skipped level (computed h-level jumps). |
| P2-3 | Tap targets | PARTLY FIXED | Header Call/text 988 now 26x44 / 57x44. Not re-measured elsewhere. |
| P2-4 | Footer "988lifeline.org" text vs destination | FIXED | Footer text now chat.988lifeline.org. |
| P2-5 | Focus lost after gratitude delete | NOT RE-TESTED | |
| P2-6 | Dropdown ArrowDown | NOT RE-TESTED | Disclosure pattern, informational. |
| P2-7 | Forced line breaks | STILL PRESENT | Hero still breaks "Supporting, / and Promoting" visually. Minor. |
| P2-9 | Mobile calendar filter panel | FIXED | At 390, "Search and filters" details is collapsed by default, results start right after it; toggling opens and closes. |
| P2-10 | Sparse home "Next up" Dec to Feb | CANNOT FIX (content) | Unchanged, honest empty state remains. |

## Specific confirmations asked for

- Heading text-* classes after the @layer base move: contrast computed for every visible heading on 12 pages (including teal-on-light, text-paper on teal footer, text-teal-700 and text-[clamp] hero): none below 4.5:1 (lowest 6.4). Nothing unreadable.
- Canonical + og:title/url/image/description + twitter:card present and self-referencing on /, /mental-health-awareness, /awareness-calendar, /awareness-calendar/world-mental-health-day, /word-search, /about, /contact (all point to localhost:3000 base). og:image on the pillar is the new svg (1200px; many scrapers do not accept SVG for og:image).
- JSON-LD parses on all pages. Home: Organization + WebSite. Pillar: Article + BreadcrumbList + FAQPage (one BreadcrumbList). Calendar pages: one BreadcrumbList only. No duplicates.
- robots.txt: Allow /, Disallow /api/ and /search, Sitemap line. Sitemap: 55 URLs, none non-200.
- Header search works; /search page does not auto-focus its input (minor).

## New findings

### P0
None.

### P1
1. **Production base URL.** Site-wide, any viewport: canonical, og:url, og:image, JSON-LD urls, sitemap and robots all say http://localhost:3000 (this build runs on 3100). Fix: set the site URL env var at build time to the real origin and verify before deploy.
2. **Three featured cards share identical art.** Home, 1440: "Myths and Facts", "vs. Mental Illness", "What Is Mental Health?" show the same sun-and-waves SVG. Fix: vary per article (motif or tint) or drop images from secondary cards.
3. **Placeholder metadata still shipped** (carried from round 1): all articles dated Dec 3, 2026; privacy page marked draft.

### P2
1. **Calendar event pages have only BreadcrumbList.** /awareness-calendar/world-mental-health-day and the month entry could carry Event schema. Low priority.
2. **Home "Next up" card** has a large empty lower area at 1440 (card stretched to the 3-item list). Fix: align to start, or add a secondary line (organizer link, add-to-calendar).
3. **og:image for the article is an SVG.** Provide a PNG 1200x630 for social previews (og-default.png exists).
4. **/search does not focus its input** when reached via the header icon.
5. **Hero headline manual break** "Supporting, / and Promoting" leaves a ragged 5-line H1 at 1440; try text-wrap: balance.
6. Tap target width of "Call" link is 26px (height 44 is fine).

## Design critique (home, by eye)

Strengths: restrained teal/paper/orange palette, serif display, one real illustration, editorial list rows with hairlines, ruled "Explore" index instead of a 3-up icon-card grid. It no longer reads as a template.
Still template-ish: (1) the hero is the classic split of big headline plus rounded illustration tile with two buttons; (2) the same small rounded-square icon chip on every list row; (3) repeated identical card art (above); (4) the calendar block is a white card beside a list, a common SaaS "featured plus list" layout; (5) type scale is uniform from section to section so rhythm is predictable. Suggestion: let one section break the grid (a full-bleed calendar timeline strip, or a large pull quote from a source) and vary the artwork per topic.

## Performance (rough lab numbers, localhost, warm; NOT Lighthouse)

| Page | TTFB | FCP | DCL | Load | HTML | JS (enc / decoded, files) | CSS (enc / decoded, files) | Fonts | Requests |
|---|---|---|---|---|---|---|---|---|---|
| / | 18 ms | 552 ms | 424 ms | 710 ms | 25.0 kB | 160.1 kB / 521.0 kB (10) | 9.0 kB / 44.4 kB (1) | 63.2 kB (2 woff2) | 29 |
| /mental-health-awareness | 20 ms | 548 ms | 426 ms | 690 ms | 38.8 kB | 154.9 kB / 505.2 kB (9) | 17.7 kB / 87.6 kB (2) | 63.2 kB | 39 |
| /mind-and-wellness/word-search | 9 ms | 320 ms | 224 ms | 438 ms | 14.0 kB | 166.2 kB / 534.2 kB (11) | 9.0 kB / 44.4 kB (1) | 63.2 kB | 31 |

Images are small (hero svg about 0.7 kB over the wire, 1.6 kB decoded). transferSize reads 0 for cached JS/CSS, so encoded body size is reported. About 160 kB gzip JS on a content site is fairly heavy; the word-search page loads the most.

## What works well

- All 7 activities still function; word search selection now works on the first drag and with no console errors.
- Zero dead internal links across 63 crawled URLs; sitemap matches real routes.
- Clean heading hierarchy, one h1 per page, valid single-instance structured data, working TOC anchors.
- Nav sits on one line at 1280 and 1440; footer legible; mobile calendar filters collapse sensibly.
- Safety content (988 strip, crisis panel) intact on pages visited, with matching link text and destinations.
- Fast: FCP about 0.3 to 0.55 s locally, low CSS weight.
