import { beforeEach, describe, expect, it } from 'vitest';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { StorageLike } from './progressState';
import {
  SEEN_STORAGE_KEY,
  collectQuizScoreReports,
  drawQuizRound,
  getPoolForTopic,
  resetInMemoryQuizSeen,
  shuffleQuestionOptions,
} from './quizLogic';

function createMemoryStorage(): StorageLike & { data: Record<string, string> } {
  const data: Record<string, string> = {};
  return {
    data,
    getItem: (key) => (Object.hasOwn(data, key) ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

function createFailingStorage(): StorageLike {
  return {
    getItem: () => {
      throw new Error('blocked');
    },
    setItem: () => {
      throw new Error('blocked');
    },
  };
}

describe('quizLogic', () => {
  beforeEach(() => {
    resetInMemoryQuizSeen();
  });

  it('nie powtarza pytań w kolejnych rundach, dopóki pula nieużytych wystarcza, a potem wykorzystuje pytania ponownie', () => {
    const topic = CATECHISM_TOPICS.find((t) => t.quizQuestions.length === 5) ?? CATECHISM_TOPICS[0];
    const pool = getPoolForTopic(topic.id);
    const storage = createMemoryStorage();

    // Draw first round (3 of 5)
    const round1 = drawQuizRound(topic.id, pool, 3, storage, () => 0.1);
    expect(round1).toHaveLength(3);
    const ids1 = new Set(round1.map((q) => q.id));
    expect(ids1.size).toBe(3);

    // Draw second round (3 of 5): only 2 unseen left, so must include all 2 unseen + 1 seen (no duplicates inside round)
    const round2 = drawQuizRound(topic.id, pool, 3, storage, () => 0.2);
    expect(round2).toHaveLength(3);
    const ids2 = new Set(round2.map((q) => q.id));
    expect(ids2.size).toBe(3);

    const unseenBeforeRound2 = pool.filter((q) => !ids1.has(q.id)).map((q) => q.id);
    for (const id of unseenBeforeRound2) {
      expect(ids2.has(id)).toBe(true);
    }

    // Stored seen IDs were reset to round2 IDs after exhausting the pool
    const persisted = JSON.parse(storage.data[SEEN_STORAGE_KEY] ?? '{}') as Record<string, string[]>;
    expect(new Set(persisted[topic.id])).toEqual(ids2);
  });

  it('działa poprawnie bez powtórek w pamięci nawet przy błędzie zapisu localStorage', () => {
    const pool = getPoolForTopic('all').slice(0, 6);
    const failing = createFailingStorage();

    const round1 = drawQuizRound('all', pool, 3, failing, () => 0.3);
    const round2 = drawQuizRound('all', pool, 3, failing, () => 0.7);
    const overlap = round1.filter((q) => round2.some((r) => r.id === q.id));
    expect(overlap).toHaveLength(0);
  });

  it('przestawia odpowiedzi, zachowując poprawną odpowiedź pod nowym correctIndex', () => {
    const sample = getPoolForTopic('ojcze-nasz')[0];
    const correctText = sample.options[sample.correctIndex];

    const shuffled = shuffleQuestionOptions(sample, () => 0.25);
    expect(shuffled.options).toHaveLength(sample.options.length);
    expect(new Set(shuffled.options)).toEqual(new Set(sample.options));
    expect(shuffled.options[shuffled.correctIndex]).toBe(correctText);
  });

  it('prawidłowo wylicza i filtruje wyniki przekazywane do postępów', () => {
    expect(collectQuizScoreReports('ojcze-nasz', 3, 2, {})).toEqual([
      { topicId: 'ojcze-nasz', scorePercent: 67 },
    ]);

    expect(
      collectQuizScoreReports('all', 6, 4, {
        'ojcze-nasz': { correct: 1, total: 1 }, // < 3 -> ignorowane
        'zdrowas-maryjo': { correct: 2, total: 2 }, // < 3 -> ignorowane
        'chwala-ojcu': { correct: 2, total: 3 }, // >= 3 -> raportowane
      })
    ).toEqual([{ topicId: 'chwala-ojcu', scorePercent: 67 }]);

    expect(collectQuizScoreReports('ojcze-nasz', 0, 0, {})).toEqual([]);
  });
});
