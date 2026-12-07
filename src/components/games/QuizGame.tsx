import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { ALL_QUIZ_QUESTIONS, CATECHISM_TOPICS } from '../../data/catechismData';
import { QuizQuestion } from '../../types/catechism';

interface QuizGameProps {
  topicId: string | 'all';
  onFinishQuiz: (topicId: string, scorePercent: number) => void;
  onOpenStudy: (topicId: string) => void;
}

function shuffleQuestions(qs: QuizQuestion[]): QuizQuestion[] {
  const arr = [...qs];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuizGame({ topicId, onFinishQuiz, onOpenStudy }: QuizGameProps) {
  const [seed, setSeed] = useState(0);

  const questions = useMemo(() => {
    if (topicId === 'all') {
      return shuffleQuestions(ALL_QUIZ_QUESTIONS).slice(0, 10);
    }
    const found = CATECHISM_TOPICS.find((t) => t.id === topicId);
    return found ? found.quizQuestions : [];
  }, [topicId, seed]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIdx];
  const currentTopic = currentQuestion
    ? CATECHISM_TOPICS.find((t) => t.id === currentQuestion.topicId)
    : undefined;

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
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
        // Record general quiz participation for each topic seen
        const seenTopics = new Set(questions.map((q) => q.topicId));
        seenTopics.forEach((id) => onFinishQuiz(id, percent));
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setSeed((s) => s + 1);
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
          <p className="text-xs font-medium text-stone-500">Wynik quizu</p>
          <h2 className="font-display text-3xl font-semibold tabular-nums text-stone-900">
            {score} z {questions.length} punktów ({percent}%)
          </h2>
          <p className="mx-auto max-w-md text-sm text-stone-600 pt-1">
            {percent >= 80
              ? 'Wspaniale! Świetnie znasz modlitwy i prawdy wiary.'
              : 'Dobra robota! Powtórz trudniejsze fragmenty z podświetlaniem tekstu i spróbuj ponownie.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Zagraj jeszcze raz</span>
          </button>

          {topicId !== 'all' && (
            <button
              type="button"
              onClick={() => onOpenStudy(topicId)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-medium text-stone-700 hover:bg-stone-50"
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
      {/* Progress */}
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-stone-600">
          {currentTopic ? `${currentTopic.number}. ${currentTopic.title}` : 'Quiz mieszany'}
        </span>
        <span className="tabular-nums font-semibold text-stone-900">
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
                key={opt}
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Zobacz tekst</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="ml-auto inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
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
