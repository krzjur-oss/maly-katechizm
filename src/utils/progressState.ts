import { CATECHISM_TOPICS } from '../data/catechismData';
import { ProgressMap, TopicProgress } from '../types/catechism';

export const PROGRESS_STORAGE_KEY = 'maly-katechizm-progress-v1';
export const HIDDEN_TOPICS_KEY = 'maly-katechizm-hidden-topics-v1';
export const TOTAL_GAMES_WON_KEY = 'maly-katechizm-total-games-won-v1';

export const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  studiedCount: 0,
  bestQuizScore: 0,
  gamesWon: 0,
  masteredByChild: false,
  verifiedByParent: false,
};

export const VALID_TOPIC_IDS = new Set(CATECHISM_TOPICS.map((t) => t.id));
export const MAX_COUNT = 100000;

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export function toSafeCount(val: unknown, max = MAX_COUNT): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0
    ? Math.min(Math.floor(val), max)
    : 0;
}

export function loadProgressFromStorage(storage: StorageLike | null): ProgressMap {
  if (!storage) return {};
  try {
    const raw = storage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    const sanitized: ProgressMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!VALID_TOPIC_IDS.has(key) || !value || typeof value !== 'object' || Array.isArray(value)) {
        continue;
      }
      const record = value as Record<string, unknown>;
      sanitized[key] = {
        studiedCount: toSafeCount(record.studiedCount),
        bestQuizScore: Math.min(100, toSafeCount(record.bestQuizScore, 100)),
        gamesWon: toSafeCount(record.gamesWon),
        masteredByChild: record.masteredByChild === true,
        verifiedByParent: record.verifiedByParent === true,
        lastPracticedAt:
          typeof record.lastPracticedAt === 'string' && !Number.isNaN(Date.parse(record.lastPracticedAt))
            ? record.lastPracticedAt
            : undefined,
      };
    }
    return sanitized;
  } catch {
    return {};
  }
}

export function loadHiddenTopicIdsFromStorage(storage: StorageLike | null): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HIDDEN_TOPICS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed.filter((id): id is string => typeof id === 'string' && VALID_TOPIC_IDS.has(id))
      )
    );
  } catch {
    return [];
  }
}

export function sumTopicGamesWon(map: ProgressMap): number {
  return CATECHISM_TOPICS.reduce((sum, t) => sum + (map[t.id]?.gamesWon ?? 0), 0);
}

export function loadTotalGamesWonFromStorage(
  storage: StorageLike | null,
  initialProgress: ProgressMap
): number {
  if (!storage) return sumTopicGamesWon(initialProgress);
  try {
    const raw = storage.getItem(TOTAL_GAMES_WON_KEY);
    if (raw === null) {
      return sumTopicGamesWon(initialProgress);
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'number' && Number.isFinite(parsed) && parsed >= 0) {
      return toSafeCount(parsed);
    }
    return sumTopicGamesWon(initialProgress);
  } catch {
    return sumTopicGamesWon(initialProgress);
  }
}

export function safeWriteJson(
  storage: StorageLike | null,
  key: string,
  value: unknown
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function applyStudyRecord(
  prev: ProgressMap,
  topicId: string,
  timestamp = new Date().toISOString()
): ProgressMap {
  if (!VALID_TOPIC_IDS.has(topicId)) return prev;
  const current = Object.hasOwn(prev, topicId) ? prev[topicId] : DEFAULT_TOPIC_PROGRESS;
  return {
    ...prev,
    [topicId]: {
      ...current,
      studiedCount: Math.min(current.studiedCount + 1, MAX_COUNT),
      lastPracticedAt: timestamp,
    },
  };
}

export function applyGameWin(
  prev: ProgressMap,
  topicId: string,
  timestamp = new Date().toISOString()
): ProgressMap {
  if (!VALID_TOPIC_IDS.has(topicId)) return prev;
  const current = Object.hasOwn(prev, topicId) ? prev[topicId] : DEFAULT_TOPIC_PROGRESS;
  return {
    ...prev,
    [topicId]: {
      ...current,
      gamesWon: Math.min(current.gamesWon + 1, MAX_COUNT),
      lastPracticedAt: timestamp,
    },
  };
}

export function applyMatchPairsWin(
  prev: ProgressMap,
  topicIds: string[],
  timestamp = new Date().toISOString()
): { nextProgress: ProgressMap; validUniqueIds: string[] } {
  const validUniqueIds = Array.from(new Set(topicIds.filter((id) => VALID_TOPIC_IDS.has(id))));
  if (validUniqueIds.length === 0) {
    return { nextProgress: prev, validUniqueIds };
  }
  const next = { ...prev };
  for (const topicId of validUniqueIds) {
    const current = Object.hasOwn(next, topicId) ? next[topicId] : DEFAULT_TOPIC_PROGRESS;
    next[topicId] = {
      ...current,
      gamesWon: Math.min(current.gamesWon + 1, MAX_COUNT),
      lastPracticedAt: timestamp,
    };
  }
  return { nextProgress: next, validUniqueIds };
}

export function applyQuizScore(
  prev: ProgressMap,
  topicId: string,
  scorePercent: number,
  timestamp = new Date().toISOString()
): ProgressMap {
  if (!VALID_TOPIC_IDS.has(topicId) || !Number.isFinite(scorePercent)) return prev;
  const clampedScore = Math.max(0, Math.min(100, Math.round(scorePercent)));
  const current = Object.hasOwn(prev, topicId) ? prev[topicId] : DEFAULT_TOPIC_PROGRESS;
  return {
    ...prev,
    [topicId]: {
      ...current,
      bestQuizScore: Math.max(current.bestQuizScore, clampedScore),
      lastPracticedAt: timestamp,
    },
  };
}

export function applyToggleHiddenTopic(prev: string[], topicId: string): string[] {
  if (!VALID_TOPIC_IDS.has(topicId)) return prev;
  return prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId];
}
