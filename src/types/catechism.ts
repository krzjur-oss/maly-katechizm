export type TopicCategory = 'modlitwy' | 'akty' | 'prawdy';

export interface TextSegment {
  id: string;
  label?: string;
  text: string;
  isRubric?: boolean;
}

export type MaskMode = 'full' | 'every4' | 'every2' | 'initials';
export type FontScale = 'sm' | 'md' | 'lg';
export type PaceSpeed = 'slow' | 'normal' | 'fast';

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

export type ActiveTab =
  | 'nauka'
  | 'slownik'
  | 'gry'
  | 'postepy'
  | 'rodzic'
  | 'o-programie';

export type GameMode = 'luki' | 'kolejnosc' | 'quiz' | 'pary';

export interface ExplanationQuote {
  phrase: string;
  explanation: string;
}

export interface ExplanationSection {
  title: string;
  paragraphs?: string[];
  quotes?: ExplanationQuote[];
  points?: ExplanationQuote[];
  list?: string[];
}

export interface ExplanationItem {
  number?: string;
  title: string;
  meaning: string;
  example?: string;
}

export interface TopicExplanation {
  topicId: string;
  intro?: string;
  introParagraphs?: string[];
  sections?: ExplanationSection[];
  items?: ExplanationItem[];
  closing?: string;
}

