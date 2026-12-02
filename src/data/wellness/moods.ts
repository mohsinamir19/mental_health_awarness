/** Mood check-in content. Self-reflection only: no scoring, no diagnosis. */

export type MoodId = "happy" | "sad" | "anxious" | "stressed" | "calm" | "tired" | "overwhelmed" | "motivated";

export interface Mood {
  id: MoodId;
  label: string;
  /** Short descriptor under the label */
  hint: string;
  message: string;
  questions: string[];
  suggestions: string[];
}

export const moods: readonly Mood[] = [
  {
    id: "happy",
    label: "Happy",
    hint: "Light, glad, content",
    message: "It is good to feel good. Take a moment to notice it, so it is easier to find again later.",
    questions: [
      "What helped you feel this way today?",
      "Who or what would you like to share this feeling with?",
      "How does this feeling show up in your body?",
    ],
    suggestions: ["Tell someone about something that went well", "Write it down in the gratitude journal", "Take a short walk and enjoy it"],
  },
  {
    id: "sad",
    label: "Sad",
    hint: "Heavy, low, tearful",
    message: "Sadness is a normal part of life, and it is okay to feel it. Be as kind to yourself as you would be to a friend.",
    questions: [
      "Is there something specific behind this feeling, or does it feel more general?",
      "What would feel like a small comfort right now?",
      "Who could you reach out to, even just to say hello?",
    ],
    suggestions: ["Message or call someone you trust", "Have a warm drink and sit by a window", "Listen to a song that suits the moment"],
  },
  {
    id: "anxious",
    label: "Anxious",
    hint: "Worried, on edge, restless",
    message: "Feeling anxious is uncomfortable, and many people feel it. You do not have to fix everything right now.",
    questions: [
      "What is the worry about, in one sentence?",
      "Is it something you can act on today, or something to set down for now?",
      "What has helped you feel steadier before?",
    ],
    suggestions: ["Try the slow breathing exercise", "Write the worry down, then list one next step", "Step outside for a few minutes"],
  },
  {
    id: "stressed",
    label: "Stressed",
    hint: "Under pressure, tense",
    message: "Stress can be a sign that a lot is being asked of you. Small breaks and clear priorities can help the load feel lighter.",
    questions: [
      "What is the biggest source of pressure today?",
      "What is one thing that can wait or be asked of someone else?",
      "When did you last take a proper break?",
    ],
    suggestions: ["Pick one priority and do only that for 20 minutes", "Stretch or walk for five minutes", "Drink some water and rest your eyes from screens"],
  },
  {
    id: "calm",
    label: "Calm",
    hint: "Settled, at ease",
    message: "A calm moment is worth noticing. Enjoy it without needing to do anything with it.",
    questions: [
      "What helped you feel settled today?",
      "Where in your day could you make room for more of this?",
      "What do you notice around you right now?",
    ],
    suggestions: ["Notice five things you can see or hear", "Write down what helped", "Spend a few quiet minutes outdoors"],
  },
  {
    id: "tired",
    label: "Tired",
    hint: "Drained, low on energy",
    message: "Being tired is a signal worth listening to. Rest is not laziness, it is part of looking after yourself.",
    questions: [
      "Is this more physical tiredness, or more mental or emotional?",
      "What is one thing you can drop or postpone today?",
      "What would a short, real break look like?",
    ],
    suggestions: ["Take a ten-minute rest away from screens", "Drink some water and have a small snack", "Plan an earlier, calmer evening if you can"],
  },
  {
    id: "overwhelmed",
    label: "Overwhelmed",
    hint: "Too much at once",
    message: "When everything feels like too much, shrinking the next step helps. You only need to figure out what comes next, not everything.",
    questions: [
      "If you could list what is on your mind, what are the top three things?",
      "Which one is the smallest to start with?",
      "Is there someone who could help with any part of it?",
    ],
    suggestions: ["Write a brain-dump list, then circle one item", "Take five slow breaths", "Ask someone you trust for help with one thing"],
  },
  {
    id: "motivated",
    label: "Motivated",
    hint: "Energized, ready to go",
    message: "Nice energy. Point it somewhere that matters to you, and remember to pace yourself.",
    questions: [
      "What would you most like to use this energy for?",
      "What is a small first step you can take now?",
      "How will you build in rest so the energy lasts?",
    ],
    suggestions: ["Start the task you have been putting off, for ten minutes", "Set one clear goal for today", "Plan a short break as a reward"],
  },
];

export function getMood(id: string): Mood | undefined {
  return moods.find((m) => m.id === id);
}
