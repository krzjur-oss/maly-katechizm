import { useCallback, useEffect, useState } from 'react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { ProgressMap, TopicProgress } from '../types/catechism';

const STORAGE_KEY = 'maly-katechizm-progress-v1';
const HIDDEN_TOPICS_KEY = 'maly-katechizm-hidden-topics-v1';
const TOTAL_GAMES_WON_KEY = 'maly-katechizm-total-games-won-v1';

const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  studiedCount: 0,
  bestQuizScore: 0,
  gamesWon: 0,
  masteredByChild: false,
  verifiedByParent: false,
};

const VALID_TOPIC_IDS = new Set(CATECHISM_TOPICS.map((t) => t.id));

function toSafeCount(val: unknown, max = 100000): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0
    ? Math.min(Math.floor(val), max)
    : 0;
}

function loadInitialProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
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

function loadInitialHiddenTopicIds(): string[] {
  try {
    const raw = localStorage.getItem(HIDDEN_TOPICS_KEY);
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

function sumTopicGamesWon(map: ProgressMap): number {
  return CATECHISM_TOPICS.reduce((sum, t) => sum + (map[t.id]?.gamesWon ?? 0), 0);
}

function loadInitialTotalGamesWon(initialProgress: ProgressMap): number {
  try {
    const raw = localStorage.getItem(TOTAL_GAMES_WON_KEY);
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

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(loadInitialProgress);
  const [totalGamesWon, setTotalGamesWon] = useState<number>(() =>
    loadInitialTotalGamesWon(progress)
  );
  const [hiddenTopicIds, setHiddenTopicIds] = useState<string[]>(loadInitialHiddenTopicIds);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(TOTAL_GAMES_WON_KEY, JSON.stringify(totalGamesWon));
    } catch {
      // Ignore storage quota errors
    }
  }, [totalGamesWon]);

  useEffect(() => {
    try {
      localStorage.setItem(HIDDEN_TOPICS_KEY, JSON.stringify(hiddenTopicIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [hiddenTopicIds]);

  const getTopicProgress = useCallback(
    (topicId: string): TopicProgress => {
      if (!VALID_TOPIC_IDS.has(topicId) || !Object.hasOwn(progress, topicId)) {
        return DEFAULT_TOPIC_PROGRESS;
      }
      return progress[topicId] ?? DEFAULT_TOPIC_PROGRESS;
    },
    [progress]
  );

  const recordStudy = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setProgress((prev) => {
      const current = Object.hasOwn(prev, topicId)
        ? prev[topicId]
        : DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          studiedCount: current.studiedCount + 1,
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const recordGameWin = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setProgress((prev) => {
      const current = Object.hasOwn(prev, topicId)
        ? prev[topicId]
        : DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          gamesWon: current.gamesWon + 1,
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
    setTotalGamesWon((count) => Math.min(count + 1, 100000));
  }, []);

  const recordMatchPairsWin = useCallback((topicIds: string[]) => {
    const validUniqueIds = Array.from(
      new Set(topicIds.filter((id) => VALID_TOPIC_IDS.has(id)))
    );
    if (validUniqueIds.length === 0) return;
    const now = new Date().toISOString();
    setProgress((prev) => {
      const next = { ...prev };
      for (const topicId of validUniqueIds) {
        const current = Object.hasOwn(next, topicId)
          ? next[topicId]
          : DEFAULT_TOPIC_PROGRESS;
        next[topicId] = {
          ...current,
          gamesWon: current.gamesWon + 1,
          lastPracticedAt: now,
        };
      }
      return next;
    });
    setTotalGamesWon((count) => Math.min(count + 1, 100000));
  }, []);

  const recordQuizScore = useCallback((topicId: string, scorePercent: number) => {
    if (!VALID_TOPIC_IDS.has(topicId) || !Number.isFinite(scorePercent)) return;
    const clampedScore = Math.max(0, Math.min(100, Math.round(scorePercent)));
    setProgress((prev) => {
      const current = Object.hasOwn(prev, topicId)
        ? prev[topicId]
        : DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          bestQuizScore: Math.max(current.bestQuizScore, clampedScore),
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const toggleMasteredByChild = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setProgress((prev) => {
      const current = Object.hasOwn(prev, topicId)
        ? prev[topicId]
        : DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          masteredByChild: !current.masteredByChild,
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const toggleVerifiedByParent = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setProgress((prev) => {
      const current = Object.hasOwn(prev, topicId)
        ? prev[topicId]
        : DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          verifiedByParent: !current.verifiedByParent,
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const toggleTopicSelectedForStudy = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setHiddenTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  }, []);

  const selectAllTopicsForStudy = useCallback(() => {
    setHiddenTopicIds([]);
  }, []);

  const deselectAllTopicsForStudy = useCallback(() => {
    setHiddenTopicIds(CATECHISM_TOPICS.map((t) => t.id));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress({});
    setTotalGamesWon(0);
  }, []);

  const hiddenSet = new Set(hiddenTopicIds);
  const selectedTopics = CATECHISM_TOPICS.filter((t) => !hiddenSet.has(t.id));

  const masteredCount = CATECHISM_TOPICS.filter(
    (t) => progress[t.id]?.masteredByChild || progress[t.id]?.verifiedByParent
  ).length;

  const parentVerifiedCount = CATECHISM_TOPICS.filter(
    (t) => progress[t.id]?.verifiedByParent
  ).length;

  const totalStudies = CATECHISM_TOPICS.reduce(
    (sum, t) => sum + (progress[t.id]?.studiedCount ?? 0),
    0
  );

  return {
    progress,
    hiddenTopicIds,
    selectedTopics,
    getTopicProgress,
    recordStudy,
    recordGameWin,
    recordMatchPairsWin,
    recordQuizScore,
    toggleMasteredByChild,
    toggleVerifiedByParent,
    toggleTopicSelectedForStudy,
    selectAllTopicsForStudy,
    deselectAllTopicsForStudy,
    resetAllProgress,
    masteredCount,
    parentVerifiedCount,
    totalGamesWon,
    totalStudies,
  };
}
