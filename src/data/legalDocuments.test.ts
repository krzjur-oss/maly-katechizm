import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  LEGAL_DOC_META,
  LICENSE_SECTIONS,
  MATERIAL_SOURCES,
  TERMS_SECTIONS,
  THIRD_PARTY_LIBRARIES,
} from './legalDocuments';

describe('Dokumenty prawne i spójność z repozytorium', () => {
  it('zawiera kompletne sekcje licencji, regulaminu i źródeł bez pustych pól', () => {
    expect(LICENSE_SECTIONS).toHaveLength(15);
    expect(TERMS_SECTIONS).toHaveLength(16);
    expect(MATERIAL_SOURCES.length).toBeGreaterThanOrEqual(4);

    for (const sec of [...LICENSE_SECTIONS, ...TERMS_SECTIONS]) {
      expect(sec.heading.trim().length).toBeGreaterThan(0);
      expect(sec.items.length).toBeGreaterThan(0);
      for (const item of sec.items) {
        expect(item.trim().length).toBeGreaterThan(0);
        expect(item).not.toMatch(/\[IMIĘ|\[ADRES/i);
      }
    }
  });

  it('wszystkie pliki Markdown istnieją w katalogu głównym i nie zawierają fikcyjnych danych ani placeholderów', () => {
    const root = process.cwd();
    const license = readFileSync(resolve(root, 'LICENSE.md'), 'utf8');
    const regulamin = readFileSync(resolve(root, 'REGULAMIN.md'), 'utf8');
    const notices = readFileSync(resolve(root, 'THIRD_PARTY_NOTICES.md'), 'utf8');

    for (const text of [license, regulamin, notices]) {
      expect(text.length).toBeGreaterThan(500);
      expect(text).not.toMatch(/\[IMIĘ I NAZWISKO|\[ADRES E-MAIL DO KONTAKTU\]/i);
    }
    expect(license).toContain(LEGAL_DOC_META.author);
    expect(license).toContain(LEGAL_DOC_META.email);
    expect(regulamin).toContain(LEGAL_DOC_META.author);
    expect(regulamin).toContain(LEGAL_DOC_META.email);
  });

  it('tabela bibliotek w THIRD_PARTY_LIBRARIES pokrywa wszystkie bezpośrednie zależności z package.json', () => {
    const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as {
      dependencies: Record<string, string>;
      devDependencies: Record<string, string>;
    };
    const allDirect = new Set([
      ...Object.keys(pkg.dependencies),
      ...Object.keys(pkg.devDependencies),
    ]);
    const listed = new Set(THIRD_PARTY_LIBRARIES.map((l) => l.name));

    for (const dep of allDirect) {
      expect(listed.has(dep), `Brak zależności ${dep} w THIRD_PARTY_LIBRARIES`).toBe(true);
    }
  });
});
