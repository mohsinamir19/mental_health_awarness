/** Original daily wellness challenges. Small, optional, non-clinical. */

export interface Challenge {
  id: string;
  title: string;
  instructions: string;
  /** Rough time needed */
  minutes: number;
  theme: "move" | "connect" | "rest" | "reflect" | "kindness" | "outdoors" | "focus";
}

export const challenges: readonly Challenge[] = [
  { id: "walk-10", title: "A ten-minute walk", instructions: "Walk at an easy pace for ten minutes, indoors or out. Leave your phone in your pocket and notice what you pass.", minutes: 10, theme: "move" },
  { id: "screen-break", title: "Five minutes off screens", instructions: "Put every screen out of sight for five minutes. Look out a window, stretch, or just sit.", minutes: 5, theme: "rest" },
  { id: "message-friend", title: "Say hello to someone", instructions: "Send a short message to a friend or relative you have not talked to lately. It does not need to be long.", minutes: 5, theme: "connect" },
  { id: "good-thing", title: "One good thing", instructions: "Write down one thing that went well today, however small.", minutes: 3, theme: "reflect" },
  { id: "thank-someone", title: "Thank someone", instructions: "Tell one person something specific you appreciate about them, in person or in writing.", minutes: 5, theme: "kindness" },
  { id: "outside-time", title: "Fresh air", instructions: "Spend some time outside today, even by an open door or window if that is what is possible.", minutes: 10, theme: "outdoors" },
  { id: "slow-break", title: "A proper break", instructions: "Take a break with nothing to achieve in it. Make a warm drink and drink it without multitasking.", minutes: 10, theme: "rest" },
  { id: "five-senses", title: "Five senses pause", instructions: "Name five things you can see, four you can feel, three you can hear, two you can smell and one you can taste.", minutes: 3, theme: "focus" },
  { id: "tidy-corner", title: "Tidy one small spot", instructions: "Choose one small area, such as a desk corner or a shelf, and tidy only that.", minutes: 10, theme: "focus" },
  { id: "stretch", title: "Gentle stretch", instructions: "Stretch your neck, shoulders and back slowly for a few minutes. Stop if anything hurts.", minutes: 5, theme: "move" },
  { id: "water-glass", title: "A glass of water", instructions: "Pour a glass of water and drink it slowly. Notice how it feels.", minutes: 2, theme: "rest" },
  { id: "kind-note", title: "Leave a kind note", instructions: "Write a short, kind note for someone to find: a family member, a coworker or a neighbor.", minutes: 5, theme: "kindness" },
  { id: "sky-look", title: "Look at the sky", instructions: "Step outside or to a window and watch the sky for two minutes. Notice colors, clouds and movement.", minutes: 3, theme: "outdoors" },
  { id: "song-joy", title: "Play a song you love", instructions: "Pick a song that makes you feel good and listen to all of it with nothing else going on.", minutes: 5, theme: "rest" },
  { id: "one-task", title: "One thing at a time", instructions: "Choose one task and do only that for 15 minutes, with notifications silenced.", minutes: 15, theme: "focus" },
  { id: "three-breaths", title: "Three slow breaths, three times", instructions: "Three times today, pause and take three slow breaths. Link it to something you already do, such as opening a door.", minutes: 3, theme: "rest" },
  { id: "compliment", title: "Give a sincere compliment", instructions: "Notice something you genuinely admire in someone and tell them.", minutes: 2, theme: "kindness" },
  { id: "kind-self-talk", title: "Speak to yourself kindly", instructions: "Notice one harsh thought about yourself today and rephrase it the way you would to a friend.", minutes: 5, theme: "reflect" },
  { id: "plan-joy", title: "Plan something to look forward to", instructions: "Choose one small thing for later this week, such as a coffee, a call or a walk, and put it on your calendar.", minutes: 5, theme: "reflect" },
  { id: "call-someone", title: "Make a call", instructions: "Call someone instead of texting. Even a five-minute chat counts.", minutes: 10, theme: "connect" },
  { id: "plant-nature", title: "Find something green", instructions: "Spend a few minutes with a plant, a tree or a park. Look closely at one leaf or flower.", minutes: 5, theme: "outdoors" },
  { id: "declutter-inbox", title: "Clear five items", instructions: "Delete or archive five emails, files or photos you no longer need.", minutes: 5, theme: "focus" },
  { id: "early-wind-down", title: "Start winding down early", instructions: "Pick a time tonight to put screens away and do something quiet, such as reading or stretching.", minutes: 20, theme: "rest" },
  { id: "write-worry", title: "Put a worry on paper", instructions: "Write down something that is on your mind, then add one small next step or write that it can wait.", minutes: 5, theme: "reflect" },
  { id: "help-small", title: "Do a small favor", instructions: "Do one small helpful thing for someone without being asked, such as holding a door or making a cup of tea.", minutes: 5, theme: "kindness" },
  { id: "dance-it-out", title: "Move to music", instructions: "Put on music and move however you like for the length of a song or two.", minutes: 8, theme: "move" },
  { id: "meal-mindful", title: "Eat one meal slowly", instructions: "Eat one meal or snack without a screen. Notice the taste and the pace.", minutes: 15, theme: "focus" },
  { id: "gratitude-three", title: "Three appreciations", instructions: "Write down three things you appreciate today. The gratitude journal can hold them.", minutes: 5, theme: "reflect" },
  { id: "park-bench", title: "Sit somewhere outside", instructions: "Find a spot outside, a step, a bench or a balcony, and sit for ten minutes. No goal.", minutes: 10, theme: "outdoors" },
  { id: "ask-how", title: "Ask someone how they really are", instructions: "Ask a person close to you how they are doing, then listen without trying to fix anything.", minutes: 10, theme: "connect" },
  { id: "stairs-stretch", title: "Move every hour", instructions: "Once each hour, stand up and move for a minute. Walk to another room or roll your shoulders.", minutes: 5, theme: "move" },
  { id: "learn-small", title: "Learn one small thing", instructions: "Read about something that interests you for ten minutes, for the pleasure of it.", minutes: 10, theme: "focus" },
  { id: "memory-lane", title: "Remember a good moment", instructions: "Think of a happy memory and recall as many details as you can. Who was there? What did it look like?", minutes: 5, theme: "reflect" },
  { id: "share-meal", title: "Share a drink or meal", instructions: "Invite someone for a coffee, a meal or a walk, in person or on a call.", minutes: 20, theme: "connect" },
  { id: "no-news-hour", title: "A news-free hour", instructions: "Pick one hour today without news or social feeds. Notice how you feel at the end.", minutes: 60, theme: "rest" },
];
