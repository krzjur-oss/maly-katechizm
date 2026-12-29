import { LEGAL_DOC_META } from '../data/legalDocuments';
import { StorageLike } from './progressState';

export const LEGAL_ACCEPTANCE_STORAGE_KEY = 'maly-katechizm-legal-accepted-v1';

export interface LegalAcceptanceRecord {
  version: string;
  acceptedAt: string;
}

let inMemoryAcceptedVersion: string | null = null;

function getDefaultStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function resetInMemoryLegalAcceptance(): void {
  inMemoryAcceptedVersion = null;
}

export function hasAcceptedLegalDocs(
  storage: StorageLike | null = getDefaultStorage(),
  expectedVersion: string = LEGAL_DOC_META.version
): boolean {
  if (inMemoryAcceptedVersion === expectedVersion) return true;
  if (!storage) return false;
  try {
    const raw = storage.getItem(LEGAL_ACCEPTANCE_STORAGE_KEY);
    if (!raw) return false;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
    const record = parsed as Partial<LegalAcceptanceRecord>;
    return record.version === expectedVersion;
  } catch {
    return false;
  }
}

export function recordLegalDocsAccepted(
  storage: StorageLike | null = getDefaultStorage(),
  version: string = LEGAL_DOC_META.version,
  acceptedAt: string = new Date().toISOString()
): boolean {
  inMemoryAcceptedVersion = version;
  if (!storage) return false;
  try {
    const record: LegalAcceptanceRecord = { version, acceptedAt };
    storage.setItem(LEGAL_ACCEPTANCE_STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    // Fallback to in-memory flag so the user is not trapped in a repeated modal loop
    return false;
  }
}
