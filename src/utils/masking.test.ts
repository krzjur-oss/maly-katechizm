import { beforeEach, describe, expect, it } from 'vitest';
import { StorageLike } from './progressState';
import {
  MASK_OFFSETS_STORAGE_KEY,
  drawNextMaskOffset,
  readMaskOffsetsMap,
  resetInMemoryMaskOffsets,
  shouldMaskWord,
} from './masking';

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

describe('masking', () => {
  beforeEach(() => {
    resetInMemoryMaskOffsets();
  });

  it('w trybie every2 za każdym uruchomieniem zakrywa rozłączny zestaw słów także po odświeżeniu', () => {
    const storage = createMemoryStorage();
    const first = drawNextMaskOffset('ojcze-nasz', 'every2', 20, storage, () => 0.1);
    resetInMemoryMaskOffsets();
    const second = drawNextMaskOffset('ojcze-nasz', 'every2', 20, storage, () => 0.1);
    resetInMemoryMaskOffsets();
    const third = drawNextMaskOffset('ojcze-nasz', 'every2', 20, storage, () => 0.1);

    expect(second).not.toBe(first);
    expect(third).not.toBe(second);

    const maskedFirst = Array.from({ length: 8 }, (_, i) => shouldMaskWord(i, 'every2', first));
    const maskedSecond = Array.from({ length: 8 }, (_, i) => shouldMaskWord(i, 'every2', second));
    for (let i = 0; i < 8; i++) {
      expect(maskedFirst[i]).not.toBe(maskedSecond[i]);
    }
  });

  it('w trybie every4 wykorzystuje wszystkie 4 przesunięcia przed powtórzeniem i nie powtarza ostatniego na granicy cyklu', () => {
    const storage = createMemoryStorage();
    const cycle: number[] = [];

    for (let i = 0; i < 4; i++) {
      resetInMemoryMaskOffsets();
      cycle.push(drawNextMaskOffset('dziesiec-przykazan', 'every4', 40, storage, () => 0.7));
    }
    expect(new Set(cycle)).toEqual(new Set([0, 1, 2, 3]));

    resetInMemoryMaskOffsets();
    const fifth = drawNextMaskOffset('dziesiec-przykazan', 'every4', 40, storage, () => 0.7);
    expect(fifth).not.toBe(cycle[3]);

    const persisted = JSON.parse(storage.data[MASK_OFFSETS_STORAGE_KEY] ?? '{}') as Record<
      string,
      number[]
    >;
    expect(persisted['dziesiec-przykazan:every4']).toEqual([fifth]);
    expect(readMaskOffsetsMap(storage)['dziesiec-przykazan:every4']).toEqual([fifth]);
  });

  it('dla krótkich tekstów (< 4 słów) w trybie every4 zawsze zakrywa przynajmniej jedno słowo', () => {
    const storage = createMemoryStorage();
    const seen: number[] = [];
    for (let i = 0; i < 3; i++) {
      const offset = drawNextMaskOffset('cnoty-boskie', 'every4', 3, storage, () => 0);
      seen.push(offset);
      const maskedCount = [0, 1, 2].filter((idx) => shouldMaskWord(idx, 'every4', offset)).length;
      expect(maskedCount).toBe(1);
    }
    expect(new Set(seen)).toEqual(new Set([0, 1, 2]));
  });

  it('działa w pamięci przy błędzie zapisu localStorage', () => {
    const failing = createFailingStorage();
    const first = drawNextMaskOffset('zdrowas-maryjo', 'every2', 12, failing, () => 0.9);
    const second = drawNextMaskOffset('zdrowas-maryjo', 'every2', 12, failing, () => 0.9);
    expect(second).not.toBe(first);
  });

  it('shouldMaskWord poprawnie obsługuje tryby full i initials', () => {
    expect(shouldMaskWord(0, 'full', 0)).toBe(false);
    expect(shouldMaskWord(3, 'full', 2)).toBe(false);
    expect(shouldMaskWord(0, 'initials', 0)).toBe(true);
    expect(shouldMaskWord(5, 'initials', 3)).toBe(true);
  });
});
