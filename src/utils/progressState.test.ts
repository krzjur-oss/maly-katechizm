import { describe, expect, it } from 'vitest';
import {
  HIDDEN_TOPICS_KEY,
  MAX_COUNT,
  PROGRESS_STORAGE_KEY,
  StorageLike,
  TOTAL_GAMES_WON_KEY,
  applyGameWin,
  applyMatchPairsWin,
  applyQuizScore,
  applyStudyRecord,
  applyToggleHiddenTopic,
  loadHiddenTopicIdsFromStorage,
  loadProgressFromStorage,
  loadTotalGamesWonFromStorage,
  safeWriteJson,
} from './progressState';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike & {
  data: Record<string, string>;
} {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => (Object.hasOwn(data, key) ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

function createFailingStorage(): StorageLike {
  return {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
  };
}

describe('progressState (logika useProgress)', () => {
  it('odczytuje pusty, niepoprawny i częściowo uszkodzony localStorage', () => {
    expect(loadProgressFromStorage(createMemoryStorage())).toEqual({});
    expect(loadProgressFromStorage(createMemoryStorage({ [PROGRESS_STORAGE_KEY]: '{nie-json' }))).toEqual({});
    expect(loadProgressFromStorage(createMemoryStorage({ [PROGRESS_STORAGE_KEY]: '[]' }))).toEqual({});
    expect(loadProgressFromStorage(createFailingStorage())).toEqual({});

    const partial = createMemoryStorage({
      [PROGRESS_STORAGE_KEY]: JSON.stringify({
        'ojcze-nasz': {
          studiedCount: 4.9,
          bestQuizScore: 140,
          gamesWon: -3,
          masteredByChild: true,
          verifiedByParent: 'yes',
          lastPracticedAt: 'nie-data',
        },
        'nieznany-temat': {
          studiedCount: 99,
          bestQuizScore: 100,
          gamesWon: 10,
          masteredByChild: true,
          verifiedByParent: true,
        },
        'zdrowas-maryjo': 'uszkodzony-rekord',
      }),
    });

    expect(loadProgressFromStorage(partial)).toEqual({
      'ojcze-nasz': {
        studiedCount: 4,
        bestQuizScore: 100,
        gamesWon: 0,
        masteredByChild: true,
        verifiedByParent: false,
        lastPracticedAt: undefined,
      },
    });
  });

  it('ignoruje nieznane identyfikatory i ogranicza wartości liczbowe oraz wynik quizu', () => {
    const oversized = createMemoryStorage({
      [PROGRESS_STORAGE_KEY]: JSON.stringify({
        'chwala-ojcu': {
          studiedCount: MAX_COUNT + 500,
          bestQuizScore: 999,
          gamesWon: Number.POSITIVE_INFINITY,
          masteredByChild: false,
          verifiedByParent: true,
          lastPracticedAt: '2026-01-10T10:00:00.000Z',
        },
      }),
      [TOTAL_GAMES_WON_KEY]: JSON.stringify(MAX_COUNT + 10),
      [HIDDEN_TOPICS_KEY]: JSON.stringify(['znak-krzyza', 'nie-istnieje', 'znak-krzyza', 42]),
    });

    const loaded = loadProgressFromStorage(oversized);
    expect(loaded['chwala-ojcu']?.studiedCount).toBe(MAX_COUNT);
    expect(loaded['chwala-ojcu']?.bestQuizScore).toBe(100);
    expect(loaded['chwala-ojcu']?.gamesWon).toBe(0);
    expect(loadTotalGamesWonFromStorage(oversized, loaded)).toBe(MAX_COUNT);
    expect(loadHiddenTopicIdsFromStorage(oversized)).toEqual(['znak-krzyza']);

    expect(applyStudyRecord({}, 'nieznany-id')).toEqual({});
    expect(applyGameWin({}, 'nieznany-id')).toEqual({});
    expect(applyQuizScore({}, 'nieznany-id', 80)).toEqual({});
    expect(applyQuizScore({}, 'ojcze-nasz', Number.NaN)).toEqual({});
  });

  it('poprawnie nalicza naukę, wygrane i najlepszy wynik quizu', () => {
    let state = applyStudyRecord({}, 'ojcze-nasz', '2026-02-01T12:00:00.000Z');
    state = applyStudyRecord(state, 'ojcze-nasz', '2026-02-02T12:00:00.000Z');
    expect(state['ojcze-nasz']?.studiedCount).toBe(2);

    state = applyGameWin(state, 'ojcze-nasz', '2026-02-03T12:00:00.000Z');
    expect(state['ojcze-nasz']?.gamesWon).toBe(1);

    state = applyQuizScore(state, 'ojcze-nasz', 66.6, '2026-02-04T12:00:00.000Z');
    expect(state['ojcze-nasz']?.bestQuizScore).toBe(67);
    state = applyQuizScore(state, 'ojcze-nasz', 40, '2026-02-05T12:00:00.000Z');
    expect(state['ojcze-nasz']?.bestQuizScore).toBe(67);
    state = applyQuizScore(state, 'ojcze-nasz', 150, '2026-02-06T12:00:00.000Z');
    expect(state['ojcze-nasz']?.bestQuizScore).toBe(100);
  });

  it('poprawnie nalicza wygrane w grze Dopasuj pary (deduplikacja i ignorowanie nieznanych ID)', () => {
    const result = applyMatchPairsWin(
      {},
      ['ojcze-nasz', 'zdrowas-maryjo', 'ojcze-nasz', 'nie-ma-takiego'],
      '2026-03-01T08:00:00.000Z'
    );
    expect(result.validUniqueIds).toEqual(['ojcze-nasz', 'zdrowas-maryjo']);
    expect(result.nextProgress['ojcze-nasz']?.gamesWon).toBe(1);
    expect(result.nextProgress['zdrowas-maryjo']?.gamesWon).toBe(1);
    expect(result.nextProgress['nie-ma-takiego']).toBeUndefined();

    const empty = applyMatchPairsWin(result.nextProgress, ['nie-istnieje']);
    expect(empty.validUniqueIds).toEqual([]);
    expect(empty.nextProgress).toBe(result.nextProgress);
  });

  it('poprawnie zaznacza i odznacza tematy oraz nie kasuje ich przy resecie postępów', () => {
    let hidden: string[] = [];
    hidden = applyToggleHiddenTopic(hidden, 'ojcze-nasz');
    expect(hidden).toEqual(['ojcze-nasz']);
    hidden = applyToggleHiddenTopic(hidden, 'nie-istnieje');
    expect(hidden).toEqual(['ojcze-nasz']);
    hidden = applyToggleHiddenTopic(hidden, 'ojcze-nasz');
    expect(hidden).toEqual([]);

    const storage = createMemoryStorage({
      [PROGRESS_STORAGE_KEY]: JSON.stringify({ 'ojcze-nasz': { studiedCount: 3, gamesWon: 2 } }),
      [HIDDEN_TOPICS_KEY]: JSON.stringify(['akt-wiary']),
    });
    expect(loadHiddenTopicIdsFromStorage(storage)).toEqual(['akt-wiary']);
    expect(loadTotalGamesWonFromStorage(storage, loadProgressFromStorage(storage))).toBe(2);
  });

  it('zwraca false przy błędzie zapisu do localStorage i nie rzuca wyjątku', () => {
    expect(safeWriteJson(createFailingStorage(), PROGRESS_STORAGE_KEY, { a: 1 })).toBe(false);
    expect(safeWriteJson(null, PROGRESS_STORAGE_KEY, { a: 1 })).toBe(false);
    const storage = createMemoryStorage();
    expect(safeWriteJson(storage, PROGRESS_STORAGE_KEY, { ok: true })).toBe(true);
    expect(storage.data[PROGRESS_STORAGE_KEY]).toBe('{"ok":true}');
  });
});
