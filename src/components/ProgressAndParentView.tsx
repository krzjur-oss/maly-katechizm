import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Gamepad2,
  RotateCcw,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { GameMode, ProgressMap } from '../types/catechism';
import { PWAInstallButton } from './PWAInstallControls';

interface ProgressAndParentViewProps {
  mode: 'postepy' | 'rodzic';
  progress: ProgressMap;
  hiddenTopicIds: string[];
  masteredCount: number;
  parentVerifiedCount: number;
  totalGamesWon: number;
  totalStudies: number;
  onOpenStudy: (topicId: string) => void;
  onStartGame: (topicId: string, gameMode: GameMode) => void;
  onToggleParentVerified: (topicId: string) => void;
  onToggleSelectedForStudy: (topicId: string) => void;
  onSelectAllForStudy: () => void;
  onDeselectAllForStudy: () => void;
  onResetAll: () => void;
}

export function ProgressAndParentView({
  mode,
  progress,
  hiddenTopicIds,
  masteredCount,
  parentVerifiedCount,
  totalGamesWon,
  totalStudies,
  onOpenStudy,
  onStartGame,
  onToggleParentVerified,
  onToggleSelectedForStudy,
  onSelectAllForStudy,
  onDeselectAllForStudy,
  onResetAll,
}: ProgressAndParentViewProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'todo' | 'study'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const hiddenSet = new Set(hiddenTopicIds);
  const selectedCount = CATECHISM_TOPICS.length - hiddenSet.size;

  const visibleTopics = CATECHISM_TOPICS.filter((topic) => {
    if (filterMode === 'todo') {
      const p = progress[topic.id];
      return !(p?.masteredByChild || p?.verifiedByParent);
    }
    if (filterMode === 'study' && mode === 'rodzic') {
      return !hiddenSet.has(topic.id);
    }
    return true;
  });

  const completionPercent = Math.round((masteredCount / CATECHISM_TOPICS.length) * 100);

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium text-stone-500">
            {mode === 'postepy' ? 'Twoja droga nauki' : 'Panel dla rodziców'}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            {mode === 'postepy'
              ? 'Postępy w nauce katechizmu'
              : 'Wybór treści i sprawdzian ustny'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600">
            {mode === 'postepy'
              ? 'Zobacz, ile modlitw i prawd wiary już opanowałeś oraz co warto powtórzyć dzisiaj.'
              : 'Zaznacz, które modlitwy i prawdy mają pojawiać się w zakładce Nauka, oraz odznaczaj tematy zaliczone ustnie. Wszystkie teksty zawsze pozostają w Słowniku.'}
          </p>
        </div>

        <PWAInstallButton />
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-stone-500">Opanowane tematy</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-stone-900">
            {masteredCount} / {CATECHISM_TOPICS.length}
          </p>
          <p className="mt-0.5 text-xs tabular-nums text-stone-500">{completionPercent}% całości</p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-stone-500">Zaliczone z rodzicem</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-emerald-700">
            {parentVerifiedCount} / {CATECHISM_TOPICS.length}
          </p>
          <p className="mt-0.5 text-xs text-stone-500">Potwierdzone ustnie</p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-stone-500">Wygrane gry</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-blue-700">
            {totalGamesWon}
          </p>
          <p className="mt-0.5 text-xs text-stone-500">Luki, kolejność, pary</p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <p className="text-xs font-medium text-stone-500">Czytania z lektorem</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-amber-700">
            {totalStudies}
          </p>
          <p className="mt-0.5 text-xs text-stone-500">Sesje z podświetlaniem</p>
        </div>
      </div>

      {/* Parent Study Selection Control Deck */}
      {mode === 'rodzic' && (
        <div className="rounded-3xl border border-blue-200 bg-blue-50/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-stone-900">
              Treści widoczne w zakładce „Nauka”
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Wybrane obecnie:{' '}
              <span className="font-semibold tabular-nums text-blue-800">
                {selectedCount} z {CATECHISM_TOPICS.length}
              </span>
              . Odznacz tematy, których nie uczycie się teraz — znikną z zakładki Nauka, ale zawsze będą w Słowniku.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onSelectAllForStudy}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
            >
              <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zaznacz wszystkie</span>
            </button>
            <button
              type="button"
              onClick={onDeselectAllForStudy}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Odznacz wszystkie</span>
            </button>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap rounded-xl bg-stone-100 p-1">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              filterMode === 'all' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
            }`}
          >
            Wszystkie ({CATECHISM_TOPICS.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('todo')}
            className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              filterMode === 'todo' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
            }`}
          >
            Do nauki ({CATECHISM_TOPICS.length - masteredCount})
          </button>
          {mode === 'rodzic' && (
            <button
              type="button"
              onClick={() => setFilterMode('study')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filterMode === 'study' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
              }`}
            >
              W Nauce ({selectedCount})
            </button>
          )}
        </div>

        {mode === 'rodzic' && (
          <div className="flex items-center gap-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-rose-700 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Wyzeruj postępy</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5">
                <span className="text-xs font-medium text-rose-900">Na pewno wyzerować?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Tak, usuń
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-stone-700 border border-stone-200"
                >
                  Anuluj
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Topics Checklist */}
      {visibleTopics.length === 0 ? (
        <div
          className={`rounded-3xl border p-8 text-center space-y-2 ${
            filterMode === 'study'
              ? 'border-stone-200 bg-white'
              : 'border-emerald-200 bg-emerald-50'
          }`}
        >
          <Award
            className={`mx-auto h-8 w-8 ${
              filterMode === 'study' ? 'text-stone-400' : 'text-emerald-600'
            }`}
            aria-hidden="true"
          />
          <h2
            className={`font-display text-xl font-semibold ${
              filterMode === 'study' ? 'text-stone-900' : 'text-emerald-950'
            }`}
          >
            {filterMode === 'study'
              ? 'Żaden temat nie jest obecnie zaznaczony do nauki'
              : `Wszystkie ${CATECHISM_TOPICS.length} tematów zostały opanowane!`}
          </h2>
          <p
            className={`text-sm ${
              filterMode === 'study' ? 'text-stone-600' : 'text-emerald-800'
            }`}
          >
            {filterMode === 'study'
              ? 'Przełącz na „Wszystkie” lub kliknij „Zaznacz wszystkie”, aby wybrać treści.'
              : 'Możesz teraz zagrać w Wielki Quiz, aby utrwalić wiedzę.'}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white divide-y divide-stone-100">
          {visibleTopics.map((topic) => {
            const p = progress[topic.id];
            const isVerified = Boolean(p?.verifiedByParent);
            const isChildMastered = Boolean(p?.masteredByChild);
            const isSelectedForStudy = !hiddenSet.has(topic.id);
            const bestQuiz = p?.bestQuizScore ?? 0;
            const wins = p?.gamesWon ?? 0;

            return (
              <div
                key={topic.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  {mode === 'rodzic' && (
                    <button
                      type="button"
                      onClick={() => onToggleSelectedForStudy(topic.id)}
                      aria-pressed={isSelectedForStudy}
                      aria-label={
                        isSelectedForStudy
                          ? `Ukryj temat „${topic.title}” w zakładce Nauka`
                          : `Pokaż temat „${topic.title}” w zakładce Nauka`
                      }
                      title={
                        isSelectedForStudy
                          ? 'Widoczne w zakładce Nauka — kliknij, aby ukryć'
                          : 'Ukryte w zakładce Nauka — kliknij, aby pokazać'
                      }
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isSelectedForStudy
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-stone-200 bg-white text-stone-400 hover:border-stone-300 hover:text-stone-600'
                      }`}
                    >
                      {isSelectedForStudy ? (
                        <CheckSquare className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  )}

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold tabular-nums text-stone-400">
                        {topic.number}.
                      </span>
                      <h3
                        className={`font-semibold truncate ${
                          mode === 'rodzic' && !isSelectedForStudy
                            ? 'text-stone-400'
                            : 'text-stone-900'
                        }`}
                      >
                        {topic.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span>{topic.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Quiz: {bestQuiz}%</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Gry: {wins}</span>
                      {mode === 'rodzic' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-medium ${
                              isSelectedForStudy ? 'text-blue-700' : 'text-stone-400'
                            }`}
                          >
                            {isSelectedForStudy ? 'W Nauce' : 'Ukryte w Nauce'}
                          </span>
                        </>
                      )}
                      {(isVerified || isChildMastered) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-emerald-700">
                            {isVerified ? 'Zaliczone z rodzicem' : 'Oznaczone przez ucznia'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {mode === 'rodzic' && (
                    <button
                      type="button"
                      onClick={() => onToggleParentVerified(topic.id)}
                      aria-pressed={isVerified}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isVerified
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {isVerified ? (
                        <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-stone-400" aria-hidden="true" />
                      )}
                      <span>{isVerified ? 'Zaliczone ustnie' : 'Zalicz ustnie'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenStudy(topic.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap"
                  >
                    <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    <span>Tekst</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartGame(topic.id, 'quiz')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-stone-800 whitespace-nowrap"
                  >
                    <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                    <span>Quiz</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
