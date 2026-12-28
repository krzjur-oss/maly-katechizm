import { BookOpen, CheckSquare, HelpCircle, Layers, Link2 } from 'lucide-react';
import { ALL_QUIZ_QUESTIONS, CATECHISM_TOPICS } from '../data/catechismData';
import { GameMode } from '../types/catechism';
import { FillBlanksGame } from './games/FillBlanksGame';
import { MatchPairsGame } from './games/MatchPairsGame';
import { OrderLinesGame } from './games/OrderLinesGame';
import { QuizGame } from './games/QuizGame';
import { PWAInstallButton } from './PWAInstallControls';

interface GamesHubProps {
  selectedGameMode: GameMode;
  selectedTopicId: string;
  onChangeGameMode: (mode: GameMode) => void;
  onChangeTopicId: (topicId: string) => void;
  onWinGame: (topicId: string) => void;
  onWinMatchSet: (topicIds: string[]) => void;
  onFinishQuiz: (topicId: string, scorePercent: number) => void;
  onOpenStudy: (topicId: string) => void;
}

const GAME_TABS: { id: GameMode; label: string; icon: typeof HelpCircle }[] = [
  { id: 'luki', label: 'Uzupełnij luki', icon: CheckSquare },
  { id: 'kolejnosc', label: 'Ułóż kolejność', icon: Layers },
  { id: 'quiz', label: 'Quiz pytań', icon: HelpCircle },
  { id: 'pary', label: 'Dopasuj pary', icon: Link2 },
];

export function GamesHub({
  selectedGameMode,
  selectedTopicId,
  onChangeGameMode,
  onChangeTopicId,
  onWinGame,
  onWinMatchSet,
  onFinishQuiz,
  onOpenStudy,
}: GamesHubProps) {
  const effectiveTopicId =
    selectedTopicId === 'all' && selectedGameMode !== 'quiz'
      ? CATECHISM_TOPICS[0].id
      : selectedTopicId;

  const activeTopic =
    CATECHISM_TOPICS.find((t) => t.id === effectiveTopicId) ?? CATECHISM_TOPICS[0];

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium text-stone-500">Nauka przez zabawę</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            Interaktywne gry i quizy
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedTopicId !== 'all' && selectedGameMode !== 'pary' && (
            <button
              type="button"
              onClick={() => onOpenStudy(activeTopic.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>Otwórz tekst do nauki</span>
            </button>
          )}
          <PWAInstallButton />
        </div>
      </div>

      {/* Game Mode Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-2xl bg-stone-100 p-1.5">
        {GAME_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = selectedGameMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeGameMode(tab.id)}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-700' : 'text-stone-400'}`} aria-hidden="true" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Topic Selector (hidden for MatchPairs which has its own 4 thematic sets) */}
      {selectedGameMode !== 'pary' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label htmlFor="game-topic-select" className="text-sm font-medium text-stone-700 shrink-0">
            Wybierz modlitwę lub prawdę:
          </label>
          <select
            id="game-topic-select"
            value={effectiveTopicId}
            onChange={(e) => onChangeTopicId(e.target.value)}
            className="min-h-[44px] w-full sm:max-w-md rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          >
            {selectedGameMode === 'quiz' && (
              <option value="all">
                Wielki Quiz — losowanie z {ALL_QUIZ_QUESTIONS.length} pytań
              </option>
            )}
            {CATECHISM_TOPICS.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.number}. {topic.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Active Game Stage */}
      <div>
        {selectedGameMode === 'luki' && (
          <FillBlanksGame
            key={activeTopic.id}
            topic={activeTopic}
            onWin={onWinGame}
            onOpenStudy={onOpenStudy}
          />
        )}

        {selectedGameMode === 'kolejnosc' && (
          <OrderLinesGame
            key={activeTopic.id}
            topic={activeTopic}
            onWin={onWinGame}
          />
        )}

        {selectedGameMode === 'quiz' && (
          <QuizGame
            key={selectedTopicId}
            topicId={selectedTopicId}
            onFinishQuiz={onFinishQuiz}
            onOpenStudy={onOpenStudy}
          />
        )}

        {selectedGameMode === 'pary' && <MatchPairsGame onWinSet={onWinMatchSet} />}
      </div>
    </div>
  );
}
