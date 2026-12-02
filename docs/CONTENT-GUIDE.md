# Content guide

For editors who are not developers. All content is plain files in `src/content` and `src/data/wellness`. Changes go live after the site is rebuilt and deployed (on Vercel, after the change is pushed to GitHub). This is a health information site: accuracy comes before speed.

## 1. Add a new article

1. Pick the category and create a file `src/content/articles/<category>/<slug>.mdx`. The file name should equal the `slug`.

| Category folder | Use for |
|---|---|
| `mental-health-basics` | Core explainers (what is mental health, myths) |
| `awareness-months` | Awareness month and day articles |
| `mental-health-conditions` | Condition overviews |
| `support-and-awareness` | Stigma, workplace, activities, how to help |
| `mental-health-by-audience` | Articles for a specific group (folder does not exist yet; create it) |
| `mental-health-resources` | Resource pages are normally JSON (section 3), not MDX |

2. Start from a copy of an existing article such as `src/content/articles/mental-health-conditions/depression.mdx`.
3. The article URL becomes `/<category>/<slug>`. Slugs: lowercase, hyphens, no dates.

### Frontmatter reference

Dates use `YYYY-MM-DD`.

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Becomes the page H1. |
| `slug` | Yes | Matches the file name. |
| `description` | Yes | Meta description. Aim for 120-155 characters. Must be unique per page. |
| `seoTitle` | No | Overrides `title` in the browser tab and search results. Keep it at or under 60 characters. If `title | Steady Ground` would exceed 60 characters the site suffix is dropped automatically. |
| `focusKeyword` | Yes | One primary phrase. Do not repeat it unnaturally. |
| `relatedKeywords` | No | List of supporting phrases. |
| `category` | Yes | One of the six category slugs above; must match the folder. |
| `template` | No | `standard`, `awareness-month`, `condition` or `resource`. Defaults to standard. Currently all use the same article layout; the value is used for grouping on category pages. |
| `author` | Yes | Use `Steady Ground Editorial Team` unless a real, consenting person is credited. Never invent a person. |
| `publishedDate` | Yes | Date first published. |
| `updatedDate` | No | Set it whenever you make a meaningful change. It feeds the sitemap. |
| `featuredImage` | No | Path under `public`, e.g. `/images/my-image.svg`. |
| `featuredImageAlt` | If image | Describe what the image shows. |
| `readingTime` | No | Minutes. Calculated from the text if omitted. |
| `references` | Yes | See "References" below. |
| `relatedSlugs` | Yes | Slugs of other published articles (any category). Can be `[]`. |
| `medicalReview` | Yes | See "Medical review workflow". |
| `status` | Yes | `draft` or `published`. Missing means draft. |
| `faq` | No | Exists in the type, but the FAQ shown on the page comes from the body (see below). |

### Example

```mdx
---
title: "Example Topic: What It Is and Where to Find Support"
slug: "example-topic"
seoTitle: "Example Topic: What It Is and Where to Find Help"
description: "A plain-language overview of the example topic, what the major health agencies say about it, and where to find support in the US."
focusKeyword: "example topic"
relatedKeywords:
  - "example topic symptoms"
category: "support-and-awareness"
template: "standard"
author: "Steady Ground Editorial Team"
publishedDate: "2027-01-15"
featuredImage: "/images/example-topic.svg"
featuredImageAlt: "Illustration of two people talking at a table in calm green tones"
medicalReview:
  status: "pending"
references:
  - title: "Caring for Your Mental Health"
    url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
    publisher: "National Institute of Mental Health (NIMH)"
    year: 2024
    accessed: "2027-01-10"
relatedSlugs:
  - "what-is-mental-health"
  - "ways-to-reduce-mental-health-stigma"
status: "draft"
---

Opening paragraph. Do not repeat the title as an H1: the page already renders one.

## First section

Text. Link to the pillar as [mental health awareness](/mental-health-awareness).

## Frequently Asked Questions

### What is the example topic?

A short, direct answer in plain text.

### Where can I get support?

Call or text 988 in the US. Free, confidential, 24/7.
```

### Body rules

- Do not write an H1 (`# ...`) in the body. The layout supplies the single H1 from `title`. Start with H2; use H3 beneath.
- Tables and lists (GitHub-flavored Markdown) work. Headings get anchor links automatically.
- Do not use custom JSX components in articles; only standard Markdown is mapped.

### FAQ and FAQPage schema

Add an H2 titled exactly `## Frequently Asked Questions` near the end. Each question is an H3, followed by its answer text. The site reads this section and generates FAQPage structured data only for questions visible on the page. If the section is absent, no FAQ schema is produced. Keep answers short plain text (links and bold are stripped in the schema). Do not add FAQs just to target keywords.

### References

Every factual claim should trace to a reference in the frontmatter. Each entry:

```yaml
- title: "Name of the page or report"
  url: "https://..."
  publisher: "NIMH"
  year: 2022               # year of the data, shown next to statistics
  accessed: "2027-01-10"   # date an editor last checked it
```

Prefer NIMH, SAMHSA, CDC, WHO and NAMI, then other credible sources. Only cite pages you have actually opened. Check `docs/research-verified.md` first: items marked UNVERIFIED there must be re-checked against the primary source before use.

### Medical review workflow

- Every new article starts as `medicalReview: { status: "pending" }`. The page then shows "Editorial review pending".
- Change to `reviewed` only after a qualified professional has genuinely reviewed the final text, and fill all three details:

```yaml
medicalReview:
  status: "reviewed"
  reviewerName: "Real Name"
  reviewerCredentials: "Real credentials, e.g. licensed psychologist (PhD)"
  reviewedDate: "2027-03-02"
```

- Never invent a reviewer, credential or date. If the text changes materially after review, set it back to `pending` until re-reviewed.
- The public wording is on the `/medical-review-policy` page.

### Draft, publish, unpublish

- `status: "draft"` keeps the article out of pages, search and the sitemap. Locally, `SHOW_DRAFTS=1` in `.env.local` shows drafts under `npm run dev`.
- Change to `published` when the pre-publish checklist (end of this guide) is done.
- To unpublish, set `status: "draft"` and deploy. If the URL was already indexed, consider whether a redirect is needed (see `next.config.ts`).

### Images and alt text

- Put images in `public/images/` (resource previews in `public/images/resources/`) and reference them with a leading slash.
- Use only images you created or are licensed to use. Avoid stock photos that imply a diagnosis or a real patient.
- Alt text: describe what is shown in one sentence. Do not start with "image of" and do not stuff keywords.

### Internal linking

- Use root-relative links such as `/mental-health-conditions/depression`.
- Pillar special case: the pillar article lives only at `/mental-health-awareness`. Always link to that URL. Never write `/mental-health-basics/mental-health-awareness`; that is not the public URL.
- Link only to pages that exist and are published. Use descriptive link text, not "click here".
- Use `relatedSlugs` for the related-articles block (slug only, no path).

### Automatic blocks

Every article automatically shows a table of contents, author box, medical review status, references, the "Need support now?" 988 block and an educational disclaimer. Do not paste a duplicate 988 block, but do mention 988 in the text where the topic involves crisis, self-harm or suicide.

## 2. Add a calendar event

Create `src/content/events/<slug>.json`. Copy `world-mental-health-day.json` or `mental-health-awareness-month.json`.

| Field | Notes |
|---|---|
| `slug`, `name` | URL becomes `/awareness-calendar/<slug>`. |
| `type` | `month`, `week` or `day`. |
| `recognition` | See below. |
| `organizer` | Who designates it, e.g. "Mental Health America". |
| `recurrence` | For yearly observances (preferred, avoids stale dates). |
| `startDate`, `endDate` | One-off ISO dates, used instead of `recurrence`. |
| `summary`, `whyObserved` | Plain, sourced text. Do not state an origin year you have not verified. |
| `activities` | List of short suggestions. |
| `relatedArticleSlugs` | Slugs of published articles. |
| `sources` | List of `{ title, url, publisher, verifiedDate }`. At least one. `verifiedDate` is the day you checked the dates against it. |
| `status` | `draft` or `published`. |
| `dateNeedsVerification` | `true` if the date has not been confirmed against an official source. Remove only after verifying. |

### Recurrence rules

All use `"frequency": "yearly"` plus a `month` (1-12) and one of:

- Fixed day: `"day": 10` (World Mental Health Day is month 10, day 10).
- Whole month: `"wholeMonth": true` (for example May).
- Nth weekday: `"nth": 1, "weekday": 1` for the first Monday. `weekday` is 0 (Sunday) to 6 (Saturday); `nth: -1` means last. Add `"durationDays": 7` for a week.

### Recognition values

| Value | Meaning |
|---|---|
| `federal` | Established by US federal law, proclamation or agency. Use only when verified. |
| `organization` | Led by a nonprofit or agency (for example Mental Health America, NAMI, the VA National Center for PTSD). |
| `international` | Observed globally, for example supported by WHO or an international body. |
| `independent` | Informal or community observance with no official body. |

Never present an organization-led day as "official" or "national" unless a source says so. UK-only observances must say UK in the name or summary.

## 3. Add a resource

Create `src/content/resources/<slug>.json`.

| Field | Notes |
|---|---|
| `slug`, `title`, `description` | Description says what the resource is and who made it. |
| `category` | `guide`, `poster`, `checklist`, `campaign-planning`, `social-media`, `school`, `workplace`. |
| `linkType` | `download` (a file we host) or `external` (link to another site). |
| `url` | `/downloads/<file>` for downloads; full `https://` URL for external. |
| `fileType` | `pdf`, `png`, `docx`, `html` or `svg` (downloads). |
| `previewImage`, `previewImageAlt` | Optional; image in `public/images/resources/`. |
| `license` | Required. State exactly why we may distribute it. |
| `publisher`, `publishedDate`, `updatedDate` | Optional. |
| `status` | `draft` or `published`. |

Downloads: place the file in `public/downloads/`. Download items get their own page at `/mental-health-resources/item/<slug>`. The old `/resources` URLs redirect to `/mental-health-resources`.

Licensing rule: host a file only if it is original work made for this site or you hold written authorization from the owner. For anything else use `linkType: "external"` and link to the owner's page. Never re-host other organizations' PDFs or posters without permission, and do not copy their text.

## 4. Mind & Wellness data

These are TypeScript files in `src/data/wellness/`. Keep the existing format exactly (commas, quotes).

- Quiz questions (`quiz.ts`): add an object to `quizQuestions` with a unique `id` (for example `b9`), `topic` (`basics`, `awareness`, `myths`, `wellbeing`, `daily-life`), `question`, four `options`, `answer` (index of the correct option, starting at 0; options are shuffled when shown) and an `explanation` based on a verified source.
- Myths (`myths.ts`): add `{ id, statement, isFact, explanation, reference }`. `isFact: true` means the statement as written is accurate. The reference must be a URL marked VERIFIED in `docs/research-verified.md`.
- Challenges (`challenges.ts`): add `{ id, title, instructions, minutes, theme }`. Themes: `move`, `connect`, `rest`, `reflect`, `kindness`, `outdoors`, `focus`. Keep them small, optional and non-clinical.
- Other files: `moods.ts`, `prompts.ts`, `wordsearch.ts`, `activities.ts` (page titles and copy).
- After editing, run `node src/data/wellness/__checks__/verify.mjs` (needs Node 22.18+ or 24) to check IDs and counts.

These tools keep data only in the visitor's own browser (localStorage). Nothing is sent to a server.

## 5. Editorial rules (summary of prompt.txt sections 8 and 19)

Do:
- Treat everything as high-stakes health content (YMYL). Write natural, original explanations that answer the real search intent.
- Cite authoritative sources (NIMH, SAMHSA, CDC, WHO, NAMI) and give the data year with every statistic.
- Include an educational disclaimer and point to 988 where relevant.
- Leave medical review as pending until a qualified professional has actually reviewed.

Do not:
- Diagnose readers, promise cures, advise stopping medication, or present general information as personal treatment.
- Invent statistics, quotations, sources, citations, author credentials, medical reviewers, reviews or testimonials.
- Use fear-based messaging or misleading medical imagery.
- Copy text from other sites.
- Create thin pages or near-duplicate articles for keyword variations, stuff keywords into headings, or make the site look like an auto-generated article farm.

## 6. Pre-publish checklist

- [ ] Every fact, number and date checked against the primary source (open the page itself). Statistics show their data year.
- [ ] No invented stats, quotes, sources, people or credentials.
- [ ] Anything marked UNVERIFIED in `docs/research-verified.md` re-checked or left out.
- [ ] 988 mentioned in the text where the topic touches crisis, self-harm or suicide.
- [ ] Title unique; `seoTitle` or title at most 60 characters.
- [ ] Description unique and about 120-155 characters.
- [ ] One H1 only (the layout's); body starts at H2; heading levels do not skip.
- [ ] Featured image and other images have alt text.
- [ ] Internal links work; pillar linked as `/mental-health-awareness`.
- [ ] `relatedSlugs` point to published articles.
- [ ] Medical review status is accurate (`pending` unless truly reviewed).
- [ ] `updatedDate` set if editing an existing page.
- [ ] `status: "published"` set last. Run `npm run build` and `npm run lint` locally before pushing.
