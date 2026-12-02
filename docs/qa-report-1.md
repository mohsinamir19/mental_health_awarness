# QA Report 1: Steady Ground (production build, localhost:3100)

Method: read-only review in Chrome, 2026-12-03. Pages crawled via fetch (55 same-origin pages reached from nav/footer/sitemap), plus hands-on use of all 7 activities, calendar search/filter/month view, contact form validation, and mobile menu. The Chrome window could not be resized (viewport stayed 1920 wide), so 390 and 1440 were tested by loading each page in a same-origin iframe of that width (media queries respond to the iframe width). The impeccable critique pass was done inline (no separate sub-agents; no detector run since this task is read-only), so design judgments are by eye.

Test data created (mood check-in, gratitude entry, challenge completion) was removed from localStorage afterwards.

## P0: broken functionality, wrong or missing content

1. **Header "Search the site" links to /search, which returns 404.** Every page, desktop and mobile. The icon is in the main header next to the nav. Fix: build /search, or remove the icon until it exists.
2. **11 pages link to /mental-health-basics/mental-health-awareness, which is 404** (correctly, since the article lives at /mental-health-awareness). Offenders: the homepage (3 links: "Understanding Mental Health" list, featured card, "Read more") and 10 /awareness-calendar/<slug> pages (eating-disorders-awareness-week, mental-health-awareness-month, mental-health-awareness-week-uk, mental-illness-awareness-week, minority-mental-health-awareness-month, ptsd-awareness-month, ptsd-screening-day, suicide-prevention-awareness-month, world-mental-health-day, world-suicide-prevention-day). Clicking the flagship article from the homepage hits a 404. Fix: point those hrefs to /mental-health-awareness (single source for the article URL).
3. **sitemap.xml lists the 404 URL and omits the real one.** It contains /mental-health-basics/mental-health-awareness and does not contain /mental-health-awareness. Also omits /authors and /mind-and-wellness/word-search (other 27 listed URLs are 200). Fix: generate sitemap from the same route list as the page.
4. **Article hero image is a 404.** /images/mental-health-awareness.svg does not exist (public/images has only logo.png, og-default.png, resources/). On /mental-health-awareness (desktop and mobile) the hero is a large blank area with a broken-image icon under the byline; on the homepage "Featured Educational Articles" the lead card shows raw alt text on a grey block. This is the site's main article. Fix: add the file or point at an existing asset; add an onError fallback.
5. **Homepage "Next up" card shows garbled dates.** "February 22 to 2027 (day: 28)" and "May 10 to 2027 (day: 16)" (desktop and mobile). /awareness-calendar renders the same data correctly ("February 22 to 28, 2027"). Fix: use the same date formatter as the calendar.
6. **Word search throws a React hydration error (#418) on every load** (console exception, reproduced 3 of 3). Related symptom: the first mouse drag after a fresh load did nothing (reproduced 2 of 2), the second drag registered ("Found CARE"). Keyboard selection worked first time (Enter on H, ArrowRight x3, Enter: "Found HOPE", "2 of 13 found"). Likely server/client text mismatch in the grid or its labels. Fix: make the puzzle deterministic between server and client (or generate after mount).

## P1: visible quality problems

1. **Footer column headings are invisible.** "Learn", "Mind & Wellness", "About this site", "Legal" (h2, class text-paper) compute to rgb(29,92,99) on a rgb(29,92,99) background (contrast 1.00). Every page. Fix: correct the token so the headings use the light colour, or remove them visually only with an sr-only class if intentional.
2. **Calendar: search term is ignored in Month view.** Typed "menzzz" (zero results in List view), switched to Month, February 2027 still shows "Eating Disorders Awareness Week" with the search box still containing "menzzz". Either apply the filter in Month view or clear/disable the search there.
3. **Every article says "Published/Updated December 3, 2026"** (all cards on the home page, article bylines, authors). Identical dates across everything read as generated, and the "updated" claim is unverifiable. Use real dates or drop the stamp.
4. **Privacy policy is labelled "Draft for legal review"** and says it has not been reviewed. Fine internally, not shippable; also About is thin (about 1.4k characters of body text).
5. **Generic placeholder art on article cards.** Four of five featured cards on the home page use the same concentric-ellipse pattern with a corner icon. It reads as a placeholder, and the home page has only one real illustration (the hero).
6. **Header nav wraps to two lines** at 1440 ("Mental Health / Basics", "Awareness / Months", "Mental Health / Conditions", "Support & / Awareness", "Mind & / Wellness"), and the dropdown chevrons for Awareness Months and Mind & Wellness sit detached from their labels. Looks cramped for a 7-item bar; shorten labels or tighten gaps.
7. **Home page right-hand voids.** "Understanding Mental Health" uses a narrow left column with the right half empty; the Mind & Wellness panel stretches with a large empty bottom half (cards in the right column are matched to the taller left list). Rebalance or fill.
8. **In-page link to a missing anchor.** /support-and-awareness/mental-health-awareness-activities links to #try-the-mind-wellness-tools (twice) but the heading id is try-the-mind--wellness-tools (double hyphen, caused by the "&" slug). Link does nothing.

## P2: polish

1. Canonicals, JSON-LD, sitemap and robots all hard-code http://localhost:3000 (self-referencing path is correct: /mental-health-awareness canonical points to its own path). Confirm the production base URL env var is set at build time or all canonicals/sitemap/og:image will point at localhost.
2. Heading order: h1 followed directly by h3 on /awareness-calendar, /mental-health-resources, /mental-health-basics, /awareness-months, /support-and-awareness, /mental-health-resources/category/* (cards use h3 before any h2). Exactly one h1 on all pages checked. Fix card heading levels.
3. Tap targets: header "Call" and "text 988" links are 26x16 / 57x16 px, in-body list links about 25px tall, and word-search cells are 25x25 px on mobile (WCAG 2.2 minimum 24 passes, 44 recommended). The 988 strip on mobile is the one place larger targets matter.
4. Footer link text "988lifeline.org" points to chat.988lifeline.org; text and destination disagree.
5. After deleting a gratitude entry, focus drops to BODY (lost focus context for keyboard users). Return focus to the list heading or the next entry.
6. Dropdown keyboard behaviour is good (Enter opens, Escape closes and returns focus to the trigger) but ArrowDown does nothing; fine for a disclosure pattern, just note it is not a menu pattern.
7. "Poster: Stigma / shrinks when we talk" has a forced line break in the card title; hero headline also uses a manual break ("Supporting, / and Promoting").
8. Contact form honeypot is correctly hidden (off-screen, tabindex -1, aria-hidden). Validation shows an inline message ("Please enter a message of 10 to 3000 characters."); I did not submit.
9. Mobile calendar: the filter panel (search, type, month, view) fills a whole screen before any result. Consider collapsing filters into a disclosure.
10. Calendar list has no entries between now (Dec 2026) and February 2027; the empty December month shows an honest empty state with "Jump to next observance", which is good, but the home "Next up" gap may look sparse.

## Checks that passed

- **Links:** all 53 other crawled URLs return 200 (nav, footer, activities, categories, calendar entries, policies, authors). Only /search and /mental-health-basics/mental-health-awareness are 404 (the latter is expected as a route but is linked and in the sitemap, see P0).
- **/mental-health-awareness:** 200, one h1, canonical points to itself (/mental-health-awareness).
- **Images:** 20 img elements across crawled pages, none missing alt (the one broken file has alt). Only the one missing file noted above.
- **Console:** no site errors on home, calendar, article, contact, mood, quiz, breathing, gratitude, challenge, myth vs fact. Only the word-search hydration exception. Chrome extension noise (MaxListeners, ObjectMultiplex) ignored.
- **Horizontal overflow:** none at 390 or 1440 on any of the 19 pages tested; the two wide data tables (article, awareness month) sit inside overflow-x:auto wrappers.
- **Contrast:** automated check on 7 pages found only the footer headings failing.
- **988:** present on every one of the 55 pages (top strip, footer, crisis panel). Facts are accurate: "call or text 988", free, confidential, 24/7, chat via 988lifeline.org, 911 for immediate danger, Crisis Text Line "text HOME to 741741", SAMHSA helpline correctly described as not a crisis line. Links are tel:988, sms:988, https://chat.988lifeline.org. The contact page warns the form is not monitored and repeats 988.

## Activities (hands-on)

- **Mood check-in:** picked Calm, added note "test", saved; entry shows in history, persists after reload (localStorage steadyground:v1:mood-history), per-entry delete button has an aria-label.
- **Quiz:** topic and 5/8 question choice, per-answer feedback with explanation ("Correct"/"Your answer" labels, not colour only), progress, results with full review. Worked end to end.
- **Breathing:** start, pause (aria-live "Paused."), resume/restart, session timer, soft-sound toggle. Worked.
- **Gratitude journal:** save, edit ("Entry updated." status), delete with inline confirm ("Delete this entry? Delete / Keep it"), empty state returns, export and clear-all present. Worked.
- **Daily challenge:** mark complete, "Undo", count and "Completed so far" update. Worked.
- **Myth vs Fact:** 10 statements, feedback with source link, "See my score" results screen (6/10 = 60%). Worked.
- **Word search:** see P0 item 6. Mouse drag worked on second attempt, keyboard selection worked.

## What works well

- Clear, calm visual identity: deep teal, warm paper background, one orange accent, serif display headings with a sans body; hero illustration and the mono-line poster thumbnails on the resources page feel authored rather than stock.
- The resources page (filters, printable posters with previews, trusted-organisation cards with plain descriptions) is the strongest page.
- Safety handling is consistently good: persistent 988 strip, closing crisis panel, disclaimers that are specific ("not for emergencies and no one monitors it in real time").
- Interactive tools are private by design (device-only storage stated up front), have no accounts, honest empty states, inline confirmations, and aria-live status messages.
- Calendar is honest about uncertainty (recognition labels, "Dates calculated, confirm with organizer"), with working list/month views, type and month filters, and an empty-search recovery ("Clear filters").
- Mobile layout is clean: no horizontal overflow on any page, working menu with accordion sections, month view collapses to a readable list.
- Article reading experience: sticky "On this page" TOC on desktop and a collapsible one on mobile, readable measure, comparison tables that scroll rather than break.
