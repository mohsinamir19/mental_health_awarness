# Competitor tags and style (live DOM inspection, desktop 1920px viewport)

Method: read-only JS against the live DOM in Chrome, plus one viewport screenshot per page. Query strings stripped from URLs. Items marked "unverified" could not be confirmed. Word counts are approximate (p + li text inside main).

## 1. NAMI
- Requested: /mental-health-awareness. Final URL: https://www.nami.org/stay-connected/events/awareness-events/mental-health-awareness-month/ (redirect; the old URL is a vanity redirect).
- Title: "Mental Health Awareness Month | NAMI" (~38 chars)
- Meta description: "Mental Health Awareness Month provides a chance to stand with your community and show that no one struggles alone." (~115 chars)
- Canonical: self (the final URL). Robots: index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1
- og:*: none found (no og:title/description/image in DOM). twitter:card: none. lang: en-US
- JSON-LD (Yoast-style @graph): WebPage (datePublished, dateModified, breadcrumb, primaryImageOfPage), ImageObject, BreadcrumbList, WebSite (SearchAction), Organization (logo, telephone, legalName). No Article, FAQPage, or Event.
- H1: "Mental Health Awareness Month"
- Outline: H2 "Stigma grows in silence. Healing begins in community." > H3 "Turning Silence Into Connection"; H2 "Your Story Can Spark Healing"; H2 "Join the Conversation. Amplify the Movement." > H3 "Sample Captions to Make It Your Own"; H2 "Healing Begins in Community" > H3 x6 (Find Your Local NAMI, Become an Advocate, Connect with the NAMI HelpLine, Volunteer with NAMI, Register for a NAMIWalks, Contact the 988 Suicide & Crisis Lifeline)
- Words ~546. Images 19, 0 missing alt attribute. FAQ section: no. Byline: no. Reviewer: no. Visible date: no (dateModified only in schema).
- Style: body Work Sans 18px, line-height 25.2px (1.4); h1 Work Sans 48px/600 white on hero; text #000 on white; link rgb(12,73,156) blue; primary button white fill, blue text, 60px radius (pill); text column ~512px wide.
- Hero: full-width blue-to-teal gradient band with breadcrumb and H1 left-aligned, no imagery in hero. Orange Donate pill in nav.
- Screenshot: blue/teal gradient palette, orange accent. Cluttered: a large promo banner (NAMI Yule) pushes the nav down, plus a modal-like overlay and side tab at load. Content column is narrow and text-led.

## 2. Mental Health America (MHA)
- Requested: /may. Final URL: https://mhanational.org/mental-health-month/ (redirect)
- Title: "Mental Health Month 2026 | Mental Health America"
- Meta description: "Mental Health America founded Mental Health Awareness Month in 1949 and has led the effort every May to promote mental wellness nationwide." (~140 chars)
- Canonical: self. Robots: same permissive Yoast string as NAMI.
- og:title/description match title/meta; og:image = MHM-2026-Banner-scaled.jpg (with width/height/type); twitter:card summary_large_image; twitter label/data present. lang en-US.
- JSON-LD: WebPage, ImageObject, BreadcrumbList, WebSite, Organization (Yoast graph). No Article/FAQ/Event.
- H1: "Mental Health Month 2026" (shown at 80px)
- Outline: H2 "Get involved"; H2 "Mental Health Month resources"; H2 "Take a mental health test"; H2 "Help us have more good days, together"; H2 "Subscribe to our newsletter". No H3s.
- Words ~245. Images 40, 0 missing alt. FAQ no, byline no, reviewer no, visible date no.
- Style: body Poppins 16px/24px (1.5); h1 Poppins 80px/600 white; text #242424; transparent body bg over light grey; link white in hero; primary button green rgb(46,97,64) with white text, 50px radius; content container no max-width on p, text ~531px.
- Hero: dark green/olive gradient with left-aligned H1 + intro, right-side masonry grid of candid people photos. Theme line "More Good Days, Together".
- Screenshot: green/olive/teal palette, coral Donate Now accent. Cluttered: announcement bar plus a "Double Your Impact" donation modal on load covering the hero.

## 3. National Council for Mental Wellbeing
- Final URL: https://www.thenationalcouncil.org/mental-health-awareness-month/ (no redirect)
- Title: "Mental Health Awareness Month 2026 - National Council"
- Meta description: "We are proud to recognize Mental Health Awareness Month this May, bringing attention to mental health issues and helping reduce stigma." (~135 chars)
- Canonical: self. Robots: permissive Yoast string.
- og:title "Mental Health Awareness Month 2026"; og:description = meta; og:image = 25.04.22_MHFAM-graphics-1.png (2025 upload, so stale for a 2026 page); twitter:card summary_large_image; twitter:site set. lang en-US.
- JSON-LD: WebPage, ImageObject, BreadcrumbList, WebSite, Organization. No Article/FAQPage even though headings are question-style.
- H1: "Mental Health Awareness Month 2026"
- Outline (question-led H2s): What is Mental Health Awareness Month? / Why Do We Support Mental Health Awareness Month? / What Are Some Key Facts About Mental Health? / How Can I Support Mental Health Awareness? / How Can I Help Protect Access to Care? / How Can I Help Raise Awareness in My Community? / How Can I Stay Informed of Mental Health News? > H3 "Take advantage of our newsletters, and resources:", H3 "Explore these Mental Health First Aid resources:"
- Words ~967 (longest of the three). Images 11, 0 missing alt. No FAQ markup/label, no byline, no reviewer, no visible date.
- Style: body "Ideal Sans"/Open Sans/Arial 16px/20.8px (1.3, tight); h1 48px/600 black; body text rgb(83,96,95) grey-teal on white (low contrast for long copy); button white with black text, 6px radius; content column ~916px with a left sticky sub-nav.
- Hero: beige textured band with breadcrumb and left-aligned H1; two-column body with a square promo graphic floated right.
- Screenshot: orange/navy/cream palette, flat illustration style. Cleanest of the three, no popups seen, but thin grey body text and a dated, text-heavy layout.

## 4. BetterHelp
- Requested: https://www.betterhelp.com/advice/general/mental-health-awareness
- Result: redirected to https://www.betterhelp.com/404/ ("Page not found"). The URL no longer exists, so no SEO tags exist to capture. Title "Page not found", no meta description/robots found. Not evaded or retried.
- Styling not captured for an article (unverified). The 404 shell shows a white site with pale-green pill CTAs, dark green logo/illustration, and a full-width privacy/consent banner at the bottom. Unverified for article templates: reviewer/author bylines (BetterHelp commonly shows these, but I did not see them).

## Takeaways for us
Title/meta patterns:
- All three live pages use "Topic [Year] | Org" (or "- Org") titles under ~60 chars and 115-140 char descriptions with a plain mission statement. MHA's description leads with a credibility fact (founded 1949).
- Only 2 of 3 set og tags properly; NAMI has none. A complete og + summary_large_image set with a fresh 2026 image is table stakes, and the National Council's og:image is a 2025 file.
- Year-in-title (2026) is used by MHA and National Council; NAMI omits it.

Schema gaps (all four):
- Every site ships only the generic Yoast graph (WebPage, BreadcrumbList, WebSite, Organization). None use Article/NewsArticle, FAQPage, Event, SpecialAnnouncement, or MedicalWebPage, and none show author or reviewer. Add Article with author/reviewer/datePublished/dateModified, FAQPage (National Council already writes question H2s but has no markup), and Organization with sameAs plus crisis-line contactPoint.
- No visible published/updated date or reviewer byline on any page. A visible "Last reviewed" line with clinician name is an E-E-A-T gap we can fill.
- No FAQ blocks anywhere.

Design weaknesses to beat:
- Popups and banners dominate first view (NAMI promo banner and overlay, MHA donation modal plus announcement bar). Ship a clean, modal-free first screen.
- Thin content: MHA ~245 words, NAMI ~546. Only the National Council goes near 1,000. A 1,200-1,800 word guide with FAQ would out-cover all.
- Tight or low-contrast body type (National Council 1.3 line-height, grey text; NAMI 1.4). Use 17-18px body, 1.6-1.7 line-height, AA+ contrast, 65-75ch measure.
- Heroes are either text-on-gradient (NAMI) or a busy photo grid (MHA). A calm hero with a clear primary action (find help / 988 / share) and a visible date beats donation-first layouts.
- MHA's 80px H1 and NAMI's 48px white-on-gradient are fine; keep headings mobile-safe.
- Crisis resources: only NAMI surfaces 988 in an H3. Put 988 above the fold in ours.
