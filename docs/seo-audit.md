# SEO audit

Measured by fetching every indexable route from the previous production build (port 3100), before the fixes below. Lengths include the " - Steady Ground" suffix where it was applied and count HTML entities as one character. Default Open Graph/Twitter image was missing everywhere on that build (now `/images/og-default.png` via `buildMetadata`). Re-run after the next build to confirm.

## Fixes applied
- `src/lib/seo.ts`: default OG/Twitter image (1200x630), `summary_large_image`, title suffix dropped automatically when `title | Steady Ground` would exceed 60 chars, `SearchAction` added to WebSite JSON-LD (the /search page supports `?q=`).
- Descriptions rewritten to 120-155 chars: static policy pages, About, Authors, Contact, the five category hubs (`SEO_DESCRIPTION` in `src/app/[category]/page.tsx`), Mind & Wellness hub, and three activity descriptions that were >155.
- Activity titles shortened in `src/data/wellness/activities.ts`.
- `/search` is `noindex, nofollow`, disallowed in robots.txt, excluded from the sitemap. `/api/` disallowed.
- Sitemap now lists pillar once (`/mental-health-awareness`), all static/policy pages, categories, activities, articles (lastModified = updated/published date), events (latest source verifiedDate), resource categories and item pages.
- Search index at `/search-index.json` (force-static) and inlined into `/search`.
- Logo `public/images/logo.png`, `public/images/og-default.png`, `src/app/icon.svg`.

## Structured data
- Home: Organization + WebSite(SearchAction). Articles: Article + BreadcrumbList (+ FAQPage only when a visible FAQ section is parsed, pillar only currently). Hubs/static pages: BreadcrumbList.
- Duplicate BreadcrumbList check: `SimpleBreadcrumbs` renders markup only; JSON-LD is emitted once by each page/layout (`ArticleLayout`, `StaticPage`, `[category]/page.tsx`) or by `ui/Breadcrumbs`. No page emits two. No ratings, reviewers or invented authors anywhere (author is the Organization).
- Pages with schema "-": none expected. Mind & Wellness uses ui Breadcrumbs (BreadcrumbList).

## Heading audit
- MDX bodies: no H1 in any article (layout supplies the single H1), no skipped levels.
- Every rendered page has exactly one H1.
- Skipped levels (H1 to H3, card titles with no H2 above): `/awareness-calendar`, `/mental-health-resources`, `/mental-health-resources/category/*`, `/mental-health-basics`, `/awareness-months`, `/support-and-awareness`. Cause: card components render `<h3>`; fix by adding an H2 section heading or making the card heading level a prop (components under `src/components/calendar`, `resources`, `article/ArticleParts.tsx`).

## Remaining issues (not in files I own)
- Descriptions under 120 chars from data: calendar events (`summary` in `src/content/events/*.json`), resource items (`description` in `src/content/resources/*.json`), mental-health-resources hub is fine. Descriptions over 155: three article frontmatters (mens-mental-health-awareness-month 157, mental-health-vs-mental-illness 159, ways-to-reduce-mental-health-stigma 158).
- Event pages use `event.summary` as meta description verbatim; consider an optional `seoDescription` field.

## Route table (pre-fix measurements)

| Route | Title | Title len | Desc len | Canonical | Schema | H1 | Issues |
|---|---|---|---|---|---|---|---|
| / | Mental Health Awareness: Importance, Benefits & Resources | 57 | 127 | / | Organization+WebSite | 1 | ok |
| /mental-health-awareness | Mental Health Awareness: Importance, Benefits & Resources - Steady Ground | 73 | 148 | /mental-health-awareness | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /awareness-calendar | Mental Health Awareness Calendar - Steady Ground | 48 | 136 | /awareness-calendar | BreadcrumbList | 1 | heading skip h1>h3: NOT fixed (card h3 in components) |
| /about | About Us - Steady Ground | 24 | 95 | /about | BreadcrumbList | 1 | desc 95: fixed |
| /authors | Authors and Contributors - Steady Ground | 40 | 58 | /authors | BreadcrumbList | 1 | desc 58: fixed |
| /contact | Contact Us - Steady Ground | 26 | 67 | /contact | BreadcrumbList | 1 | desc 67: fixed |
| /editorial-policy | Editorial Policy - Steady Ground | 32 | 71 | /editorial-policy | BreadcrumbList | 1 | desc 71: fixed |
| /medical-review-policy | Medical Review Policy - Steady Ground | 37 | 103 | /medical-review-policy | BreadcrumbList | 1 | desc 103: fixed |
| /corrections-policy | Corrections Policy - Steady Ground | 34 | 65 | /corrections-policy | BreadcrumbList | 1 | desc 65: fixed |
| /medical-disclaimer | Medical Disclaimer - Steady Ground | 34 | 104 | /medical-disclaimer | BreadcrumbList | 1 | desc 104: fixed |
| /privacy-policy | Privacy Policy - Steady Ground | 30 | 85 | /privacy-policy | BreadcrumbList | 1 | desc 85: fixed |
| /terms | Terms and Conditions - Steady Ground | 36 | 65 | /terms | BreadcrumbList | 1 | desc 65: fixed |
| /mind-and-wellness | Mind & Wellness: free interactive mental health activities - Steady Ground | 74 | 171 | /mind-and-wellness | BreadcrumbList | 1 | title >60: fixed (suffix dropped); desc 171: fixed |
| /mental-health-resources | Mental Health Resources - Steady Ground | 39 | 134 | /mental-health-resources | BreadcrumbList | 1 | heading skip h1>h3: NOT fixed (card h3 in components) |
| /mental-health-basics | Mental Health Basics - Steady Ground | 36 | 82 | /mental-health-basics | BreadcrumbList | 1 | desc 82: fixed; heading skip h1>h3: NOT fixed (card h3 in components) |
| /awareness-months | Awareness Months - Steady Ground | 32 | 78 | /awareness-months | BreadcrumbList | 1 | desc 78: fixed; heading skip h1>h3: NOT fixed (card h3 in components) |
| /mental-health-conditions | Mental Health Conditions - Steady Ground | 40 | 83 | /mental-health-conditions | BreadcrumbList | 1 | desc 83: fixed |
| /support-and-awareness | Support & Awareness - Steady Ground | 35 | 68 | /support-and-awareness | BreadcrumbList | 1 | desc 68: fixed; heading skip h1>h3: NOT fixed (card h3 in components) |
| /mental-health-by-audience | Mental Health by Audience - Steady Ground | 41 | 80 | /mental-health-by-audience | BreadcrumbList | 1 | desc 80: fixed |
| /mind-and-wellness/mood-check-in | Daily Mood Check-in: a private self-reflection tool - Steady Ground | 67 | 147 | /mind-and-wellness/mood-check-in | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /mind-and-wellness/mental-health-quiz | Mental Health Quiz: test your knowledge by topic - Steady Ground | 64 | 169 | /mind-and-wellness/mental-health-quiz | BreadcrumbList | 1 | title >60: fixed (suffix dropped); desc 169: fixed |
| /mind-and-wellness/breathing-exercise | Guided Breathing Exercise: a calm, simple pacer - Steady Ground | 63 | 152 | /mind-and-wellness/breathing-exercise | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /mind-and-wellness/gratitude-journal | Gratitude Journal: a private daily journal - Steady Ground | 58 | 159 | /mind-and-wellness/gratitude-journal | BreadcrumbList | 1 | desc 159: fixed |
| /mind-and-wellness/daily-challenge | Daily Wellness Challenge: one small action a day - Steady Ground | 64 | 148 | /mind-and-wellness/daily-challenge | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /mind-and-wellness/myth-vs-fact | Mental Health Myth vs Fact: a quick guessing game - Steady Ground | 65 | 148 | /mind-and-wellness/myth-vs-fact | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /mind-and-wellness/word-search | Mental Health Word Search: a relaxing word puzzle - Steady Ground | 65 | 146 | /mind-and-wellness/word-search | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /awareness-months/mens-mental-health-awareness-month | Men's Mental Health Awareness Month: June 2027 Guide - Steady Ground | 68 | 147 | /awareness-months/mens-mental-health-awareness-month | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /awareness-months/mental-health-awareness-month | Mental Health Awareness Month 2027: Dates and History - Steady Ground | 69 | 145 | /awareness-months/mental-health-awareness-month | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /mental-health-basics/mental-health-myths-and-facts | Mental Health Myths and Facts: 8 Common Beliefs - Steady Ground | 63 | 130 | /mental-health-basics/mental-health-myths-and-facts | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /mental-health-basics/mental-health-vs-mental-illness | Mental Health vs. Mental Illness: The Difference - Steady Ground | 64 | 159 | /mental-health-basics/mental-health-vs-mental-illness | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped); desc 159: NOT fixed (data/frontmatter) |
| /mental-health-basics/what-is-mental-health | What Is Mental Health? A Plain-English Definition - Steady Ground | 65 | 149 | /mental-health-basics/what-is-mental-health | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /support-and-awareness/mental-health-awareness-activities | Mental Health Awareness Activities and Ideas (Checklists) - Steady Ground | 73 | 139 | /support-and-awareness/mental-health-awareness-activities | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /support-and-awareness/ways-to-reduce-mental-health-stigma | Ways to Reduce Mental Health Stigma, Practically - Steady Ground | 64 | 158 | /support-and-awareness/ways-to-reduce-mental-health-stigma | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped); desc 158: NOT fixed (data/frontmatter) |
| /support-and-awareness/workplace-mental-health-awareness | Workplace Mental Health Awareness: A Practical Guide - Steady Ground | 68 | 150 | /support-and-awareness/workplace-mental-health-awareness | Article+BreadcrumbList+FAQPage | 1 | title >60: fixed (suffix dropped) |
| /awareness-calendar/eating-disorders-awareness-week | Eating Disorders Awareness Week - Steady Ground | 47 | 96 | /awareness-calendar/eating-disorders-awareness-week | BreadcrumbList | 1 | desc 96: NOT fixed (data/frontmatter) |
| /awareness-calendar/international-mens-health-week | International Men's Health Week - Steady Ground | 47 | 76 | /awareness-calendar/international-mens-health-week | BreadcrumbList | 1 | desc 76: NOT fixed (data/frontmatter) |
| /awareness-calendar/mens-health-month | Men's Health Month - Steady Ground | 34 | 108 | /awareness-calendar/mens-health-month | BreadcrumbList | 1 | desc 108: NOT fixed (data/frontmatter) |
| /awareness-calendar/mental-health-awareness-month | Mental Health Awareness Month - Steady Ground | 45 | 101 | /awareness-calendar/mental-health-awareness-month | BreadcrumbList | 1 | desc 101: NOT fixed (data/frontmatter) |
| /awareness-calendar/mental-health-awareness-week-uk | Mental Health Awareness Week (United Kingdom) - Steady Ground | 61 | 144 | /awareness-calendar/mental-health-awareness-week-uk | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /awareness-calendar/mental-illness-awareness-week | Mental Illness Awareness Week - Steady Ground | 45 | 97 | /awareness-calendar/mental-illness-awareness-week | BreadcrumbList | 1 | desc 97: NOT fixed (data/frontmatter) |
| /awareness-calendar/minority-mental-health-awareness-month | Bebe Moore Campbell National Minority Mental Health Awareness Month - Steady Ground | 83 | 121 | /awareness-calendar/minority-mental-health-awareness-month | BreadcrumbList | 1 | title >60: fixed (suffix dropped) |
| /awareness-calendar/ptsd-awareness-month | PTSD Awareness Month - Steady Ground | 36 | 106 | /awareness-calendar/ptsd-awareness-month | BreadcrumbList | 1 | desc 106: NOT fixed (data/frontmatter) |
| /awareness-calendar/ptsd-screening-day | PTSD Screening Day (formerly PTSD Awareness Day) - Steady Ground | 64 | 110 | /awareness-calendar/ptsd-screening-day | BreadcrumbList | 1 | title >60: fixed (suffix dropped); desc 110: NOT fixed (data/frontmatter) |
| /awareness-calendar/suicide-prevention-awareness-month | Suicide Prevention Awareness Month - Steady Ground | 50 | 95 | /awareness-calendar/suicide-prevention-awareness-month | BreadcrumbList | 1 | desc 95: NOT fixed (data/frontmatter) |
| /awareness-calendar/world-mental-health-day | World Mental Health Day - Steady Ground | 39 | 87 | /awareness-calendar/world-mental-health-day | BreadcrumbList | 1 | desc 87: NOT fixed (data/frontmatter) |
| /awareness-calendar/world-suicide-prevention-day | World Suicide Prevention Day - Steady Ground | 44 | 85 | /awareness-calendar/world-suicide-prevention-day | BreadcrumbList | 1 | desc 85: NOT fixed (data/frontmatter) |
| /mental-health-resources/item/checklist-planning-an-awareness-week | Checklist: Planning a mental health awareness week - Steady Ground | 66 | 77 | /mental-health-resources/item/checklist-planning-an-awareness-week | BreadcrumbList | 1 | title >60: fixed (suffix dropped); desc 77: NOT fixed (data/frontmatter) |
| /mental-health-resources/item/checklist-starting-a-conversation | Checklist: Starting a conversation about mental health - Steady Ground | 70 | 109 | /mental-health-resources/item/checklist-starting-a-conversation | BreadcrumbList | 1 | title >60: fixed (suffix dropped); desc 109: NOT fixed (data/frontmatter) |
| /mental-health-resources/item/poster-ask-listen-stay | Poster: Ask. Listen. Stay. - Steady Ground | 42 | 93 | /mental-health-resources/item/poster-ask-listen-stay | BreadcrumbList | 1 | desc 93: NOT fixed (data/frontmatter) |
| /mental-health-resources/item/poster-mental-health-is-health | Poster: Mental health is health - Steady Ground | 47 | 99 | /mental-health-resources/item/poster-mental-health-is-health | BreadcrumbList | 1 | desc 99: NOT fixed (data/frontmatter) |
| /mental-health-resources/item/poster-stigma-shrinks-when-we-talk | Poster: Stigma shrinks when we talk - Steady Ground | 51 | 97 | /mental-health-resources/item/poster-stigma-shrinks-when-we-talk | BreadcrumbList | 1 | desc 97: NOT fixed (data/frontmatter) |
| /mental-health-resources/item/poster-you-dont-have-to-carry-it-alone | Poster: You don't have to carry it alone - Steady Ground | 56 | 99 | /mental-health-resources/item/poster-you-dont-have-to-carry-it-alone | BreadcrumbList | 1 | desc 99: NOT fixed (data/frontmatter) |
| /mental-health-resources/category/poster | Awareness posters - Steady Ground | 33 | 72 | /mental-health-resources/category/poster | BreadcrumbList | 1 | desc 72: NOT fixed (data/frontmatter); heading skip h1>h3: NOT fixed (card h3 in components) |
| /mental-health-resources/category/checklist | Printable checklists - Steady Ground | 36 | 70 | /mental-health-resources/category/checklist | BreadcrumbList | 1 | desc 70: NOT fixed (data/frontmatter); heading skip h1>h3: NOT fixed (card h3 in components) |
| /mental-health-resources/category/guide | Trusted organizations and guides - Steady Ground | 48 | 98 | /mental-health-resources/category/guide | BreadcrumbList | 1 | desc 98: NOT fixed (data/frontmatter); heading skip h1>h3: NOT fixed (card h3 in components) |
| /search | Search the site | - | - | /search | BreadcrumbList | 1 | noindex (new) |
