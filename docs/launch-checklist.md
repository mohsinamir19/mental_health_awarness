# Launch checklist

Tick each item on the production URL, not localhost.

## SEO and technical

- [ ] `NEXT_PUBLIC_SITE_URL` set to the exact production URL (https, no trailing slash) and site redeployed.
- [ ] Pages are indexable: no unexpected `noindex` (only `/search` should be noindex).
- [ ] Canonical on every page points to its own production URL; pillar canonical is `/mental-health-awareness`.
- [ ] `/sitemap.xml` lists only production URLs and only published content; no `localhost`.
- [ ] `/robots.txt` allows `/`, disallows `/api/` and `/search`, and points to the sitemap.
- [ ] Structured data passes Google Rich Results Test (search.google.com/test/rich-results) for the home page, the pillar, one condition article, one article with FAQs and one calendar event. Also check with the Schema Markup Validator.
- [ ] Lighthouse (mobile, Chrome DevTools) on home, one article, calendar and resources: aim for Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100. Investigate anything lower.
- [ ] Mobile test on a real phone: menu, search, tables scroll, tap targets, no horizontal scrolling.
- [ ] Broken-link check of internal links and the external references (a crawler or `curl -I` loop). Note that samhsa.gov, nami.org and 988lifeline.org block automated requests (HTTP 403), so verify those in a browser.
- [ ] Custom 404 page appears for a bad URL and returns status 404.
- [ ] Open Graph and Twitter previews look right (share the URL in a chat app or use a preview debugger). Default image is `public/images/og-default.png` (1200x630).
- [ ] The `/resources` redirect to `/mental-health-resources` works.
- [ ] Search Console property verified and sitemap submitted.
- [ ] Unique title and meta description on every page (see `docs/seo-audit.md`; re-run after the final build).

## Content

- [ ] All published articles pass the pre-publish checklist in `docs/CONTENT-GUIDE.md`.
- [ ] Every statistic shows its data year and links to its source.
- [ ] Items still marked UNVERIFIED in `docs/research-verified.md` are either re-checked against the primary source or not on the site (for example 2027 observance dates, the newest NSDUH figures, the exact 988 launch day, the LGBTQ+ youth 988 option).
- [ ] Calendar events with unconfirmed dates carry `dateNeedsVerification: true`.
- [ ] Calendar dates for the current and next year checked.
- [ ] Downloads in `public/downloads/` are original or authorized, with a license line in the resource JSON.

## Legal and medical

- [ ] Privacy policy and terms are DRAFTS. Have a qualified lawyer review them before launch and adjust them to your real operator, jurisdiction and contact details.
- [ ] Medical review is pending on all articles. Do not claim medical review or reviewer credentials anywhere until a qualified professional has actually reviewed the text and the frontmatter and `/authors`, `/about`, `/medical-review-policy` pages reflect that.
- [ ] Contact form: `/api/contact` validates input but stores and sends nothing. Before launch either connect it to email delivery (for example an email API or a form service, with spam protection and rate limiting) or replace the form with a published email address. Do not leave a form that appears to send messages while discarding them.
- [ ] Decide on the real brand: "Steady Ground" is a placeholder. Change it in `src/config/site.ts`, replace `public/images/logo.png`, `public/images/og-default.png` and `src/app/icon.svg`, and check the name is not already a registered mark or domain you cannot use.
- [ ] Real publisher/author information: the byline and publisher are "Steady Ground Editorial Team". Add a real organization name, contact and any real people (with their consent and true credentials) on `/about` and `/authors`.
- [ ] 988 information is present in the site header, footer, on every article and on crisis-adjacent pages, and its wording still matches the official 988 Lifeline site.

## Accessibility

- [ ] Keyboard only: skip link works, focus is always visible, menu, tabs, quiz and word search are operable without a mouse.
- [ ] Screen reader spot check (NVDA, VoiceOver) of an article and a Mind & Wellness activity.
- [ ] Color contrast passes (Lighthouse or axe); text zooms to 200% without breaking.
- [ ] One H1 per page, headings in order, images have meaningful alt text, form fields have labels and error messages.
- [ ] Animations respect reduced motion (check the breathing exercise with the OS setting on).

## Known limitations

- The site name is a placeholder and logo/brand are provisional.
- There is no backend: the contact form stores and sends nothing, and there is no newsletter, accounts or comments.
- Mind & Wellness tools (mood check-in, gratitude journal, challenge streaks, quiz progress) save only in the visitor's browser localStorage. Clearing browser data or switching device loses it.
- Medical review is pending; there is no named reviewer.
- Privacy policy and terms are unreviewed drafts.
- Some statistics come from older national surveys because newer figures could not be confirmed (for example NIMH's page still shows 2022 data). They are labeled with their year.
- Several facts remain UNVERIFIED in `docs/research-verified.md`, mostly where samhsa.gov, nami.org or 988lifeline.org blocked automated checks, and 2027 observance dates that organizers have not yet published.
- No analytics, no CSP header (documented as a follow-up in `docs/DEPLOYMENT.md`), and no automated tests beyond the Mind & Wellness data checks script.
- US audience only; no translations.
