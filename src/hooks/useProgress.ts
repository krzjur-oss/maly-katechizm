import { useCallback, useEffect, useState } from 'react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { ProgressMap, TopicProgress } from '../types/catechism';
import {
  DEFAULT_TOPIC_PROGRESS,
  HIDDEN_TOPICS_KEY,
  MAX_COUNT,
  PROGRESS_STORAGE_KEY,
  TOTAL_GAMES_WON_KEY,
  VALID_TOPIC_IDS,
  applyGameWin,
  applyMatchPairsWin,
  applyQuizScore,
  applyStudyRecord,
  applyToggleHiddenTopic,
  loadHiddenTopicIdsFromStorage,
  loadProgressFromStorage,
  loadTotalGamesWonFromStorage,
  safeWriteJson,
} from '../utils/progressState';

function getBrowserStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(() =>
    loadProgressFromStorage(getBrowserStorage())
  );
  const [totalGamesWon, setTotalGamesWon] = useState<number>(() =>
    loadTotalGamesWonFromStorage(getBrowserStorage(), progress)
  );
  const [hiddenTopicIds, setHiddenTopicIds] = useState<string[]>(() =>
    loadHiddenTopicIdsFromStorage(getBrowserStorage())
  );
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    if (!safeWriteJson(getBrowserStorage(), PROGRESS_STORAGE_KEY, progress)) {
      setStorageError(true);
    }
  }, [progress]);

  useEffect(() => {
    const ok = safeWriteJson(getBrowserStorage(), TOTAL_GAMES_WON_KEY, totalGamesWon);
    if (!ok) setStorageError(true);
  }, [totalGamesWon]);

  useEffect(() => {
    const ok = safeWriteJson(getBrowserStorage(), HIDDEN_TOPICS_KEY, hiddenTopicIds);
    if (!ok) setStorageError(true);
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
    setProgress((prev) => applyStudyRecord(prev, topicId));
  }, []);

  const recordGameWin = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setProgress((prev) => applyGameWin(prev, topicId));
    setTotalGamesWon((count) => Math.min(count + 1, MAX_COUNT));
  }, []);

  const recordMatchPairsWin = useCallback((topicIds: string[]) => {
    const validUniqueIds = Array.from(new Set(topicIds.filter((id) => VALID_TOPIC_IDS.has(id))));
    if (validUniqueIds.length === 0) return;
    const now = new Date().toISOString();
    setProgress((prev) => applyMatchPairsWin(prev, validUniqueIds, now).nextProgress);
    setTotalGamesWon((count) => Math.min(count + 1, MAX_COUNT));
  }, []);

  const recordQuizScore = useCallback((topicId: string, scorePercent: number) => {
    setProgress((prev) => applyQuizScore(prev, topicId, scorePercent));
  }, []);

  const toggleMasteredByChild = useCallback((topicId: string) => {
    if (!VALID_TOPIC_IDS.has(topicId)) return;
    setProgress((prev) => {
      const current = Object.hasOwn(prev, topicId) ? prev[topicId] : DEFAULT_TOPIC_PROGRESS;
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
      const current = Object.hasOwn(prev, topicId) ? prev[topicId] : DEFAULT_TOPIC_PROGRESS;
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
    setHiddenTopicIds((prev) => applyToggleHiddenTopic(prev, topicId));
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
    storageError,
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
