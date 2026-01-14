
import { SlideContent } from './types';

export const PRAXIS_RESOURCES = [
  { name: "Teachers Test Prep - Practice", url: "https://www.teacherstestprep.com/praxis-core-practice-tests" },
  { name: "240 Tutoring", url: "https://www.240tutoring.com/praxis-prep/praxis-core-practice-test/" },
  { name: "Mometrix Academy", url: "https://www.mometrix.com/academy/praxis-core-practice-test/" },
  { name: "Tests.com Practice", url: "https://www.tests.com/practice/PRAXIS-Test" },
  { name: "Study Guide PDF", url: "https://writingcenter.appstate.edu/sites/writingcenter.appstate.edu/files/praxis_sample_writing_prompts_2015.pdf" }
];

export const SLIDES: SlideContent[] = [
  {
    id: 'intro',
    type: 'intro',
    title: 'The Professional Teacher\'s Syllabus',
    content: 'This is not just a study guide. This is a strategic breakdown of the Praxis Core (5713 & 5723). We will walk through the exact blueprint used by Mometrix, Teachers Test Prep, and 240 Tutoring to ensure you understand the content, the timing, and the mental framework required to pass.',
    category: 'General'
  },
  {
    id: 'reading-overview',
    type: 'info',
    title: 'Reading: The Core Blueprint',
    category: 'Reading',
    content: 'The Reading test (5713) consists of 56 questions over 85 minutes. According to the ETS blueprint, the test is divided into three distinct cognitive domains:',
    points: [
      'Key Ideas and Details (35%): Identifying the central theme and supporting evidence.',
      'Craft, Structure, and Language (30%): Analyzing the author\'s tone and vocabulary choices.',
      'Integration of Knowledge (35%): Evaluating arguments across multiple, often conflicting, texts.'
    ]
  },
  {
    id: 'reading-step-1',
    type: 'info',
    title: 'Step 1: The Pre-Read Scan',
    category: 'Reading',
    content: 'Most high-scorers do not read the passage first. They start with the question stems to program their brain for specific data points.',
    points: [
      'Identify the Question Category: Is it asking for a literal fact or an inference?',
      'Keyword Mapping: Circle names, dates, or technical terms in the question.',
      'Context Check: For vocabulary questions, find the word in the passage but ignore it. Read the surrounding sentences to define the role the word plays.'
    ]
  },
  {
    id: 'reading-step-2',
    type: 'info',
    title: 'Step 2: Literal vs. Inferential Thinking',
    category: 'Reading',
    content: 'You must distinguish between what the author SAID and what the author SUGGESTED. This is where most teachers fail.',
    points: [
      'Literal Questions: The answer is 100% present in the text, usually paraphrased. Do not bring in outside knowledge.',
      'Inferential Questions: Look for "most likely" or "implies". The answer is a logical conclusion that MUST be true if the text is true.',
      'The Evidence Rule: If you cannot point your finger at a specific sentence that supports your choice, it is probably wrong.'
    ]
  },
  {
    id: 'reading-quiz-core',
    type: 'quiz',
    title: 'Comprehension Mastery Quiz',
    category: 'Reading',
  },
  {
    id: 'writing-overview',
    type: 'info',
    title: 'Writing: The Mechanical Breakdown',
    category: 'Writing',
    content: 'The Writing test (5723) has two parts: 40 selected-response questions (40 mins) and 2 essay tasks (30 mins each).',
    points: [
      'Usage (Grammar): Finding errors in subject-verb agreement, pronouns, and verb tense.',
      'Sentence Correction: Improving clarity, removing redundancy, and fixing run-ons.',
      'Revision in Context: Assessing how to improve a draft paragraph\'s organization.'
    ]
  },
  {
    id: 'writing-step-1',
    type: 'info',
    title: 'Step 3: The 4 Pillars of Grammar',
    category: 'Writing',
    content: 'To master the multiple-choice section, you must obsess over these four specific areas identified by 240 Tutoring:',
    points: [
      'Subject-Verb Agreement: Watch for "Prepositional Interruptions" (e.g., The box of cookies IS, not ARE).',
      'Pronoun Consistency: Ensure pronouns match their antecedents in number and gender.',
      'Parallel Structure: Lists must have matching grammatical forms (e.g., Running, biking, and swimming).',
      'Punctuation Logic: Knowing exactly when a semicolon is required vs. a colon.'
    ]
  },
  {
    id: 'writing-essay-1',
    type: 'info',
    title: 'Step 4: The Argumentative Essay',
    category: 'Writing',
    content: 'Based on App State Writing prompts, you will be given a general topic. You have 30 minutes to prove you can construct a logical argument.',
    points: [
      'The Introduction: Start with a hook, provide context, and end with a CLEAR thesis statement.',
      'The Body Paragraphs: Use the "PEEL" method (Point, Evidence, Explanation, Link).',
      'Counter-Argument: You MUST address the opposing view to show critical depth.',
      'Conclusion: Summarize and leave the reader with a "so what?" final thought.'
    ]
  },
  {
    id: 'writing-essay-2',
    type: 'info',
    title: 'Step 5: The Source-Based Essay',
    category: 'Writing',
    content: 'This is the most difficult task. You must read two short passages and synthesize their ideas.',
    points: [
      'Synthesizing: Do not just summarize. Explain how Author A’s point supports or contradicts Author B.',
      'Citing Sources: You must attribute ideas to the passages (e.g., "As stated in Source 1...").',
      'Objective Tone: Unlike the argumentative essay, keep your personal opinion out of this. Focus on the passages provided.'
    ]
  },
  {
    id: 'writing-quiz-final',
    type: 'quiz',
    title: 'Grammar & Essay Strategy Quiz',
    category: 'Writing',
  },
  {
    id: 'resources-deep',
    type: 'resource',
    title: 'Primary Study Matrix',
    content: 'Every successful candidate uses a mix of these sources. Cross-reference your weak areas using the links below.',
    category: 'General'
  },
  {
    id: 'conclusion-final',
    type: 'conclusion',
    title: 'Ready for Certification',
    content: 'You have walked through the blueprint. The content is manageable, but the strategy is essential. Go back to any step you found confusing before proceeding to a full-length practice test.',
    category: 'General'
  }
];
