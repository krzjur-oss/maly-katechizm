export type TopicCategory = 'modlitwy' | 'akty' | 'prawdy';

export interface TextSegment {
  id: string;
  label?: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CatechismTopic {
  id: string;
  number: number;
  title: string;
  category: TopicCategory;
  categoryLabel: string;
  isOrderedList: boolean;
  segments: TextSegment[];
  summaryForChild: string;
  practiceTip: string;
  keyWordsForBlanks: string[];
  quizQuestions: QuizQuestion[];
}

export interface TopicProgress {
  studiedCount: number;
  bestQuizScore: number;
  gamesWon: number;
  masteredByChild: boolean;
  verifiedByParent: boolean;
  lastPracticedAt?: string;
}

export type ProgressMap = Record<string, TopicProgress>;

export type ActiveTab = 'nauka' | 'slownik' | 'gry' | 'postepy' | 'rodzic';

export type GameMode = 'luki' | 'kolejnosc' | 'quiz' | 'pary';
