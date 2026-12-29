import { beforeEach, describe, expect, it } from 'vitest';
import { LEGAL_DOC_META } from '../data/legalDocuments';
import { StorageLike } from './progressState';
import {
  LEGAL_ACCEPTANCE_STORAGE_KEY,
  hasAcceptedLegalDocs,
  recordLegalDocsAccepted,
  resetInMemoryLegalAcceptance,
} from './legalAcceptance';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike & {
  data: Record<string, string>;
} {
  const data = { ...initial };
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

describe('legalAcceptance', () => {
  beforeEach(() => {
    resetInMemoryLegalAcceptance();
  });

  it('zwraca false przy pierwszym uruchomieniu, uszkodzonym JSON lub starszej wersji dokumentów', () => {
    expect(hasAcceptedLegalDocs(createMemoryStorage())).toBe(false);
    expect(
      hasAcceptedLegalDocs(createMemoryStorage({ [LEGAL_ACCEPTANCE_STORAGE_KEY]: '{zly-json' }))
    ).toBe(false);
    expect(
      hasAcceptedLegalDocs(
        createMemoryStorage({
          [LEGAL_ACCEPTANCE_STORAGE_KEY]: JSON.stringify({
            version: '0.9',
            acceptedAt: '2026-01-01T00:00:00.000Z',
          }),
        })
      )
    ).toBe(false);
  });

  it('zapisuje potwierdzenie z wersją i datą oraz pamięta je po symulowanym odświeżeniu', () => {
    const storage = createMemoryStorage();
    const saved = recordLegalDocsAccepted(
      storage,
      LEGAL_DOC_META.version,
      '2026-12-28T13:00:00.000Z'
    );
    expect(saved).toBe(true);

    // Simulate reload by clearing in-memory cache
    resetInMemoryLegalAcceptance();
    expect(hasAcceptedLegalDocs(storage)).toBe(true);
    expect(hasAcceptedLegalDocs(storage, '2.0')).toBe(false);

    const parsed = JSON.parse(storage.data[LEGAL_ACCEPTANCE_STORAGE_KEY] ?? '{}') as {
      version: string;
      acceptedAt: string;
    };
    expect(parsed).toEqual({
      version: LEGAL_DOC_META.version,
      acceptedAt: '2026-12-28T13:00:00.000Z',
    });
  });

  it('zapamiętuje potwierdzenie w pamięci sesji, gdy localStorage rzuca błąd', () => {
    const failing = createFailingStorage();
    expect(hasAcceptedLegalDocs(failing)).toBe(false);
    expect(recordLegalDocsAccepted(failing)).toBe(false);
    expect(hasAcceptedLegalDocs(failing)).toBe(true);
  });
});
