/** The seven Mind & Wellness activities. Copy and SEO text live here, not in UI. */

export type ActivitySlug =
  | "mood-check-in"
  | "mental-health-quiz"
  | "breathing-exercise"
  | "gratitude-journal"
  | "daily-challenge"
  | "myth-vs-fact"
  | "word-search";

export interface RelatedLink {
  href: string;
  label: string;
}

export interface Activity {
  slug: ActivitySlug;
  href: string;
  /** Short label for nav/cards */
  name: string;
  /** H1 on the activity page */
  heading: string;
  /** <title> without site suffix */
  seoTitle: string;
  seoDescription: string;
  /** Card blurb */
  blurb: string;
  /** Page intro paragraph */
  intro: string;
  /** "About this activity" paragraphs */
  about: string[];
  minutes: string;
  icon: "Smile" | "CircleHelp" | "Wind" | "NotebookPen" | "Flag" | "Scale" | "Grid3x3";
  related: RelatedLink[];
}

const AWARENESS: RelatedLink = {
  href: "/mental-health-awareness",
  label: "Mental health awareness: what it is and why it matters",
};
const WHAT_IS: RelatedLink = { href: "/mental-health-basics/what-is-mental-health", label: "What is mental health?" };
const MYTHS: RelatedLink = {
  href: "/mental-health-basics/mental-health-myths-and-facts",
  label: "Mental health myths and facts",
};
const ACTIVITIES: RelatedLink = {
  href: "/support-and-awareness/mental-health-awareness-activities",
  label: "Mental health awareness activities",
};

export const activities: readonly Activity[] = [
  {
    slug: "mood-check-in",
    href: "/mind-and-wellness/mood-check-in",
    name: "Daily Mood Check-in",
    heading: "Daily Mood Check-in",
    seoTitle: "Daily Mood Check-in: Private Reflection",
    seoDescription:
      "Name how you feel, answer a few gentle reflection questions and keep a private mood history on your own device. Self-reflection, not an assessment.",
    blurb: "Name how you feel, reflect for a minute, and keep a private history.",
    intro:
      "Pause and notice how you are doing right now. Pick the word that fits best, read a few gentle prompts, and add a note if you like. Everything stays on this device.",
    about: [
      "Putting a name to a feeling is a small, practical habit. This check-in offers eight common moods, a supportive message, two or three reflection questions and a few everyday ideas to try.",
      "It is a self-reflection exercise only. It does not measure, screen for or diagnose anything, and it cannot replace talking with a health professional. Your history is saved in this browser and is never sent anywhere.",
    ],
    minutes: "1-3 min",
    icon: "Smile",
    related: [WHAT_IS, AWARENESS, ACTIVITIES],
  },
  {
    slug: "mental-health-quiz",
    href: "/mind-and-wellness/mental-health-quiz",
    name: "Mental Health Quiz",
    heading: "Mental Health Knowledge Quiz",
    seoTitle: "Mental Health Quiz by Topic",
    seoDescription:
      "Pick a topic and answer 5 or 8 multiple-choice questions about mental health basics, awareness, myths and well-being, with an explanation after every answer.",
    blurb: "Five topics, a large question bank, and an explanation after every answer.",
    intro:
      "Choose a topic and answer a short run of questions. You get the explanation straight after each answer, and a full review at the end. Each run draws different questions, so try again.",
    about: [
      "The quiz covers five topics: mental health basics, awareness, myths, emotional well-being and mental health in daily life. Questions are drawn at random from a larger bank and answers are shuffled each time.",
      "Explanations rely on public health sources such as NIMH, CDC and WHO. The quiz is for learning only and is not a test of your own mental health.",
    ],
    minutes: "3-5 min",
    icon: "CircleHelp",
    related: [WHAT_IS, MYTHS, AWARENESS],
  },
  {
    slug: "breathing-exercise",
    href: "/mind-and-wellness/breathing-exercise",
    name: "Guided Breathing",
    heading: "Guided Breathing Exercise",
    seoTitle: "Guided Breathing Exercise",
    seoDescription:
      "A gentle breathing pacer with an animated circle, three patterns (slow, box and 4-7-8), a session timer and optional soft sound. Stop whenever you like.",
    blurb: "A slow, animated pacer with three gentle patterns and a quiet timer.",
    intro:
      "Follow the circle as it grows and settles. Choose a pattern, press start, and stop at any point. There is nothing to achieve here.",
    about: [
      "Paced breathing is a common way to take a short, quiet break. This tool gives you a visual pacer, an optional soft tone and a session timer. It does not treat or cure any condition.",
      "If you feel dizzy, uncomfortable or anxious while breathing in a set pattern, stop and breathe normally. The 4-7-8 pattern is longer, so go gently or skip it.",
    ],
    minutes: "2-10 min",
    icon: "Wind",
    related: [WHAT_IS, ACTIVITIES, AWARENESS],
  },
  {
    slug: "gratitude-journal",
    href: "/mind-and-wellness/gratitude-journal",
    name: "Gratitude Journal",
    heading: "Gratitude Journal",
    seoTitle: "Gratitude Journal: a private daily journal",
    seoDescription:
      "Write three things you appreciate, use optional prompts and look back through a simple history. Entries stay on your device. No account needed.",
    blurb: "Write three things you appreciate. Private, saved only on this device.",
    intro:
      "Write down three things you appreciate today, big or small. Use a prompt if you are stuck. Your entries stay in this browser and nobody else can read them.",
    about: [
      "A gratitude journal is a simple reflection habit: you notice and write down what went well or what you value. It is not a treatment, and it is fine to skip days.",
      "Entries are stored only on this device, in this browser. You can edit or delete any entry, export everything as a file, or clear it all. Clearing your browser data will also remove them.",
    ],
    minutes: "2-5 min",
    icon: "NotebookPen",
    related: [AWARENESS, WHAT_IS, ACTIVITIES],
  },
  {
    slug: "daily-challenge",
    href: "/mind-and-wellness/daily-challenge",
    name: "Daily Wellness Challenge",
    heading: "Daily Wellness Challenge",
    seoTitle: "Daily Wellness Challenge",
    seoDescription:
      "A new small, original wellness challenge every day, with a completion history and a gentle streak counter. No pressure and no guilt for missed days.",
    blurb: "One small, doable idea each day. Missed days are simply days off.",
    intro:
      "Each day brings one small idea, such as a short walk or a message to a friend. Try it if it suits you today. If not, tomorrow brings a new one.",
    about: [
      "The challenges come from a hand-written list of more than thirty everyday actions. The one you see depends on today's date, so everyone gets the same challenge on the same day.",
      "The streak counter is only a gentle note of how many days in a row you have completed. Missing a day is normal and does not erase your history. Progress is stored on this device only.",
    ],
    minutes: "5-15 min",
    icon: "Flag",
    related: [ACTIVITIES, AWARENESS, WHAT_IS],
  },
  {
    slug: "myth-vs-fact",
    href: "/mind-and-wellness/myth-vs-fact",
    name: "Myth vs Fact",
    heading: "Mental Health Myth vs Fact",
    seoTitle: "Mental Health Myth vs Fact Game",
    seoDescription:
      "Decide whether each mental health statement is a myth or a fact, then read the reasoning and a credible source. Includes a score and replay.",
    blurb: "Myth or fact? Decide, then see the reasoning and a trusted source.",
    intro:
      "You will see one statement at a time. Decide if it is a myth or a fact, then read why, with a link to a reliable source if you want to dig deeper.",
    about: [
      "Misunderstandings can add to stigma and keep people from seeking support. This game goes through common ones and explains what the evidence says, using sources such as CDC, NIMH and WHO.",
      "Each round draws ten statements at random from a bank of more than thirty. For the long version, see our article on mental health myths and facts.",
    ],
    minutes: "3-5 min",
    icon: "Scale",
    related: [MYTHS, WHAT_IS, AWARENESS],
  },
  {
    slug: "word-search",
    href: "/mind-and-wellness/word-search",
    name: "Mental Health Word Search",
    heading: "Mental Health Word Search",
    seoTitle: "Mental Health Word Search Puzzle",
    seoDescription:
      "A free, playable word search with mental health awareness words such as empathy, resilience and mindfulness. Works with mouse, touch and keyboard.",
    blurb: "A relaxing puzzle with words like empathy, hope and resilience.",
    intro:
      "Find the hidden words by dragging across the letters, or use the arrow keys and Enter on a keyboard. Take your time. There is no clock.",
    about: [
      "Each puzzle hides the ten core words plus a few extras, placed across, down and diagonally. A new puzzle is built every time you ask for one.",
      "Word searches are a low-key way to pause and talk about awareness vocabulary with friends, classes or teams. See our activities guide for more ideas.",
    ],
    minutes: "5-10 min",
    icon: "Grid3x3",
    related: [ACTIVITIES, AWARENESS, WHAT_IS],
  },
];

export function getActivity(slug: ActivitySlug): Activity {
  const a = activities.find((x) => x.slug === slug);
  if (!a) throw new Error(`Unknown activity ${slug}`);
  return a;
}
