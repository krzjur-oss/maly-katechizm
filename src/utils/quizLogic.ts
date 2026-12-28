import { ALL_QUIZ_QUESTIONS, CATECHISM_TOPICS } from '../data/catechismData';
import { QuizQuestion } from '../types/catechism';
import { StorageLike } from './progressState';

export const SEEN_STORAGE_KEY = 'maly-katechizm-quiz-seen-v1';
export const CORRECT_POSITIONS_STORAGE_KEY = 'maly-katechizm-quiz-positions-v1';
const VALID_QUESTION_IDS = new Set(ALL_QUIZ_QUESTIONS.map((q) => q.id));

let inMemorySeen: Record<string, string[]> = {};
let inMemoryUsedPositions: Record<string, number[]> = {};

function getDefaultStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function resetInMemoryQuizSeen(): void {
  inMemorySeen = {};
  inMemoryUsedPositions = {};
}

export function resetInMemoryQuizPositions(): void {
  inMemoryUsedPositions = {};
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

export function readUsedPositionsMap(
  storage: StorageLike | null = getDefaultStorage()
): Record<string, number[]> {
  if (!storage) return inMemoryUsedPositions;
  try {
    const raw = storage.getItem(CORRECT_POSITIONS_STORAGE_KEY);
    if (!raw) return inMemoryUsedPositions;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return inMemoryUsedPositions;
    }
    const sanitized: Record<string, number[]> = {};
    for (const [questionId, value] of Object.entries(parsed)) {
      if (!VALID_QUESTION_IDS.has(questionId) || !Array.isArray(value)) continue;
      const uniqueValid: number[] = [];
      for (const entry of value) {
        if (
          typeof entry === 'number' &&
          Number.isInteger(entry) &&
          entry >= 0 &&
          !uniqueValid.includes(entry)
        ) {
          uniqueValid.push(entry);
        }
      }
      if (uniqueValid.length > 0) {
        sanitized[questionId] = uniqueValid;
      }
    }
    return sanitized;
  } catch {
    return inMemoryUsedPositions;
  }
}

export function writeUsedPositionsMap(
  next: Record<string, number[]>,
  storage: StorageLike | null = getDefaultStorage()
): void {
  inMemoryUsedPositions = next;
  if (!storage) return;
  try {
    storage.setItem(CORRECT_POSITIONS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or privacy-mode errors; inMemoryUsedPositions still tracks cycles.
  }
}

export function pickNextCorrectIndex(
  questionId: string,
  optionCount: number,
  usedPositionsMap: Record<string, number[]>,
  randomFn: () => number = Math.random
): { targetIndex: number; nextUsed: number[] } {
  if (optionCount <= 1) {
    return { targetIndex: 0, nextUsed: [0] };
  }

  const rawUsed = Object.hasOwn(usedPositionsMap, questionId)
    ? usedPositionsMap[questionId]
    : [];
  const used: number[] = [];
  for (const idx of rawUsed) {
    if (Number.isInteger(idx) && idx >= 0 && idx < optionCount && !used.includes(idx)) {
      used.push(idx);
    }
  }

  const allIndices = Array.from({ length: optionCount }, (_, i) => i);
  const usedSet = new Set(used);
  const unused = allIndices.filter((i) => !usedSet.has(i));

  if (unused.length > 0) {
    const pickPos = Math.min(unused.length - 1, Math.floor(randomFn() * unused.length));
    const targetIndex = unused[pickPos];
    return { targetIndex, nextUsed: [...used, targetIndex] };
  }

  // All positions in the current cycle have been used: start a new cycle
  // while guaranteeing the immediately previous position is not repeated.
  const lastPosition = used[used.length - 1];
  const candidates = allIndices.filter((i) => i !== lastPosition);
  const pickPos = Math.min(candidates.length - 1, Math.floor(randomFn() * candidates.length));
  const targetIndex = candidates[pickPos];
  return { targetIndex, nextUsed: [targetIndex] };
}

export function shuffleQuestionOptions(
  question: QuizQuestion,
  randomFn: () => number = Math.random,
  targetCorrectIndex?: number
): QuizQuestion {
  const optionCount = question.options.length;
  if (
    typeof targetCorrectIndex === 'number' &&
    Number.isInteger(targetCorrectIndex) &&
    targetCorrectIndex >= 0 &&
    targetCorrectIndex < optionCount
  ) {
    const correctText = question.options[question.correctIndex];
    const distractors = question.options.filter((_, idx) => idx !== question.correctIndex);
    const shuffledDistractors = shuffleArray(distractors, randomFn);
    const nextOptions: string[] = [];
    let dIdx = 0;
    for (let i = 0; i < optionCount; i++) {
      if (i === targetCorrectIndex) {
        nextOptions.push(correctText);
      } else {
        nextOptions.push(shuffledDistractors[dIdx++]);
      }
    }
    return {
      ...question,
      options: nextOptions,
      correctIndex: targetCorrectIndex,
    };
  }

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

  const usedPositionsMap = readUsedPositionsMap(storage);
  const nextPositionsMap: Record<string, number[]> = { ...usedPositionsMap };

  const positioned = selected.map((q) => {
    const { targetIndex, nextUsed } = pickNextCorrectIndex(
      q.id,
      q.options.length,
      nextPositionsMap,
      randomFn
    );
    nextPositionsMap[q.id] = nextUsed;
    return shuffleQuestionOptions(q, randomFn, targetIndex);
  });

  writeUsedPositionsMap(nextPositionsMap, storage);
  return positioned;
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
