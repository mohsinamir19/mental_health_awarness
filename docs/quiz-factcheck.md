# Quiz and Myth vs Fact fact-check (2026-12-03)

Scope: quiz.ts (45 questions), myths.ts (32 statements), moods.ts, challenges.ts, prompts.ts (no health claims beyond self-care prompts). Total checked: 77 quiz/myth items plus 3 files of self-care text.

Pages fetched and read this session: nimh.nih.gov (caring-for-your-mental-health, find-help, suicide-prevention, statistics/mental-illness, depression, anxiety-disorders, ADHD, PTSD, bipolar, OCD, eating-disorders, so-stressed-out fact sheet), cdc.gov (mental-health/about, mental-health/stigma, nchs db564), who.int (mental-disorders fact sheet, strengthening-our-response, world-mental-health-day), 988lifeline.org (about, help-someone-else), veteranscrisisline.net, crisistextline.org, mhanational.org/mental-health-month, iasp.info/wspd/about. Not fetchable: samhsa.gov, nami.org, medlineplus.gov, findtreatment.gov (page body empty).

## Changed items

| Item | Before | After | Why | Source |
|---|---|---|---|---|
| b6 (replaced) | Psychiatrists can prescribe medication | NIMH: primary care provider can refer you to a social worker, psychologist or psychiatrist | "Prescribe" not stated on any fetched page | https://www.nimh.nih.gov/health/find-help |
| m5 (replaced) | "People with mental illness are usually violent" (explanation had a stray double period, no source) | Stigma can delay care (Fact) | No fetched source on violence | https://www.cdc.gov/mental-health/stigma/index.html |
| m9 (replaced) | Asking about suicide does not put the idea in their head | Keeping a friend's plan to self-harm secret (Myth) | "Asking does not cause suicidal thoughts" not stated by 988 or NIMH | https://988lifeline.org/help-someone-else/ |
| m8 (replaced) | Can tell by looking | Primary care provider as first step (Fact) | "Invisible conditions" unsourced | https://www.nimh.nih.gov/health/find-help |
| w4 (replaced) | Self-compassion | 30 minutes of walking | Unsourced | https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health |
| w9 (replaced) | "Break into one small step" | Blue light and falling asleep | Unsourced | same as above |
| d3 (replaced) | Screen breaks protect attention | Regular meals and hydration | Unsourced | same as above |
| d4 (replaced) | Healthy boundaries | Primary care provider as first contact | Unsourced | same as above |
| d6 (replaced) | Conversation starter wording | 988 advice to be direct | Unsourced | https://988lifeline.org/help-someone-else/ |
| d9 (replaced) | Social media habits | 19.3% took medication (2024) | Unsourced | https://www.cdc.gov/nchs/products/databriefs/db564.htm |
| s7 (reworded) | Ref NIMH anxiety, "across age groups" | WHO: 146 million children and adolescents with anxiety | NIMH page did not state it | https://www.who.int/news-room/fact-sheets/detail/mental-disorders |
| s8 | "symptoms last at least two weeks" | NIMH wording on severe symptoms vs low moods | Two weeks not on the depression page | https://www.nimh.nih.gov/health/topics/depression |
| s13 (replaced) | Must be in life-threatening emergency to call 988 | Can only contact 988 for someone else (Myth) | Original claim not stated verbatim | https://988lifeline.org/help-someone-else/ |
| s14 | "can be diagnosed in adults" | Symptoms begin in childhood, usually continue into adulthood | Adult diagnosis not stated | https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd |
| s16 | "Distinct episodes ... differ from normal ups and downs" | NIMH manic and depressive episode wording | Contrast with normal mood not stated | https://www.nimh.nih.gov/health/topics/bipolar-disorder |
| s17 | "not simply a preference for tidiness" | NIMH definition only | Neatness not mentioned by NIMH | https://www.nimh.nih.gov/health/topics/obsessive-compulsive-disorder-ocd |
| s18 | "Lifestyle choice", "serious, treatable medical illnesses" | "Not serious and cannot be treated" (Myth); "serious illnesses ... can be treated successfully" | Quote not on page; "choice" not addressed | https://www.nimh.nih.gov/health/topics/eating-disorders |
| s19, s23 (replaced), s20, s22, s24, s25 (replaced), s26 (replaced), s28, s29, s30, s31 (replaced), s32 (replaced) | Statements on lifetime change, stress, therapy, treatment, visibility, age/income, parenting, "sign of strength" | Reworded or replaced with statements matching CDC, NIMH, WHO or 988 text | Original wording went beyond fetched pages (for example "bad parenting", "all income levels", "sign of strength") | CDC/NIMH/WHO/988 URLs listed in myths.ts |
| a2 | "first observed in 1992" | Removed | WHO page gives no origin year | https://www.who.int/campaigns/world-mental-health-day |
| a4, a5, a6, a8, a1, a3, a9, b1, b3, b7, b8, b9, w1-w3, w5-w8, d1, d5, d7, d8, m1-m4, m6, m7 | Explanations | Reworded to match fetched text (for example CDC "prevent or delay" care, 988 "do not have to be enrolled", NIMH "2 weeks or more") | Tighten to source | URLs as above |
| Answer positions | Almost all correct answers at index 0 | Spread across 0-3 | Variety | n/a |
| moods.ts stressed | "Stress is a sign..." | "Stress can be a sign..." | Softer, not absolute | n/a |

## Left UNSUPPORTED or partially supported

- FindTreatment.gov described as "SAMHSA's locator" (b/d2, s21): fetched page body was empty and SAMHSA blocks automated fetches. Marked VERIFIED in docs/research-verified.md only.
- a7 (UK Mental Health Awareness Week, Mental Health Foundation) and a9 (July minority month, 2008 resolution H.Con.Res.134): rely on search excerpts recorded in docs/research-verified.md, not re-fetched.
- NIMH statistic "more than one in five" is 2022 data; the CDC about page says "nearly 1 in 5". Both cited as written.
- "Violence" and "asking about suicide is safe" claims were removed, not sourced. No fetched page on either.
- moods.ts, challenges.ts, prompts.ts: self-care suggestions (walks, breathing, journaling) carry no stated health claims and were left otherwise unchanged.

Checks run: verify.mjs passed, tsc --noEmit clean, eslint src/data clean.
