import { useCallback, useEffect, useState } from 'react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { ProgressMap, TopicProgress } from '../types/catechism';

const STORAGE_KEY = 'maly-katechizm-progress-v1';

const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  studiedCount: 0,
  bestQuizScore: 0,
  gamesWon: 0,
  masteredByChild: false,
  verifiedByParent: false,
};

function loadInitialProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const getTopicProgress = useCallback(
    (topicId: string): TopicProgress => {
      return progress[topicId] ?? DEFAULT_TOPIC_PROGRESS;
    },
    [progress]
  );

  const recordStudy = useCallback((topicId: string) => {
    setProgress((prev) => {
      const current = prev[topicId] ?? DEFAULT_TOPIC_PROGRESS;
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
    setProgress((prev) => {
      const current = prev[topicId] ?? DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          gamesWon: current.gamesWon + 1,
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const recordQuizScore = useCallback((topicId: string, scorePercent: number) => {
    setProgress((prev) => {
      const current = prev[topicId] ?? DEFAULT_TOPIC_PROGRESS;
      return {
        ...prev,
        [topicId]: {
          ...current,
          bestQuizScore: Math.max(current.bestQuizScore, scorePercent),
          lastPracticedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const toggleMasteredByChild = useCallback((topicId: string) => {
    setProgress((prev) => {
      const current = prev[topicId] ?? DEFAULT_TOPIC_PROGRESS;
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
    setProgress((prev) => {
      const current = prev[topicId] ?? DEFAULT_TOPIC_PROGRESS;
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

  const resetAllProgress = useCallback(() => {
    setProgress({});
  }, []);

  const masteredCount = CATECHISM_TOPICS.filter(
    (t) => progress[t.id]?.masteredByChild || progress[t.id]?.verifiedByParent
  ).length;

  const parentVerifiedCount = CATECHISM_TOPICS.filter(
    (t) => progress[t.id]?.verifiedByParent
  ).length;

  const totalGamesWon = CATECHISM_TOPICS.reduce(
    (sum, t) => sum + (progress[t.id]?.gamesWon ?? 0),
    0
  );

  const totalStudies = CATECHISM_TOPICS.reduce(
    (sum, t) => sum + (progress[t.id]?.studiedCount ?? 0),
    0
  );

  return {
    progress,
    getTopicProgress,
    recordStudy,
    recordGameWin,
    recordQuizScore,
    toggleMasteredByChild,
    toggleVerifiedByParent,
    resetAllProgress,
    masteredCount,
    parentVerifiedCount,
    totalGamesWon,
    totalStudies,
  };
}
