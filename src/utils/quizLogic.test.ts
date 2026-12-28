import { beforeEach, describe, expect, it } from 'vitest';
import { StorageLike } from './progressState';
import {
  CORRECT_POSITIONS_STORAGE_KEY,
  SEEN_STORAGE_KEY,
  collectQuizScoreReports,
  drawQuizRound,
  getPoolForTopic,
  pickNextCorrectIndex,
  readUsedPositionsMap,
  resetInMemoryQuizPositions,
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
    const pool = getPoolForTopic('ojcze-nasz').slice(0, 5);
    const storage = createMemoryStorage();

    // Draw first round (3 of 5)
    const round1 = drawQuizRound('ojcze-nasz', pool, 3, storage, () => 0.1);
    expect(round1).toHaveLength(3);
    const ids1 = new Set(round1.map((q) => q.id));
    expect(ids1.size).toBe(3);

    // Draw second round (3 of 5): only 2 unseen left, so must include all 2 unseen + 1 seen (no duplicates inside round)
    const round2 = drawQuizRound('ojcze-nasz', pool, 3, storage, () => 0.2);
    expect(round2).toHaveLength(3);
    const ids2 = new Set(round2.map((q) => q.id));
    expect(ids2.size).toBe(3);

    const unseenBeforeRound2 = pool.filter((q) => !ids1.has(q.id)).map((q) => q.id);
    for (const id of unseenBeforeRound2) {
      expect(ids2.has(id)).toBe(true);
    }

    // Stored seen IDs were reset to round2 IDs after exhausting the pool
    const persisted = JSON.parse(storage.data[SEEN_STORAGE_KEY] ?? '{}') as Record<string, string[]>;
    expect(new Set(persisted['ojcze-nasz'])).toEqual(ids2);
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

    const targeted = shuffleQuestionOptions(sample, () => 0.5, 2);
    expect(targeted.correctIndex).toBe(2);
    expect(targeted.options[2]).toBe(correctText);
    expect(new Set(targeted.options)).toEqual(new Set(sample.options));
  });

  it('wykorzystuje wszystkie pozycje poprawnej odpowiedzi przed powtórzeniem i nie powtarza ostatniej na granicy cyklu', () => {
    const samplePool = [getPoolForTopic('znak-krzyza')[0]];
    const questionId = samplePool[0].id;
    const correctText = samplePool[0].options[samplePool[0].correctIndex];
    const storage = createMemoryStorage();

    const firstCyclePositions: number[] = [];
    for (let draw = 0; draw < 4; draw++) {
      // Simulate page refresh before every draw by clearing in-memory cache
      resetInMemoryQuizPositions();
      const [drawn] = drawQuizRound('znak-krzyza', samplePool, 1, storage, () => 0.42);
      expect(drawn.options[drawn.correctIndex]).toBe(correctText);
      firstCyclePositions.push(drawn.correctIndex);
    }

    // All 4 slots (0, 1, 2, 3) must appear exactly once before repeating
    expect(new Set(firstCyclePositions)).toEqual(new Set([0, 1, 2, 3]));

    // 5th draw begins a new cycle and must NOT repeat the 4th draw's position
    resetInMemoryQuizPositions();
    const [fifthDraw] = drawQuizRound('znak-krzyza', samplePool, 1, storage, () => 0.42);
    expect(fifthDraw.options[fifthDraw.correctIndex]).toBe(correctText);
    expect(fifthDraw.correctIndex).not.toBe(firstCyclePositions[3]);

    // Verify persistence in localStorage
    const persisted = JSON.parse(storage.data[CORRECT_POSITIONS_STORAGE_KEY] ?? '{}') as Record<
      string,
      number[]
    >;
    expect(persisted[questionId]).toEqual([fifthDraw.correctIndex]);
    expect(readUsedPositionsMap(storage)[questionId]).toEqual([fifthDraw.correctIndex]);
  });

  it('zachowuje rotację pozycji w pamięci nawet gdy localStorage rzuca błąd', () => {
    const samplePool = [getPoolForTopic('akt-wiary')[0]];
    const failing = createFailingStorage();
    const seenPositions: number[] = [];

    for (let i = 0; i < 4; i++) {
      const [drawn] = drawQuizRound('akt-wiary', samplePool, 1, failing, () => 0);
      seenPositions.push(drawn.correctIndex);
    }

    expect(new Set(seenPositions)).toEqual(new Set([0, 1, 2, 3]));
  });

  it('pickNextCorrectIndex ignoruje ostatnią pozycję po wyczerpaniu pełnego cyklu', () => {
    const { targetIndex, nextUsed } = pickNextCorrectIndex(
      'q-zk-1',
      4,
      { 'q-zk-1': [1, 3, 0, 2] },
      () => 0.99
    );
    expect(targetIndex).not.toBe(2);
    expect(targetIndex).toBeGreaterThanOrEqual(0);
    expect(targetIndex).toBeLessThan(4);
    expect(nextUsed).toEqual([targetIndex]);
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
