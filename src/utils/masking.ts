import { MaskMode } from '../types/catechism';
import { StorageLike } from './progressState';

export const MASK_OFFSETS_STORAGE_KEY = 'maly-katechizm-mask-offsets-v1';

export type RotatingMaskMode = 'every2' | 'every4';

let inMemoryMaskOffsets: Record<string, number[]> = {};

function getDefaultStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function resetInMemoryMaskOffsets(): void {
  inMemoryMaskOffsets = {};
}

export function isRotatingMaskMode(mode: MaskMode): mode is RotatingMaskMode {
  return mode === 'every2' || mode === 'every4';
}

export function getMaskPeriod(mode: RotatingMaskMode): number {
  return mode === 'every2' ? 2 : 4;
}

function getHistoryKey(topicId: string, mode: RotatingMaskMode): string {
  return `${topicId}:${mode}`;
}

export function readMaskOffsetsMap(
  storage: StorageLike | null = getDefaultStorage()
): Record<string, number[]> {
  if (!storage) return inMemoryMaskOffsets;
  try {
    const raw = storage.getItem(MASK_OFFSETS_STORAGE_KEY);
    if (!raw) return inMemoryMaskOffsets;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return inMemoryMaskOffsets;
    }
    const sanitized: Record<string, number[]> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!Array.isArray(value)) continue;
      const valid: number[] = [];
      for (const entry of value) {
        if (
          typeof entry === 'number' &&
          Number.isInteger(entry) &&
          entry >= 0 &&
          entry < 4 &&
          !valid.includes(entry)
        ) {
          valid.push(entry);
        }
      }
      if (valid.length > 0) {
        sanitized[key] = valid;
      }
    }
    return sanitized;
  } catch {
    return inMemoryMaskOffsets;
  }
}

function writeMaskOffsetsMap(
  next: Record<string, number[]>,
  storage: StorageLike | null = getDefaultStorage()
): void {
  inMemoryMaskOffsets = next;
  if (!storage) return;
  try {
    storage.setItem(MASK_OFFSETS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or privacy-mode errors; inMemoryMaskOffsets still rotates offsets.
  }
}

/**
 * Picks the next mask offset for a given topic and rotating mask mode (`every2` or `every4`).
 * Cycles through all valid offsets before repeating, and avoids repeating the immediately
 * preceding offset when starting a new cycle.
 */
export function drawNextMaskOffset(
  topicId: string,
  mode: RotatingMaskMode,
  totalWords: number,
  storage: StorageLike | null = getDefaultStorage(),
  randomFn: () => number = Math.random
): number {
  const period = getMaskPeriod(mode);
  const candidateCount = totalWords > 0 ? Math.min(period, totalWords) : period;
  if (candidateCount <= 1) return 0;

  const key = getHistoryKey(topicId, mode);
  const currentMap = readMaskOffsetsMap(storage);
  const rawUsed = Object.hasOwn(currentMap, key) ? currentMap[key] : [];
  const used: number[] = [];
  for (const idx of rawUsed) {
    if (Number.isInteger(idx) && idx >= 0 && idx < candidateCount && !used.includes(idx)) {
      used.push(idx);
    }
  }

  const allOffsets = Array.from({ length: candidateCount }, (_, i) => i);
  const usedSet = new Set(used);
  const unused = allOffsets.filter((offset) => !usedSet.has(offset));

  let nextOffset: number;
  let nextUsed: number[];

  if (unused.length > 0) {
    const pickIdx = Math.min(unused.length - 1, Math.floor(randomFn() * unused.length));
    nextOffset = unused[pickIdx];
    nextUsed = [...used, nextOffset];
  } else {
    const lastOffset = used[used.length - 1];
    const candidates = allOffsets.filter((offset) => offset !== lastOffset);
    const pickIdx = Math.min(candidates.length - 1, Math.floor(randomFn() * candidates.length));
    nextOffset = candidates[pickIdx];
    nextUsed = [nextOffset];
  }

  writeMaskOffsetsMap({ ...currentMap, [key]: nextUsed }, storage);
  return nextOffset;
}

export function shouldMaskWord(
  globalWordIdx: number,
  mode: MaskMode,
  offset: number
): boolean {
  if (mode === 'initials') return true;
  if (mode === 'every2') return globalWordIdx % 2 === offset % 2;
  if (mode === 'every4') return globalWordIdx % 4 === offset % 4;
  return false;
}
