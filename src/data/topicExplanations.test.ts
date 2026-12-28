import { describe, expect, it } from 'vitest';
import { CATECHISM_TOPICS } from './catechismData';
import { TOPIC_EXPLANATIONS } from './topicExplanations';

const EXPECTED_ITEM_COUNTS: Record<string, number> = {
  'dziesiec-przykazan': 10,
  'przykazanie-milosci': 2,
  'piec-przykazan-koscielnych': 5,
  'glowne-prawdy-wiary': 6,
  'siedem-sakramentow': 7,
  'siedem-grzechow': 7,
  'warunki-dobrej-spowiedzi': 5,
  'uczynki-milosierdzia-cialo': 7,
  'uczynki-milosierdzia-dusza': 7,
  'cnoty-boskie': 3,
  'cnoty-glowne': 4,
  'dary-ducha-swietego': 7,
  'owoce-ducha-swietego': 12,
};

describe('Wyjaśnienia w Słowniku', () => {
  it('zawiera wyjaśnienia dla wszystkich 28 tematów z poprawnym topicId', () => {
    const allTopicIds = CATECHISM_TOPICS.map((t) => t.id);
    expect(Object.keys(TOPIC_EXPLANATIONS).sort()).toEqual([...allTopicIds].sort());

    const validIds = new Set(allTopicIds);
    for (const [key, entry] of Object.entries(TOPIC_EXPLANATIONS)) {
      expect(entry.topicId).toBe(key);
      expect(validIds.has(entry.topicId), `Nieznany topicId: ${entry.topicId}`).toBe(true);
      const hasContent =
        Boolean(entry.sections && entry.sections.length > 0) ||
        Boolean(entry.items && entry.items.length > 0);
      expect(hasContent, `Brak treści wyjaśnienia dla ${key}`).toBe(true);
    }
  });

  it('wszystkie sekcje mają niepuste nagłówki oraz treści', () => {
    for (const entry of Object.values(TOPIC_EXPLANATIONS)) {
      if (entry.intro !== undefined) {
        expect(entry.intro.trim().length, `Puste intro w ${entry.topicId}`).toBeGreaterThan(0);
      }
      for (const p of entry.introParagraphs ?? []) {
        expect(p.trim().length, `Pusty akapit intro w ${entry.topicId}`).toBeGreaterThan(0);
      }
      if (entry.closing !== undefined) {
        expect(entry.closing.trim().length, `Puste closing w ${entry.topicId}`).toBeGreaterThan(0);
      }

      for (const section of entry.sections ?? []) {
        expect(section.title.trim().length, `Pusty nagłówek w ${entry.topicId}`).toBeGreaterThan(0);
        const hasParagraphs = Boolean(section.paragraphs && section.paragraphs.length > 0);
        const hasQuotes = Boolean(section.quotes && section.quotes.length > 0);
        const hasPoints = Boolean(section.points && section.points.length > 0);
        const hasList = Boolean(section.list && section.list.length > 0);
        expect(
          hasParagraphs || hasQuotes || hasPoints || hasList,
          `Pusta sekcja "${section.title}" w ${entry.topicId}`
        ).toBe(true);

        for (const paragraph of section.paragraphs ?? []) {
          expect(paragraph.trim().length).toBeGreaterThan(0);
        }
        for (const quote of section.quotes ?? []) {
          expect(quote.phrase.trim().length).toBeGreaterThan(0);
          expect(quote.explanation.trim().length).toBeGreaterThan(0);
        }
        for (const point of section.points ?? []) {
          expect(point.phrase.trim().length).toBeGreaterThan(0);
          expect(point.explanation.trim().length).toBeGreaterThan(0);
        }
        for (const listItem of section.list ?? []) {
          expect(listItem.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('zestawy punktowane mają wprowadzenie i kompletną liczbę objaśnień punktów', () => {
    for (const [topicId, expectedCount] of Object.entries(EXPECTED_ITEM_COUNTS)) {
      const entry = TOPIC_EXPLANATIONS[topicId];
      expect(entry, `Brak wpisu dla ${topicId}`).toBeDefined();
      const hasIntro =
        (entry.intro?.trim().length ?? 0) > 0 || (entry.introParagraphs?.length ?? 0) > 0;
      expect(hasIntro, `Brak wprowadzenia dla ${topicId}`).toBe(true);
      expect(entry.items?.length, `Nieprawidłowa liczba punktów w ${topicId}`).toBe(expectedCount);

      for (const item of entry.items ?? []) {
        expect(item.title.trim().length).toBeGreaterThan(0);
        expect(item.meaning.trim().length).toBeGreaterThan(0);
        if (item.example !== undefined) {
          expect(item.example.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('zachowuje brzmienie 4. przykazania kościelnego z aplikacji (Wielki Post)', () => {
    const fourth = TOPIC_EXPLANATIONS['piec-przykazan-koscielnych']?.items?.[3];
    expect(fourth).toBeDefined();
    expect(fourth?.title).toContain('w czasie Wielkiego Postu');
    expect(fourth?.meaning).toContain('w czasie Wielkiego Postu');
  });
});
