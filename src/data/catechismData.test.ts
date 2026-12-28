import { describe, expect, it } from 'vitest';
import {
  ALL_QUIZ_QUESTIONS,
  CATECHISM_TOPICS,
  MATCH_PAIR_SETS,
} from './catechismData';

function extractWords(text: string): Set<string> {
  const words = new Set<string>();
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    const match = raw.match(/^([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+)(.*)$/);
    const clean = (match ? match[1] : raw).toLowerCase();
    if (clean) {
      words.add(clean);
    }
  }
  return words;
}

describe('Integralność danych katechizmowych', () => {
  it('wszystkie identyfikatory tematów, segmentów, pytań i zestawów par są unikalne', () => {
    const topicIds = CATECHISM_TOPICS.map((t) => t.id);
    expect(new Set(topicIds).size).toBe(topicIds.length);

    const segmentIds = CATECHISM_TOPICS.flatMap((t) => t.segments.map((s) => s.id));
    expect(new Set(segmentIds).size).toBe(segmentIds.length);

    const questionIds = ALL_QUIZ_QUESTIONS.map((q) => q.id);
    expect(new Set(questionIds).size).toBe(questionIds.length);

    const setIds = MATCH_PAIR_SETS.map((s) => s.id);
    expect(new Set(setIds).size).toBe(setIds.length);

    const pairIds = MATCH_PAIR_SETS.flatMap((s) => s.pairs.map((p) => p.id));
    expect(new Set(pairIds).size).toBe(pairIds.length);
  });

  it('wszystkie pytania quizowe mają poprawny topicId i correctIndex w zakresie opcji', () => {
    const validTopicIds = new Set(CATECHISM_TOPICS.map((t) => t.id));

    for (const q of ALL_QUIZ_QUESTIONS) {
      expect(validTopicIds.has(q.topicId), `Nieznany topicId w pytaniu ${q.id}`).toBe(true);
      expect(q.options.length, `Za mało opcji w pytaniu ${q.id}`).toBeGreaterThanOrEqual(2);
      expect(Number.isInteger(q.correctIndex), `correctIndex nie jest liczbą całkowitą w ${q.id}`).toBe(true);
      expect(q.correctIndex, `correctIndex < 0 w ${q.id}`).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex, `correctIndex poza zakresem w ${q.id}`).toBeLessThan(q.options.length);
    }
  });

  it('żadne pytanie quizowe nie ma powtórzonych odpowiedzi', () => {
    for (const q of ALL_QUIZ_QUESTIONS) {
      const normalized = q.options.map((o) => o.trim().toLowerCase());
      expect(new Set(normalized).size, `Powtórzone opcje w pytaniu ${q.id}`).toBe(
        normalized.length
      );
    }
  });

  it('każde słowo z keyWordsForBlanks występuje w nie-didaskaliowym tekście tematu', () => {
    for (const topic of CATECHISM_TOPICS) {
      const nonRubricText = topic.segments
        .filter((s) => !s.isRubric)
        .map((s) => s.text)
        .join(' ');
      const wordsInText = extractWords(nonRubricText);

      for (const keyword of topic.keyWordsForBlanks) {
        expect(
          wordsInText.has(keyword.toLowerCase()),
          `Słowo kluczowe "${keyword}" nie występuje w tekście tematu "${topic.id}"`
        ).toBe(true);
      }
    }
  });

  it('wszystkie pary w MATCH_PAIR_SETS wskazują na istniejące tematy', () => {
    const validTopicIds = new Set(CATECHISM_TOPICS.map((t) => t.id));
    for (const set of MATCH_PAIR_SETS) {
      for (const pair of set.pairs) {
        expect(validTopicIds.has(pair.topicId), `Nieznany topicId "${pair.topicId}" w parze "${pair.id}"`).toBe(true);
      }
    }
  });

  it('każdy z 28 tematów ma dokładnie 12 pytań quizowych (łącznie 336) bez pustych pól i duplikatów treści', () => {
    expect(CATECHISM_TOPICS).toHaveLength(28);
    expect(ALL_QUIZ_QUESTIONS).toHaveLength(336);

    for (const topic of CATECHISM_TOPICS) {
      expect(
        topic.quizQuestions.length,
        `Temat "${topic.id}" powinien mieć 12 pytań`
      ).toBe(12);

      const seenPrompts = new Set<string>();
      for (const q of topic.quizQuestions) {
        expect(q.question.trim().length, `Puste pytanie ${q.id}`).toBeGreaterThan(0);
        expect(q.explanation.trim().length, `Puste wyjaśnienie ${q.id}`).toBeGreaterThan(0);
        expect(q.options.every((o) => o.trim().length > 0), `Pusta opcja w ${q.id}`).toBe(true);

        const normalizedPrompt = q.question.trim().toLowerCase();
        expect(
          seenPrompts.has(normalizedPrompt),
          `Powtórzona treść pytania w temacie "${topic.id}": ${q.question}`
        ).toBe(false);
        seenPrompts.add(normalizedPrompt);
      }
    }
  });
});
