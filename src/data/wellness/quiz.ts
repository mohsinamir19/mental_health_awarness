/**
 * Quiz question bank. Every explanation was fact-checked against pages fetched from
 * NIMH, CDC, WHO, the 988 Lifeline, Veterans Crisis Line, Crisis Text Line, MHA and IASP
 * (see docs/quiz-factcheck.md).
 * `answer` is the index of the correct option in `options` (options are shuffled at runtime).
 */

export type QuizTopicId = "basics" | "awareness" | "myths" | "wellbeing" | "daily-life";

export interface QuizTopic {
  id: QuizTopicId;
  title: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  topic: QuizTopicId;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const quizTopics: readonly QuizTopic[] = [
  { id: "basics", title: "Mental Health Basics", description: "What mental health is and how common it is." },
  { id: "awareness", title: "Mental Health Awareness", description: "Awareness days, months and ways to find help." },
  { id: "myths", title: "Mental Health Myths", description: "Common misunderstandings, corrected." },
  { id: "wellbeing", title: "Emotional Well-Being", description: "Feelings, stress and looking after yourself." },
  { id: "daily-life", title: "Mental Health in Daily Life", description: "Everyday habits, support and conversations." },
];

export const quizQuestions: readonly QuizQuestion[] = [
  // ---------------------------------------------------------------- basics
  {
    id: "b1",
    topic: "basics",
    question: "According to the CDC, which of these does mental health include?",
    options: ["Emotional, psychological and social well-being", "Only the absence of illness", "Only intelligence and memory", "Only how much sleep you get"],
    answer: 0,
    explanation: "The CDC describes mental health as including our emotional, psychological and social well-being, and as a state of well-being that enables us to cope with the stresses of life.",
  },
  {
    id: "b2",
    topic: "basics",
    question: "NIMH says mental health is more than...",
    options: ["Feeling happy all the time", "The absence of a mental illness", "Having a job", "Avoiding stress completely"],
    answer: 1,
    explanation: "NIMH notes that mental health is more than the absence of a mental illness. It includes emotional, psychological and social well-being.",
  },
  {
    id: "b3",
    topic: "basics",
    question: "Which statement about mental health is true?",
    options: ["It stays exactly the same through life", "Life changes can affect it", "Only adults have it", "It is fixed at birth"],
    answer: 1,
    explanation: "The CDC notes that people may experience life changes that affect their mental health, and that even people without a mental health condition can face challenges with it.",
  },
  {
    id: "b4",
    topic: "basics",
    question: "NIMH reports that, in the US, how many adults live with a mental illness?",
    options: ["Fewer than 1 in 100", "About 1 in 50", "More than 1 in 5", "Nearly all adults"],
    answer: 2,
    explanation: "NIMH, citing 2022 survey data, says more than one in five US adults live with a mental illness. It is common.",
  },
  {
    id: "b5",
    topic: "basics",
    question: "The WHO reported that in 2023 about how many people worldwide were living with a mental disorder?",
    options: ["About 1 in 1,000 people", "About 1 in 100 people", "Nearly 1 in 7 people (1.2 billion)", "About half of all people"],
    answer: 2,
    explanation: "WHO states that in 2023, nearly 1 in every 7 people, or 1.2 billion, were living with a mental disorder.",
  },
  {
    id: "b6",
    topic: "basics",
    question: "According to NIMH, a primary care provider can refer you to which kind of professional?",
    options: ["A life coach", "A supplement seller", "A mental health professional, such as a social worker, psychologist or psychiatrist", "A social media influencer"],
    answer: 2,
    explanation: "NIMH says a primary care provider can refer you to a mental health professional, such as a social worker, psychologist or psychiatrist.",
  },
  {
    id: "b7",
    topic: "basics",
    question: "Which of these is a mental health condition, not just a passing feeling?",
    options: ["Feeling nervous before a presentation", "Having a bad day", "Feeling sad after a loss, briefly", "Depression with severe symptoms that affect daily activities"],
    answer: 3,
    explanation: "Everyone feels nervous, sad or low at times. NIMH says depression is different: it can cause severe symptoms that affect how you feel, think and handle daily activities. Only a professional can assess that.",
  },
  {
    id: "b8",
    topic: "basics",
    question: "In the US, what can you do at 988?",
    options: ["Only leave a voicemail", "Order a wellness kit", "Call or text for free, any time", "Book a doctor visit"],
    answer: 2,
    explanation: "The 988 Suicide & Crisis Lifeline offers free, confidential support 24/7 in the US and its territories. You can call, text or chat (988lifeline.org).",
  },
  {
    id: "b9",
    topic: "basics",
    question: "Which one is a source of reliable information on mental health?",
    options: ["An anonymous forum post", "A viral social media video", "An advertisement for a supplement", "NIMH (nimh.nih.gov)"],
    answer: 3,
    explanation: "The National Institute of Mental Health is part of the US National Institutes of Health and publishes information on mental health topics. Check the source before trusting health claims.",
  },
  // ------------------------------------------------------------- awareness
  {
    id: "a1",
    topic: "awareness",
    question: "In the US, which month is Mental Health Awareness Month?",
    options: ["January", "May", "September", "December"],
    answer: 1,
    explanation: "May is Mental Health Awareness Month in the US. Mental Health America founded it in 1949 and leads it every May.",
  },
  {
    id: "a2",
    topic: "awareness",
    question: "On which date is World Mental Health Day observed each year?",
    options: ["March 8", "June 21", "October 10", "December 31"],
    answer: 2,
    explanation: "WHO lists 10 October as World Mental Health Day, observed every year.",
  },
  {
    id: "a3",
    topic: "awareness",
    question: "World Suicide Prevention Day is observed on...",
    options: ["September 10", "April 1", "July 4", "November 11"],
    answer: 0,
    explanation: "World Suicide Prevention Day is on 10 September. It is an initiative of the International Association for Suicide Prevention, with WHO as co-sponsor.",
  },
  {
    id: "a4",
    topic: "awareness",
    question: "How does CDC describe the effect of mental health stigma?",
    options: ["It has no real effect", "It makes people recover faster", "It can prevent or delay people from seeking care", "It only affects teenagers"],
    answer: 2,
    explanation: "CDC says stigma can prevent or delay people from seeking care, or lead them to stop treatment.",
  },
  {
    id: "a5",
    topic: "awareness",
    question: "A US veteran in crisis can dial 988 and then press which number to reach the Veterans Crisis Line?",
    options: ["5", "7", "0", "1"],
    answer: 3,
    explanation: "Dial 988, then press 1 to reach the Veterans Crisis Line. You do not have to be enrolled in VA benefits or health care to connect.",
  },
  {
    id: "a6",
    topic: "awareness",
    question: "What do you text to the Crisis Text Line in the US?",
    options: ["HELLO to 12345", "HELP to 911", "HOME to 741741", "START to 1000"],
    answer: 2,
    explanation: "In the US, text HOME to 741741 to reach the Crisis Text Line, a free, confidential, 24/7 text service.",
  },
  {
    id: "a7",
    topic: "awareness",
    question: "Mental Health Awareness Week, held in May, is the name of an observance in which country?",
    options: ["Australia", "The United Kingdom", "Canada", "Brazil"],
    answer: 1,
    explanation: "Mental Health Awareness Week is run by the Mental Health Foundation in the UK. The US observance is a month, not a week.",
  },
  {
    id: "a8",
    topic: "awareness",
    question: "Which of these is a simple way to help reduce stigma?",
    options: ["Avoiding the topic entirely", "Teasing people who seek help", "Assuming everyone is fine", "Using non-stigmatizing language and having open conversations"],
    answer: 3,
    explanation: "CDC lists non-stigmatizing language and open conversations about mental health among the ways to reduce stigma.",
  },
  {
    id: "a9",
    topic: "awareness",
    question: "July in the US is known as which awareness month?",
    options: ["National Sleep Month", "Brain Injury Month", "Positive Thinking Month", "Bebe Moore Campbell National Minority Mental Health Awareness Month"],
    answer: 3,
    explanation: "July is Bebe Moore Campbell National Minority Mental Health Awareness Month, supported by a 2008 resolution in the US Congress (H.Con.Res.134).",
  },
  // ----------------------------------------------------------------- myths
  {
    id: "m1",
    topic: "myths",
    question: "Myth or fact: mental health conditions are a sign of personal weakness.",
    options: ["Myth", "Fact"],
    answer: 0,
    explanation: "Mental health conditions are health conditions, not a character flaw. The CDC notes that stigma can lead people to blame themselves, which is part of why myths like this matter.",
  },
  {
    id: "m2",
    topic: "myths",
    question: "Myth or fact: mental health problems are rare.",
    options: ["Fact", "Myth"],
    answer: 1,
    explanation: "They are common. NIMH reports more than one in five US adults live with a mental illness, and WHO reports nearly 1 in 7 people worldwide.",
  },
  {
    id: "m3",
    topic: "myths",
    question: "Myth or fact: mental health support is only for people in a crisis.",
    options: ["Myth", "Fact"],
    answer: 0,
    explanation: "Support is not only for crises. NIMH suggests talking with a primary care provider about mental health concerns, and CDC data show 14.0% of US adults received counseling or therapy in 2024.",
  },
  {
    id: "m4",
    topic: "myths",
    question: "Myth or fact: children and teens can have mental health conditions.",
    options: ["Myth", "Fact"],
    answer: 1,
    explanation: "Fact. The CDC reports that nearly 1 in 5 adolescents ages 12-17 have a current, diagnosed mental or behavioral health condition, and WHO counts millions of children and adolescents among those with anxiety and depression.",
  },
  {
    id: "m5",
    topic: "myths",
    question: "Myth or fact: stigma can delay people from getting the care they need.",
    options: ["Myth", "Fact"],
    answer: 1,
    explanation: "Fact. The CDC says stigma can prevent or delay people from seeking care. It also notes that more treatments are available than ever to help people cope, recover and thrive.",
  },
  {
    id: "m6",
    topic: "myths",
    question: "Myth or fact: people with mental health conditions can get better and live full lives.",
    options: ["Fact", "Myth"],
    answer: 0,
    explanation: "Fact. The CDC notes that more treatments are available than ever to help people cope, recover and thrive. Recovery looks different for each person.",
  },
  {
    id: "m7",
    topic: "myths",
    question: "Myth or fact: medication is the only treatment for mental health conditions.",
    options: ["Fact", "Myth"],
    answer: 1,
    explanation: "NIMH says treatment can include therapy, medication, or a combination of the two.",
  },
  {
    id: "m8",
    topic: "myths",
    question: "Myth or fact: a primary care provider can help you take the first step toward mental health support.",
    options: ["Myth", "Fact"],
    answer: 1,
    explanation: "Fact. NIMH says you can talk with a primary care provider about mental health concerns, and they can refer you to a mental health professional.",
  },
  {
    id: "m9",
    topic: "myths",
    question: "Myth or fact: if a friend tells you about a plan to hurt themselves, it is best to keep it a secret.",
    options: ["Fact", "Myth"],
    answer: 1,
    explanation: "The 988 Lifeline advises never keeping it secret. You can contact 988 at any time if a friend is struggling, and in a life-threatening situation call 911.",
  },
  // ------------------------------------------------------------- wellbeing
  {
    id: "w1",
    topic: "wellbeing",
    question: "Which of these is a normal part of life?",
    options: ["Feeling happy every minute", "Never feeling stressed", "Feeling a range of emotions, including sad or anxious ones", "Feeling nothing"],
    answer: 2,
    explanation: "NIMH notes that feeling anxious is a normal part of life, and ordinary low moods usually pass. If severe or distressing symptoms last 2 weeks or more, NIMH suggests seeking help.",
  },
  {
    id: "w2",
    topic: "wellbeing",
    question: "Which habit is generally good for emotional well-being?",
    options: ["Skipping sleep to get more done", "Regular sleep and physical activity", "Isolating from everyone", "Ignoring all feelings"],
    answer: 1,
    explanation: "NIMH recommends keeping a sleep schedule, being active and reaching out to friends or family for support as ways to care for your mental health.",
  },
  {
    id: "w3",
    topic: "wellbeing",
    question: "Which is a healthy way to cope with stress, according to NIMH?",
    options: ["Pretend it is not there", "Take it out on others", "Wait until it explodes", "Talk to someone you trust or keep a journal"],
    answer: 3,
    explanation: "NIMH suggests reaching out to friends or family who help you cope in a positive way, and keeping a journal.",
  },
  {
    id: "w4",
    topic: "wellbeing",
    question: "NIMH says just 30 minutes of what, every day, can boost your mood and improve your health?",
    options: ["Scrolling", "Walking", "Skipping meals", "Staying up late"],
    answer: 1,
    explanation: "NIMH says 30 minutes of walking every day can boost your mood and improve your health, and shorter bouts of exercise still count.",
  },
  {
    id: "w5",
    topic: "wellbeing",
    question: "According to NIMH, which is a sign it may be time to seek help from a professional?",
    options: ["Having one ordinary bad day", "Feeling mildly bored", "Disliking a Monday", "Severe or distressing symptoms lasting 2 weeks or more"],
    answer: 3,
    explanation: "NIMH advises seeking help if you have severe or distressing symptoms that have lasted 2 weeks or more. A primary care provider is a good place to start.",
  },
  {
    id: "w6",
    topic: "wellbeing",
    question: "Which of these is a short-term way to settle in a stressful moment?",
    options: ["Holding your breath", "Rushing faster", "Skipping meals", "Slow, steady breathing"],
    answer: 3,
    explanation: "NIMH lists relaxation exercises such as deep breathing among ways to manage stress. It is a self-care step, not a treatment.",
  },
  {
    id: "w7",
    topic: "wellbeing",
    question: "Why can connecting with other people support well-being?",
    options: ["It has no effect", "Social connection is part of mental health and can ease stress", "It always makes things worse", "It replaces all other care"],
    answer: 1,
    explanation: "The CDC includes social well-being as part of mental health, and NIMH encourages reaching out to friends or family for emotional support.",
  },
  {
    id: "w8",
    topic: "wellbeing",
    question: "Which statement about stress and anxiety is accurate?",
    options: ["Stress is never harmful", "Stress only affects the mind", "Only adults feel stress", "Anxiety that does not go away can affect sleep and the body"],
    answer: 3,
    explanation: "NIMH says that if anxiety does not go away and starts to interfere with your life, it could affect your health, including sleep and the immune, digestive and cardiovascular systems.",
  },
  {
    id: "w9",
    topic: "wellbeing",
    question: "NIMH notes that blue light from screens can make it harder to do what?",
    options: ["Fall asleep", "Walk", "Drink water", "Read"],
    answer: 0,
    explanation: "NIMH advises sticking to a sleep schedule and notes that blue light from screens can make it harder to fall asleep.",
  },
  // ------------------------------------------------------------- daily life
  {
    id: "d1",
    topic: "daily-life",
    question: "How can you support a friend who says they are struggling?",
    options: ["Tell them to snap out of it", "Change the subject", "Listen openly and ask how you can help", "Share their story widely"],
    answer: 2,
    explanation: "The 988 Lifeline advises being direct and talking openly, and says you can contact 988 at any time if a friend is struggling. Dismissing someone can shut the conversation down.",
  },
  {
    id: "d2",
    topic: "daily-life",
    question: "Which tool can help you find treatment providers in the US?",
    options: ["A random classified ad", "FindTreatment.gov", "A weather app", "A game store"],
    answer: 1,
    explanation: "FindTreatment.gov is SAMHSA's locator for mental health and substance use treatment services in the US.",
  },
  {
    id: "d3",
    topic: "daily-life",
    question: "Which daily routine does NIMH suggest for caring for your mental health?",
    options: ["Skipping meals to save time", "Eating healthy, regular meals and staying hydrated", "Working without breaks", "Avoiding all plans"],
    answer: 1,
    explanation: "NIMH recommends eating healthy, regular meals, staying hydrated, and scheduling regular times for healthy activities you enjoy.",
  },
  {
    id: "d4",
    topic: "daily-life",
    question: "If you have a mental health concern, who does NIMH suggest you can talk to first?",
    options: ["No one, ever", "A stranger online", "A supplement seller", "A primary care provider"],
    answer: 3,
    explanation: "NIMH says you can talk with a primary care provider about mental health concerns, and they can refer you to a qualified mental health professional.",
  },
  {
    id: "d5",
    topic: "daily-life",
    question: "If someone you know is in immediate danger of harming themselves, what should you do?",
    options: ["Wait and see", "Post about it online", "Promise to keep it secret", "Call 911, or call or text 988 for support"],
    answer: 3,
    explanation: "NIMH says to call 911 in life-threatening situations. The 988 Lifeline (call or text) is also there if you or a friend is struggling, and 988 advises never keeping a plan to self-harm secret.",
  },
  {
    id: "d6",
    topic: "daily-life",
    question: "How does the 988 Lifeline advise you to talk about suicide with a friend you are worried about?",
    options: ["Be direct and talk openly and matter-of-factly", "Hint and hope they bring it up", "Avoid the word entirely", "Wait a few months"],
    answer: 0,
    explanation: "The 988 Lifeline says to be direct and talk openly and matter-of-factly. Asking is the first of its five action steps.",
  },
  {
    id: "d7",
    topic: "daily-life",
    question: "Which of these is a helpful way to prepare for sleep?",
    options: ["Scrolling news late into the night", "A large caffeinated drink", "Working until you fall asleep", "A regular sleep schedule with screens put away"],
    answer: 3,
    explanation: "NIMH advises sticking to a sleep schedule and notes that blue light from screens can make it harder to fall asleep. It also suggests limiting excess caffeine.",
  },
  {
    id: "d8",
    topic: "daily-life",
    question: "What is true about talking to a therapist or counselor?",
    options: ["It means you have failed", "Many people use it, not only in crises", "It is only for severe illness", "It never helps"],
    answer: 1,
    explanation: "CDC data show many US adults receive counseling or therapy (14.0% in 2024). It is a common way to get support.",
  },
  {
    id: "d9",
    topic: "daily-life",
    question: "In 2024, about what share of US adults took medication for their mental health in the past 12 months, per CDC?",
    options: ["About 19%", "About 1%", "About 60%", "Almost none"],
    answer: 0,
    explanation: "CDC's National Center for Health Statistics reports 19.3% of US adults took medication for their mental health in 2024. Treatment is common.",
  },
];

export function questionsForTopic(topic: QuizTopicId): QuizQuestion[] {
  return quizQuestions.filter((q) => q.topic === topic);
}
