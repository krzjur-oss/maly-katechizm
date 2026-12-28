import { ALL_QUIZ_QUESTIONS, CATECHISM_TOPICS } from '../data/catechismData';
import { QuizQuestion } from '../types/catechism';
import { StorageLike } from './progressState';

export const SEEN_STORAGE_KEY = 'maly-katechizm-quiz-seen-v1';
const VALID_QUESTION_IDS = new Set(ALL_QUIZ_QUESTIONS.map((q) => q.id));

let inMemorySeen: Record<string, string[]> = {};

function getDefaultStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function resetInMemoryQuizSeen(): void {
  inMemorySeen = {};
}

export function shuffleArray<T>(items: T[], randomFn: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function readSeenMap(storage: StorageLike | null = getDefaultStorage()): Record<string, string[]> {
  if (!storage) return inMemorySeen;
  try {
    const raw = storage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return inMemorySeen;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return inMemorySeen;
    }
    const sanitized: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!Array.isArray(value)) continue;
      const validIds = value.filter(
        (id): id is string => typeof id === 'string' && VALID_QUESTION_IDS.has(id)
      );
      if (validIds.length > 0) {
        sanitized[key] = Array.from(new Set(validIds));
      }
    }
    return sanitized;
  } catch {
    return inMemorySeen;
  }
}

export function writeSeenIds(
  scopeKey: string,
  ids: string[],
  storage: StorageLike | null = getDefaultStorage()
): void {
  const cleanIds = Array.from(new Set(ids.filter((id) => VALID_QUESTION_IDS.has(id))));
  const current = readSeenMap(storage);
  const next: Record<string, string[]> = { ...current, [scopeKey]: cleanIds };
  inMemorySeen = next;
  if (!storage) return;
  try {
    storage.setItem(SEEN_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or privacy-mode errors; inMemorySeen still prevents repeats.
  }
}

export function shuffleQuestionOptions(
  question: QuizQuestion,
  randomFn: () => number = Math.random
): QuizQuestion {
  const indexedOptions = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleArray(indexedOptions, randomFn);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);
  return {
    ...question,
    options: shuffled.map((item) => item.text),
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : question.correctIndex,
  };
}

export function drawQuizRound(
  scopeKey: string,
  pool: QuizQuestion[],
  desiredCount: number,
  storage: StorageLike | null = getDefaultStorage(),
  randomFn: () => number = Math.random
): QuizQuestion[] {
  if (pool.length === 0) return [];
  const count = Math.max(1, Math.min(desiredCount, pool.length));
  const seenMap = readSeenMap(storage);
  const seenIds = Object.hasOwn(seenMap, scopeKey) ? seenMap[scopeKey] : [];
  const seenSet = new Set(seenIds);

  const unseen = shuffleArray(
    pool.filter((q) => !seenSet.has(q.id)),
    randomFn
  );
  const seen = shuffleArray(
    pool.filter((q) => seenSet.has(q.id)),
    randomFn
  );

  let selected: QuizQuestion[];
  let nextSeenIds: string[];

  if (unseen.length >= count) {
    selected = unseen.slice(0, count);
    nextSeenIds = [...seenIds, ...selected.map((q) => q.id)];
  } else {
    selected = [...unseen, ...seen.slice(0, count - unseen.length)];
    nextSeenIds = selected.map((q) => q.id);
  }

  writeSeenIds(scopeKey, nextSeenIds, storage);
  return selected.map((q) => shuffleQuestionOptions(q, randomFn));
}

export function getPoolForTopic(topicId: string | 'all'): QuizQuestion[] {
  if (topicId === 'all') return ALL_QUIZ_QUESTIONS;
  const found = CATECHISM_TOPICS.find((t) => t.id === topicId);
  return found ? found.quizQuestions : [];
}

export function getRoundSizeOptions(topicId: string | 'all', poolLength: number): number[] {
  const base = topicId === 'all' ? [5, 10, 15] : [3, 5];
  const valid = base.filter((n) => n <= poolLength);
  if (valid.length === 0 && poolLength > 0) return [poolLength];
  return valid;
}

export function getDefaultRoundSize(topicId: string | 'all', poolLength: number): number {
  const preferred = topicId === 'all' ? 10 : 3;
  return Math.min(preferred, poolLength);
}

export function collectQuizScoreReports(
  topicId: string | 'all',
  totalQuestions: number,
  score: number,
  topicStats: Record<string, { correct: number; total: number }>
): Array<{ topicId: string; scorePercent: number }> {
  if (totalQuestions <= 0) return [];
  if (topicId !== 'all') {
    return [{ topicId, scorePercent: Math.round((score / totalQuestions) * 100) }];
  }
  const reports: Array<{ topicId: string; scorePercent: number }> = [];
  for (const [id, stats] of Object.entries(topicStats)) {
    if (stats.total >= 3) {
      reports.push({
        topicId: id,
        scorePercent: Math.round((stats.correct / stats.total) * 100),
      });
    }
  }
  return reports;
}
