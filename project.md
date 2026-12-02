# PROJECT.md: Mental Health Awareness Information Platform

Single source of truth for strategy, SEO, content and design. Companion to `prompt.txt` (requirements). Written 2026-12-03.

**Evidence labels used throughout**
- VERIFIED: seen on a fetched page or an official source.
- SNIPPET: taken from a search-result summary, not the page itself. Confirm before relying on it.
- ESTIMATE: my inference. No tool data behind it.
- NO TOOL DATA: search volume, keyword difficulty and backlinks were not measured. No SEO tool is connected (Semrush, Ahrefs and DataForSEO all need authentication).

---

## 1. SERP and competitor analysis

### 1.1 Method and limits
- 10 live web searches covering all four keyword groups (general, awareness month, activities, workplace, posters, men's month, statistics).
- 4 competitor pages analyzed by agents. NAMI (403) and BetterHelp (404) blocked the fetch, so those two have no on-page data. Mental Health America and National Council returned rendered text, not raw HTML, so title tags, meta descriptions, schema, fonts and colors are UNVERIFIED for all four.
- Result order from search is a mix, not a measured rank. Treat "who appears" as reliable and "position" as unknown.

### 1.2 Who appears for "mental health awareness" (SNIPPET)

| Type | Examples | What it means for us |
|---|---|---|
| UK charities | mentalhealth.org.uk, rethink.org | Rank on definition and importance queries. Not US-focused. Opening for a US page. |
| US advocacy | NAMI, Mental Health America, National Council | Campaign hubs tied to a year or a theme. |
| Government | SAMHSA toolkit, state health departments | Authoritative but toolkit-style, not explainers. |
| Commercial | BetterHelp, GoodRx, Talkspace, BetterUp | Strong on-page SEO, but a sales funnel sits behind the content. |
| Universities and health systems | SNHU, Brown Health, Psychology Today | Generic explainers. |
| Low-quality | Medium, Scribd, Sportskeeda | Weak, beatable. |

### 1.3 Search intent by keyword (SNIPPET)

| Keyword | Intent | Who currently serves it | Gap |
|---|---|---|---|
| mental health awareness | Informational: definition, why, how | Mix of UK charities, US advocacy and commercial sites | No single evergreen US explainer with sourced stats, FAQ and a 988 block |
| what is mental health awareness | Definition | rethink.org, mentalhealth.org.uk | US-specific definition and history |
| importance of mental health awareness | Informational, "why" | mentalhealth.org.uk, SNHU, Talkspace | Cited US data, plus the "does awareness help?" debate |
| when is mental health awareness month 2027 | Date lookup | nationaltoday.com, awarenessdays.com, NAMI, SAMHSA | A clean, verified, year-stamped answer. Searches show May 1-31, 2027 (SNIPPET); verify on an official site before publishing. |
| mental health awareness activities / ideas | Practical how-to | MHA outreach pages, positivepsychology.com, Talkspace, PDFs | HTML checklists (several rankers are PDFs or Google Slides) |
| workplace mental health awareness | Informational and B2B | Pew, SHRM, US Department of Labor | A practical, plain-English page for managers |
| mental health awareness posters | Downloadable and visual | Canva, Adobe Express, Piktochart, mass.gov, MHA store | Free, original, printable posters with US resources. Template tools dominate; very little original authority content. |
| men's mental health awareness month | Seasonal, informational | BetterHelp, NAMI, Mental Health America, headsupguys.org | June is US Men's Health Month; some countries observe November (SNIPPET). Needs a clear US/UK distinction. |

### 1.4 People Also Ask / related questions (NOT CAPTURED)
The search tool does not return PAA boxes. Questions below come from the result summaries and are candidate FAQs, not confirmed PAA:
- What is mental health awareness?
- Why is mental health awareness important?
- When is Mental Health Awareness Month?
- Why is May Mental Health Awareness Month?
- Does mental health awareness reduce stigma / does it work?
- How can I raise awareness in my community, school or workplace?
- What color is mental health awareness? (lime green per Mental Health America, SNIPPET)

### 1.5 Competitor findings

| Competitor | Page analyzed | Verified findings | Unverified |
|---|---|---|---|
| **National Council** | /mental-health-awareness-month/ | H1 "Mental Health Awareness Month 2026". 7 question-style H2s. About 1,100-1,300 words. No FAQ block. No author or date seen. 988 appears only as an action item. Image alt text says "2025" on a 2026 page. WordPress ("gesso" theme). Heavy mega-nav and donate buttons. | Title, meta, schema, colors, fonts |
| **Mental Health America** | /may (Mental Health Month 2026) | H1 "Mental Health Month 2026". About 500-600 words of body. No definition, no history, no statistics, no FAQ. Heading skip (H2 to H4). Resources spread across subdomains. Donation-led calls to action. | Title, meta, schema, colors, fonts |
| **NAMI** | Awareness month page | Blocked (403). Secondhand: yearly-theme campaign, kits as PDFs, URL changed from /Get-Involved/... to /stay-connected/... | Everything on-page |
| **BetterHelp** | /advice/general/mental-health-awareness | Blocked (404). Secondhand: title "Mental Health Awareness And Resources", a medical-reviewer byline appears site-wide, therapy funnel behind the content. | Everything on-page |

### 1.6 The gap we can win

1. **Evergreen, not campaign.** Competitors are tied to a year or a theme. Ours answers "what is it, why it matters, what to do" all year.
2. **Depth the winners skip.** Definition, history (observed since 1949 per SNIPPET), signs, stigma, myths, activities, FAQ. Mental Health America's body is about 500-600 words.
3. **Trust without a sales funnel.** Independent, no therapy upsell, visible editorial policy, honest review status.
4. **Help first.** A quiet but visible 988 block above the fold.
5. **Sourced, dated statistics.** Each figure links to a primary source with the data year shown.
6. **Own the formats others outsource.** HTML activity checklists, printable posters and a calendar.
7. **Calm design.** One primary action, no donation clutter, readable type.

### 1.7 Statistics to verify before use (do not publish unverified)

| Figure | Source seen | Status |
|---|---|---|
| 59.3M US adults (23.1%) with any mental illness, 2022 data | NIMH statistics page (SNIPPET) | Confirm and check for a newer NIMH release |
| 61.5M adults (23.4%), 2024 | SAMHSA NSDUH via third party | Third party only; confirm on samhsa.gov |
| 19.3% of adults took mental health medication, 2024 | CDC NCHS Data Brief 564 (SNIPPET) | Confirm on cdc.gov |
| 1 in 3 high school students reported poor mental health most or all of the time | CDC (SNIPPET) | Confirm exact wording and year |
| About 1 in 5 adults with a mental health condition each year | CDC via Talkspace, NAMI | Confirm on a primary source |
| 2025 NSDUH results released July 2026 | SAMHSA blog (SNIPPET) | Pull actual numbers from samhsa.gov |

Rule: no figure goes on a page until it is checked against the NIMH, CDC or SAMHSA page and the data year is recorded.

---

## 2. Keyword map (NO TOOL DATA: priority is by intent and SERP weakness, not volume)

| Page | URL | Primary keyword | Secondary | Priority |
|---|---|---|---|---|
| Pillar | /mental-health-awareness/ | mental health awareness | importance of mental health awareness, why mental health awareness matters, benefits | 1 |
| Awareness Month | /awareness-months/mental-health-awareness-month/ | mental health awareness month | when is mental health awareness month, may is mental health awareness month, 2027 | 1 |
| Activities | /support-and-awareness/mental-health-awareness-activities/ | mental health awareness activities | mental health awareness ideas | 1 |
| Workplace | /support-and-awareness/workplace-mental-health-awareness/ | workplace mental health awareness | | 2 |
| Posters | /mental-health-resources/posters/ | mental health awareness posters | | 2 |
| Men's month | /awareness-months/mens-mental-health-awareness-month/ | men's mental health awareness month | | 2 |
| Stigma | /support-and-awareness/ways-to-reduce-mental-health-stigma/ | mental health stigma | | 2 |
| Calendar | /awareness-calendar/ | mental health awareness calendar | awareness days | 2 |

One page per intent. No near-duplicate pages for keyword variants.

---

## 3. Content plan (written before design)

**Order:** pillar, then Awareness Month, then Activities, then Stigma, then Workplace, then Basics cluster, then the rest.

**Rules for every page**
- One H1 with the primary keyword once. H2s answer real questions. No keyword stuffing.
- Short answer first (2-3 sentences), then depth. This targets featured snippets.
- Sourced statistics with data year. External links to NIMH, CDC, SAMHSA, WHO or NAMI.
- Author byline from the real publisher. Medical review status: **"Editorial review pending"** until a qualified person actually reviews it. No invented names or credentials.
- Visible published and updated dates.
- Internal links to 3-5 related pages, with descriptive anchor text.
- Educational disclaimer plus a 988 block.

**Pillar structure:** follows prompt.txt section 7 (14 H2s, 2,500-3,500 words). Add a "Key takeaways" box and a sourced "By the numbers" section. Include a candid note that awareness alone is not treatment, which is the honest answer to the "does awareness help?" debate.

**Schema:** Organization, WebSite, Article, BreadcrumbList, FAQPage (only where the FAQ is visible on the page and compliant). No fabricated ratings, authors or reviewers.

---

## 4. Design system

### 4.1 Color (60 / 30 / 10)

| Share | Role | Token | Hex |
|---|---|---|---|
| 60% | Page background | `paper` | `#FBF9F5` |
| 60% | Card and reading surface | `surface` | `#FFFFFF` |
| 30% | Primary: header, headings, footer, links | `teal-700` | `#1D5C63` |
| 30% | Soft sections and icon tiles | `mist-100` | `#E3EEEC` |
| 30% | Body text | `ink` | `#1F2A2E` |
| 30% | Secondary text | `ink-muted` | `#4A5A5F` |
| 10% | Accent: primary buttons, active states, calendar "today" | `apricot-400` | `#E9A66B` |
| 10% | Accent hover | `apricot-500` | `#D98F52` |
| utility | Hairlines and borders | `line` | `#DDE5E3` |

Rules
- Apricot is a fill with dark teal text on it. Never apricot text on white (fails contrast).
- Crisis (988) block: mist background and teal text. No red, no alarm styling.
- Check every text/background pair at 4.5:1 or better before shipping. Run the contrast check; the hex values above are proposals until checked.
- Lime green is Mental Health America's awareness color (SNIPPET). Do not use it as a brand color, to avoid looking like a copy. It may appear once, as an optional ribbon motif on the awareness month page.

### 4.2 Icons (Lucide React, one style)
- Stroke 1.75, size 24 (20 inline), `currentColor`.
- Default icon: `teal-700` on a `mist-100` rounded tile.
- Accent icon (one per section at most): ink on an `apricot-400` tile.
- No multicolor icons, no per-category rainbow.

| Category | Icon |
|---|---|
| Mental Health Basics | `BookOpen` |
| Awareness Months | `CalendarDays` |
| Conditions | `Brain` |
| Support & Awareness | `HeartHandshake` |
| By Audience | `Users` |
| Resources | `LifeBuoy` |
| Mind & Wellness | `Sprout` |
| Mood check-in | `Smile` |
| Quiz | `CircleHelp` |
| Breathing | `Wind` |
| Gratitude journal | `NotebookPen` |
| Daily challenge | `Flag` |
| Myth vs Fact | `Scale` |
| Word search | `Grid3x3` |
| Search | `Search` |
| 988 / crisis | `Phone` |

### 4.3 Type
- Headings: serif (Fraunces or Source Serif 4). Body: Public Sans or Inter.
- Body 18px desktop, 17px mobile, line height 1.65. Article column 68ch.
- Variable fonts, `next/font`, no external font requests.

### 4.4 Layout and motion
- Editorial layouts, generous whitespace, 8px spacing grid, 12px card radius.
- Real photography and simple line illustration. No stock-blob gradients, no 3D blobs.
- Motion only where it helps (breathing circle). Respect `prefers-reduced-motion`.
- Mobile first. Sticky table of contents on desktop, collapsible on mobile.

---

## 5. Architecture (summary; full spec lives in the Phase 1 report)

- Next.js App Router, TypeScript, Tailwind, MDX, Lucide. Static generation. No database, no auth.
- Content: `src/content/` (MDX articles, JSON events and resources). Activity data: `src/data/`. Local data (mood, journal, challenges) in `localStorage`.
- Canonical resources URL: `/mental-health-resources/`, with `/resources/` redirecting to it.
- Backend endpoints: not required for launch. Only `POST /api/contact` writes data. Other endpoints are optional, with shapes matching the typed data files.

---

## 6. Build order

1. Phase 1: confirm architecture (this file plus the routing and content model).
2. Content: pillar and first supporting articles, written against section 3.
3. Design system and homepage (section 4).
4. Categories, calendar, resource library, Mind & Wellness.
5. Search and technical SEO. QA. Launch.

## 7. Open items

- [ ] Open the four competitor pages in Chrome for titles, meta, schema and styling (needs your go-ahead).
- [ ] Connect an SEO tool (DataForSEO, Semrush or Ahrefs) to replace NO TOOL DATA with volume and difficulty.
- [ ] Verify every statistic in 1.7 against NIMH, CDC and SAMHSA.
- [ ] Verify observance dates against official sources (SAMHSA, Mental Health America, NAMI).
- [ ] Decide the site name and publisher identity for the byline.
- [ ] Decide who does medical review. Until then, show "Editorial review pending".
- [ ] Contrast-check the palette.
