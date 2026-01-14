
export type SlideType = 'intro' | 'info' | 'quiz' | 'resource' | 'conclusion';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface SlideContent {
  id: string;
  type: SlideType;
  title: string;
  content?: string;
  points?: string[];
  category?: 'Reading' | 'Writing' | 'General';
  quiz?: QuizQuestion[];
}

export interface AppState {
  currentSlideIndex: number;
  completedQuizzes: Record<string, number>; // slideId -> score
  userName: string;
}
