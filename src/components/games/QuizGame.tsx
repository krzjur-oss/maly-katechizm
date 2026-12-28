import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ALL_QUIZ_QUESTIONS, CATECHISM_TOPICS } from '../../data/catechismData';
import { QuizQuestion } from '../../types/catechism';

interface QuizGameProps {
  topicId: string | 'all';
  onFinishQuiz: (topicId: string, scorePercent: number) => void;
  onOpenStudy: (topicId: string) => void;
}

const SEEN_STORAGE_KEY = 'maly-katechizm-quiz-seen-v1';
const VALID_QUESTION_IDS = new Set(ALL_QUIZ_QUESTIONS.map((q) => q.id));

let inMemorySeen: Record<string, string[]> = {};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function readSeenMap(): Record<string, string[]> {
  if (typeof window === 'undefined') return inMemorySeen;
  try {
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return inMemorySeen;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return inMemorySeen;
    }
    const sanitized: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (!Array.isArray(value)) continue;
      const validIds = value.filter(
        (id): id is string => typeof id === 'string' && VALID_QUESTION_IDS.has(id)
      );
      if (validIds.length > 0) {
        sanitized[key] = Array.from(new Set(validIds));
      }
    }
    return sanitized;
  } catch {
    return inMemorySeen;
  }
}

function writeSeenIds(scopeKey: string, ids: string[]): void {
  const cleanIds = Array.from(
    new Set(ids.filter((id) => VALID_QUESTION_IDS.has(id)))
  );
  const current = readSeenMap();
  const next: Record<string, string[]> = { ...current, [scopeKey]: cleanIds };
  inMemorySeen = next;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or privacy-mode errors; inMemorySeen still prevents repeats.
  }
}

function shuffleQuestionOptions(question: QuizQuestion): QuizQuestion {
  const indexedOptions = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleArray(indexedOptions);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);
  return {
    ...question,
    options: shuffled.map((item) => item.text),
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : question.correctIndex,
  };
}

function drawQuizRound(
  scopeKey: string,
  pool: QuizQuestion[],
  desiredCount: number
): QuizQuestion[] {
  if (pool.length === 0) return [];
  const count = Math.max(1, Math.min(desiredCount, pool.length));
  const seenMap = readSeenMap();
  const seenIds = Object.hasOwn(seenMap, scopeKey) ? seenMap[scopeKey] : [];
  const seenSet = new Set(seenIds);

  const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
  const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));

  let selected: QuizQuestion[];
  let nextSeenIds: string[];

  if (unseen.length >= count) {
    selected = unseen.slice(0, count);
    nextSeenIds = [...seenIds, ...selected.map((q) => q.id)];
  } else {
    selected = [...unseen, ...seen.slice(0, count - unseen.length)];
    nextSeenIds = selected.map((q) => q.id);
  }

  writeSeenIds(scopeKey, nextSeenIds);
  return selected.map(shuffleQuestionOptions);
}

function getPoolForTopic(topicId: string | 'all'): QuizQuestion[] {
  if (topicId === 'all') return ALL_QUIZ_QUESTIONS;
  const found = CATECHISM_TOPICS.find((t) => t.id === topicId);
  return found ? found.quizQuestions : [];
}

function getRoundSizeOptions(topicId: string | 'all', poolLength: number): number[] {
  const base = topicId === 'all' ? [5, 10, 15] : [3, 5];
  const valid = base.filter((n) => n <= poolLength);
  if (valid.length === 0 && poolLength > 0) return [poolLength];
  return valid;
}

function getDefaultRoundSize(topicId: string | 'all', poolLength: number): number {
  const preferred = topicId === 'all' ? 10 : 3;
  return Math.min(preferred, poolLength);
}

export function QuizGame({ topicId, onFinishQuiz, onOpenStudy }: QuizGameProps) {
  const pool = useMemo(() => getPoolForTopic(topicId), [topicId]);
  const sizeOptions = useMemo(
    () => getRoundSizeOptions(topicId, pool.length),
    [topicId, pool.length]
  );

  const [roundSize, setRoundSize] = useState<number>(() =>
    getDefaultRoundSize(topicId, pool.length)
  );
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    drawQuizRound(topicId, pool, getDefaultRoundSize(topicId, pool.length))
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [topicStats, setTopicStats] = useState<
    Record<string, { correct: number; total: number }>
  >({});
  const [finished, setFinished] = useState(false);

  const startNewRound = (nextSize: number) => {
    const safeSize = Math.min(nextSize, pool.length);
    setRoundSize(safeSize);
    setQuestions(drawQuizRound(topicId, pool, safeSize));
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setTopicStats({});
    setFinished(false);
  };

  const currentQuestion = questions[currentIdx];
  const currentTopic = currentQuestion
    ? CATECHISM_TOPICS.find((t) => t.id === currentQuestion.topicId)
    : undefined;

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    setTopicStats((prev) => {
      const tId = currentQuestion.topicId;
      const current = prev[tId] ?? { correct: 0, total: 0 };
      return {
        ...prev,
        [tId]: {
          correct: current.correct + (isCorrect ? 1 : 0),
          total: current.total + 1,
        },
      };
    });
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const percent = Math.round((score / questions.length) * 100);
      setFinished(true);
      if (topicId !== 'all') {
        onFinishQuiz(topicId, percent);
      } else {
        Object.entries(topicStats).forEach(([id, stats]) => {
          if (stats.total >= 3) {
            onFinishQuiz(id, Math.round((stats.correct / stats.total) * 100));
          }
        });
      }
    }
  };

  if (!currentQuestion) {
    return (
      <div className="rounded-3xl border border-stone-200 bg-white p-6 text-center text-stone-600">
        Brak pytań dla wybranego tematu.
      </div>
    );
  }

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 text-center space-y-5 shadow-xs">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
          <Trophy className="h-8 w-8" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-stone-500">
            Wynik quizu · wylosowano {questions.length} z {pool.length} pytań
          </p>
          <h2 className="font-display text-3xl font-semibold tabular-nums text-stone-900">
            {score} z {questions.length} punktów ({percent}%)
          </h2>
          <p className="mx-auto max-w-md text-sm text-stone-600 pt-1">
            {percent >= 80
              ? 'Wspaniale! Świetnie znasz modlitwy i prawdy wiary. Wylosuj kolejną porcję pytań, aby się utrwalić.'
              : 'Dobra robota! Powtórz trudniejsze fragmenty z podświetlaniem tekstu i wylosuj kolejne pytania.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => startNewRound(roundSize)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Losuj kolejne pytania</span>
          </button>

          {topicId !== 'all' && (
            <button
              type="button"
              onClick={() => onOpenStudy(topicId)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Wróć do tekstu</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Round Size & Draw Fresh Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-stone-500">Liczba pytań:</span>
          <div className="inline-flex items-center gap-1 rounded-xl bg-stone-100 p-1">
            {sizeOptions.map((size) => {
              const isActive = roundSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => startNewRound(size)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] min-w-[44px] rounded-lg px-3 py-1 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => startNewRound(roundSize)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
          <span>Nowy zestaw pytań</span>
        </button>
      </div>

      {/* Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-medium text-stone-600">
          {currentTopic ? `${currentTopic.number}. ${currentTopic.title}` : 'Quiz mieszany'}
          <span className="text-stone-400"> · </span>
          <span className="text-xs text-stone-500 tabular-nums">
            losowanie {questions.length} z {pool.length} pytań
          </span>
        </span>
        <span className="tabular-nums font-semibold text-stone-900 whitespace-nowrap shrink-0">
          Pytanie {currentIdx + 1} z {questions.length}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
        <div
          className="h-full rounded-full bg-blue-700 transition-all duration-200"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-7 space-y-5 shadow-xs">
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 leading-snug">
          {currentQuestion.question}
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const isChosen = selectedOption === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;
            const hasAnswered = selectedOption !== null;

            let styleClass =
              'border-stone-200 bg-white text-stone-900 hover:border-blue-300 hover:bg-blue-50/40';
            if (hasAnswered) {
              if (isCorrectOpt) {
                styleClass = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
              } else if (isChosen) {
                styleClass = 'border-rose-400 bg-rose-50 text-rose-950';
              } else {
                styleClass = 'border-stone-200 bg-stone-50 text-stone-400';
              }
            }

            return (
              <button
                key={`${currentQuestion.id}-${idx}-${opt}`}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-base transition-colors ${styleClass}`}
              >
                <span>{opt}</span>
                {hasAnswered && isCorrectOpt && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
                {hasAnswered && isChosen && !isCorrectOpt && (
                  <XCircle className="h-5 w-5 text-rose-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next */}
        {selectedOption !== null && (
          <div className="space-y-4 border-t border-stone-100 pt-4">
            <div className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-700 leading-relaxed">
              <span className="font-semibold text-stone-900">Wyjaśnienie: </span>
              {currentQuestion.explanation}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {currentTopic && (
                <button
                  type="button"
                  onClick={() => onOpenStudy(currentTopic.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Zobacz tekst</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="ml-auto inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <span>
                  {currentIdx + 1 < questions.length ? 'Następne pytanie' : 'Zobacz wynik'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
