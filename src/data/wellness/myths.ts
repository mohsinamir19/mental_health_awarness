/**
 * Myth vs Fact statements. Every reference is a page that was fetched and read during the fact-check
 * (see docs/quiz-factcheck.md) or is marked VERIFIED in docs/research-verified.md.
 * `isFact` true means the statement as written is accurate.
 */

export interface MythReference {
  label: string;
  url: string;
}

export interface MythStatement {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
  reference: MythReference;
}

const CDC_ABOUT: MythReference = { label: "CDC: About Mental Health", url: "https://www.cdc.gov/mental-health/about/index.html" };
const CDC_STIGMA: MythReference = { label: "CDC: Mental Health Stigma", url: "https://www.cdc.gov/mental-health/stigma/index.html" };
const NIMH_CARING: MythReference = { label: "NIMH: Caring for Your Mental Health", url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" };
const NIMH_FIND: MythReference = { label: "NIMH: Find Help for Mental Illnesses", url: "https://www.nimh.nih.gov/health/find-help" };
const NIMH_STATS: MythReference = { label: "NIMH: Mental Illness statistics", url: "https://www.nimh.nih.gov/health/statistics/mental-illness" };
const WHO_DISORDERS: MythReference = { label: "WHO: Mental disorders fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders" };
const NCHS: MythReference = { label: "CDC NCHS Data Brief 564", url: "https://www.cdc.gov/nchs/products/databriefs/db564.htm" };
const LIFELINE: MythReference = { label: "988 Lifeline: About", url: "https://988lifeline.org/about/" };
const LIFELINE_HELP: MythReference = { label: "988 Lifeline: Help Someone Else", url: "https://988lifeline.org/help-someone-else/" };
const FIND: MythReference = { label: "FindTreatment.gov", url: "https://findtreatment.gov/" };
const NIMH_ANX: MythReference = { label: "NIMH: Anxiety Disorders", url: "https://www.nimh.nih.gov/health/topics/anxiety-disorders" };
const NIMH_DEP: MythReference = { label: "NIMH: Depression", url: "https://www.nimh.nih.gov/health/topics/depression" };
const NIMH_ADHD: MythReference = { label: "NIMH: ADHD", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd" };
const NIMH_PTSD: MythReference = { label: "NIMH: PTSD", url: "https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd" };
const NIMH_BIPOLAR: MythReference = { label: "NIMH: Bipolar Disorder", url: "https://www.nimh.nih.gov/health/topics/bipolar-disorder" };
const NIMH_OCD: MythReference = { label: "NIMH: OCD", url: "https://www.nimh.nih.gov/health/topics/obsessive-compulsive-disorder-ocd" };
const NIMH_ED: MythReference = { label: "NIMH: Eating Disorders", url: "https://www.nimh.nih.gov/health/topics/eating-disorders" };
const NIMH_STRESS: MythReference = { label: "NIMH: I'm So Stressed Out fact sheet", url: "https://www.nimh.nih.gov/health/publications/so-stressed-out-fact-sheet" };

export const mythStatements: readonly MythStatement[] = [
  { id: "s1", statement: "Mental health is just the absence of mental illness.", isFact: false, explanation: "NIMH says mental health is more than the absence of a mental illness. The CDC adds that it includes emotional, psychological and social well-being.", reference: NIMH_CARING },
  { id: "s2", statement: "Mental health includes emotional, psychological and social well-being.", isFact: true, explanation: "This is how the CDC describes mental health. It also describes it as a state of well-being that enables us to cope with the stresses of life.", reference: CDC_ABOUT },
  { id: "s3", statement: "Mental illness is rare.", isFact: false, explanation: "NIMH reports that more than one in five US adults live with a mental illness (2022 survey data). It is common.", reference: NIMH_STATS },
  { id: "s4", statement: "Worldwide, mental disorders affect a large share of the population: nearly 1 in 7 people in 2023.", isFact: true, explanation: "WHO estimated that in 2023 nearly 1 in every 7 people, or 1.2 billion, were living with a mental disorder.", reference: WHO_DISORDERS },
  { id: "s5", statement: "Stigma can keep people from getting the care they need.", isFact: true, explanation: "The CDC notes that stigma can prevent or delay people from seeking care, or lead them to stop treatment.", reference: CDC_STIGMA },
  { id: "s6", statement: "A mental health condition is a sign of personal weakness or poor character.", isFact: false, explanation: "Mental health conditions are health conditions, not a character flaw. The CDC notes that stigma can lead people to blame themselves, which is why this myth does harm.", reference: CDC_STIGMA },
  { id: "s7", statement: "Only adults experience anxiety disorders.", isFact: false, explanation: "WHO estimates that 470 million people were living with an anxiety disorder, including 146 million children and adolescents.", reference: WHO_DISORDERS },
  { id: "s8", statement: "Depression is more than just feeling sad for a few days.", isFact: true, explanation: "NIMH says ordinary low moods usually pass with time, while depression can cause severe symptoms that affect how you feel, think and handle daily activities.", reference: NIMH_DEP },
  { id: "s9", statement: "People with a mental illness can never recover.", isFact: false, explanation: "The CDC notes that more treatments are available than ever to help people cope, recover and thrive. Recovery looks different for each person.", reference: CDC_STIGMA },
  { id: "s10", statement: "Talking with a counselor or therapist is common.", isFact: true, explanation: "In 2024, 14.0% of US adults reported receiving counseling or therapy from a mental health professional in the past 12 months, per CDC data.", reference: NCHS },
  { id: "s11", statement: "Taking medication for mental health reasons is unusual.", isFact: false, explanation: "In 2024, 19.3% of US adults reported taking medication for their mental health in the past 12 months, per CDC data.", reference: NCHS },
  { id: "s12", statement: "You can call or text 988 for free, any time, in the US.", isFact: true, explanation: "The 988 Suicide & Crisis Lifeline offers free, confidential support 24 hours a day, 7 days a week, with call, text and chat options.", reference: LIFELINE },
  { id: "s13", statement: "You can only contact 988 if you are worried about someone else, never for yourself.", isFact: false, explanation: "The 988 Lifeline offers emotional support to anyone who needs it, and its site also has a section for helping someone else. You can contact 988 at any time if a friend is struggling.", reference: LIFELINE_HELP },
  { id: "s14", statement: "ADHD is something that only affects children.", isFact: false, explanation: "NIMH says ADHD symptoms begin in childhood and usually continue into the teen years and adulthood.", reference: NIMH_ADHD },
  { id: "s15", statement: "Experiencing trauma always leads to PTSD.", isFact: false, explanation: "NIMH says most people who experience a dangerous event do not develop PTSD, and that many people have some symptoms that lessen over time.", reference: NIMH_PTSD },
  { id: "s16", statement: "Bipolar disorder is the same as ordinary mood swings.", isFact: false, explanation: "NIMH describes bipolar disorder as clear shifts in mood, energy, activity levels and concentration, including manic episodes of extremely up or irritable mood and depressive episodes of very low mood.", reference: NIMH_BIPOLAR },
  { id: "s17", statement: "OCD is just being very neat and tidy.", isFact: false, explanation: "NIMH defines OCD as uncontrollable, recurring thoughts (obsessions), repetitive and excessive behaviors (compulsions), or both. The symptoms are often time-consuming and can cause significant distress.", reference: NIMH_OCD },
  { id: "s18", statement: "Eating disorders are not serious and cannot be treated.", isFact: false, explanation: "NIMH describes eating disorders as serious illnesses and says they can be treated successfully.", reference: NIMH_ED },
  { id: "s19", statement: "Life changes can affect a person's mental health.", isFact: true, explanation: "The CDC notes that people may experience life changes that affect their mental health, and that people without a mental health condition can still face challenges with it.", reference: CDC_ABOUT },
  { id: "s20", statement: "Anxiety that does not go away can affect your health.", isFact: true, explanation: "NIMH says that if anxiety does not go away and begins to interfere with your life, it could affect your health, including sleep and the immune, digestive and cardiovascular systems.", reference: NIMH_STRESS },
  { id: "s21", statement: "You can find mental health treatment providers near you using an online locator run by the US government.", isFact: true, explanation: "FindTreatment.gov is SAMHSA's locator for mental health and substance use treatment services.", reference: FIND },
  { id: "s22", statement: "Mental health support is only for people in a severe crisis.", isFact: false, explanation: "NIMH suggests talking with a primary care provider about mental health concerns, and CDC data show 14.0% of US adults received counseling or therapy in 2024.", reference: NIMH_CARING },
  { id: "s23", statement: "Only people with a diagnosed condition ever face challenges with their mental health.", isFact: false, explanation: "The CDC notes that people who do not have a mental health condition may still face challenges with their mental health.", reference: CDC_ABOUT },
  { id: "s24", statement: "Treating a mental health condition always means taking medication.", isFact: false, explanation: "NIMH says treatment can include therapy (virtual or in person), medication, or a combination of the two.", reference: NIMH_FIND },
  { id: "s25", statement: "If you are worried about your mental health, a primary care provider can help you find a mental health professional.", isFact: true, explanation: "NIMH says a primary care provider can refer you to a mental health professional, such as a social worker, psychologist or psychiatrist.", reference: NIMH_FIND },
  { id: "s26", statement: "Anxiety and depressive disorders are the most common mental disorders worldwide.", isFact: true, explanation: "WHO reports that anxiety and depressive disorders are the most common mental disorders.", reference: WHO_DISORDERS },
  { id: "s27", statement: "Getting regular physical activity and sleep can support mental well-being.", isFact: true, explanation: "NIMH says 30 minutes of walking a day can boost your mood and improve your health, and advises sticking to a sleep schedule.", reference: NIMH_CARING },
  { id: "s28", statement: "Talking openly with a friend who is struggling will only make things worse.", isFact: false, explanation: "The 988 Lifeline advises being direct and talking openly with a friend who is struggling. The CDC also lists open conversations about mental health as a way to reduce stigma.", reference: LIFELINE_HELP },
  { id: "s29", statement: "Anxiety disorders are more than normal worry, and effective treatment exists.", isFact: true, explanation: "NIMH says feeling anxious is normal, but anxiety disorders involve more than occasional worry or fear. WHO says effective psychological treatment exists, and medicines may also be considered.", reference: WHO_DISORDERS },
  { id: "s30", statement: "Feeling anxious sometimes means you have an anxiety disorder.", isFact: false, explanation: "NIMH says feeling anxious is a normal part of life. Anxiety disorders involve more than occasional worry or fear: it does not go away and can get worse over time.", reference: NIMH_ANX },
  { id: "s31", statement: "Mental health stigma has no effect on whether people seek help.", isFact: false, explanation: "The CDC says stigma can prevent or delay people from seeking care. Open conversations and non-stigmatizing language help reduce it.", reference: CDC_STIGMA },
  { id: "s32", statement: "Mental disorders are only a problem in a few countries.", isFact: false, explanation: "WHO estimated that nearly 1 in every 7 people around the world, or 1.2 billion, were living with a mental disorder in 2023.", reference: WHO_DISORDERS },
];
