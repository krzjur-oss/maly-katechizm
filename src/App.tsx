import { useState } from 'react';
import { Award, BookOpen, BookText, Gamepad2, Info, ShieldCheck } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { DictionaryView } from './components/DictionaryView';
import { GamesHub } from './components/GamesHub';
import { LegalOnboardingModal } from './components/LegalOnboardingModal';
import { OfflineBanner, StorageWarningBanner } from './components/PWAInstallControls';
import { ProgressAndParentView } from './components/ProgressAndParentView';
import { StudyReader } from './components/StudyReader';
import { SWUpdateBanner } from './components/SWUpdateBanner';
import { TopicsCatalog } from './components/TopicsCatalog';
import { CATECHISM_TOPICS } from './data/catechismData';
import { useProgress } from './hooks/useProgress';
import { ActiveTab, FontScale, GameMode, MaskMode, PaceSpeed } from './types/catechism';
import { hasAcceptedLegalDocs, recordLegalDocsAccepted } from './utils/legalAcceptance';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('nauka');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [selectedGameMode, setSelectedGameMode] = useState<GameMode>('luki');
  const [selectedGameTopicId, setSelectedGameTopicId] = useState<string>(CATECHISM_TOPICS[0].id);
  const [maskMode, setMaskMode] = useState<MaskMode>('full');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [pace, setPace] = useState<PaceSpeed>('normal');
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [legalAccepted, setLegalAccepted] = useState<boolean>(() => hasAcceptedLegalDocs());

  const handleAcceptLegalDocs = () => {
    recordLegalDocsAccepted();
    setLegalAccepted(true);
  };

  const {
    progress,
    hiddenTopicIds,
    selectedTopics,
    storageError,
    getTopicProgress,
    recordStudy,
    recordGameWin,
    recordMatchPairsWin,
    recordQuizScore,
    toggleMasteredByChild,
    toggleVerifiedByParent,
    toggleTopicSelectedForStudy,
    selectAllTopicsForStudy,
    deselectAllTopicsForStudy,
    resetAllProgress,
    masteredCount,
    parentVerifiedCount,
    totalGamesWon,
    totalStudies,
  } = useProgress();

  const activeTopic = activeTopicId
    ? CATECHISM_TOPICS.find((t) => t.id === activeTopicId) ?? null
    : null;

  const readerNavList =
    activeTopic && selectedTopics.some((t) => t.id === activeTopic.id)
      ? selectedTopics
      : CATECHISM_TOPICS;
  const readerNavIndex = activeTopic
    ? readerNavList.findIndex((t) => t.id === activeTopic.id)
    : -1;

  const handleOpenStudy = (topicId: string) => {
    setActiveTopicId(topicId);
    setActiveTab('nauka');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartGame = (topicId: string, mode: GameMode) => {
    setSelectedGameMode(mode);
    setSelectedGameTopicId(topicId);
    setActiveTab('gry');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab !== 'nauka') {
      setActiveTopicId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div
        inert={!legalAccepted}
        aria-hidden={!legalAccepted}
        className="min-h-screen bg-[#FAF9F6] text-stone-900"
      >
      {/* Top Bar: Clean 3-Zone Contract on Desktop + Compact 52px Bar on Mobile */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[52px] lg:h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTopicId(null);
              setActiveTab('nauka');
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Mały Katechizm
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Główna nawigacja"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-stone-600"
          >
            <button
              type="button"
              onClick={() => {
                setActiveTopicId(null);
                setActiveTab('nauka');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                activeTab === 'nauka'
                  ? 'text-stone-900 underline decoration-blue-700 decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              Nauka
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('slownik')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                activeTab === 'slownik'
                  ? 'text-stone-900 underline decoration-blue-700 decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              Słownik
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('gry')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                activeTab === 'gry'
                  ? 'text-stone-900 underline decoration-blue-700 decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              Gry i Quizy
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('postepy')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                activeTab === 'postepy'
                  ? 'text-stone-900 underline decoration-blue-700 decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              Postępy
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('rodzic')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                activeTab === 'rodzic'
                  ? 'text-stone-900 underline decoration-blue-700 decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              Dla rodziców
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('o-programie')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                activeTab === 'o-programie'
                  ? 'text-stone-900 underline decoration-blue-700 decoration-2 underline-offset-8'
                  : ''
              }`}
            >
              O programie
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleStartGame('all', 'quiz')}
              className="inline-flex min-h-[38px] lg:min-h-[40px] items-center justify-center rounded-xl bg-blue-700 px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              Szybki Quiz
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <OfflineBanner />
        <StorageWarningBanner visible={storageError} />
        {activeTab === 'nauka' && activeTopic && (
          <StudyReader
            key={activeTopic.id}
            topic={activeTopic}
            topicProgress={getTopicProgress(activeTopic.id)}
            maskMode={maskMode}
            onChangeMaskMode={setMaskMode}
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
            pace={pace}
            onChangePace={setPace}
            voiceEnabled={voiceEnabled}
            onChangeVoiceEnabled={setVoiceEnabled}
            onBack={() => setActiveTopicId(null)}
            onSelectTopic={handleOpenStudy}
            onRecordStudy={recordStudy}
            onToggleMastered={toggleMasteredByChild}
            onStartGame={handleStartGame}
            prevTopic={readerNavIndex > 0 ? readerNavList[readerNavIndex - 1] : undefined}
            nextTopic={
              readerNavIndex >= 0 && readerNavIndex < readerNavList.length - 1
                ? readerNavList[readerNavIndex + 1]
                : undefined
            }
          />
        )}

        {activeTab === 'nauka' && !activeTopic && (
          <TopicsCatalog
            selectedTopics={selectedTopics}
            progress={progress}
            onSelectTopic={handleOpenStudy}
            onStartGame={handleStartGame}
            onOpenDictionary={() => handleNavClick('slownik')}
            onOpenParentPanel={() => handleNavClick('rodzic')}
          />
        )}

        {activeTab === 'slownik' && (
          <DictionaryView
            hiddenTopicIds={hiddenTopicIds}
            onOpenStudy={handleOpenStudy}
            onStartGame={handleStartGame}
          />
        )}

        {activeTab === 'gry' && (
          <GamesHub
            selectedGameMode={selectedGameMode}
            selectedTopicId={selectedGameTopicId}
            onChangeGameMode={setSelectedGameMode}
            onChangeTopicId={setSelectedGameTopicId}
            onWinGame={recordGameWin}
            onWinMatchSet={recordMatchPairsWin}
            onFinishQuiz={recordQuizScore}
            onOpenStudy={handleOpenStudy}
          />
        )}

        {(activeTab === 'postepy' || activeTab === 'rodzic') && (
          <ProgressAndParentView
            mode={activeTab}
            progress={progress}
            hiddenTopicIds={hiddenTopicIds}
            masteredCount={masteredCount}
            parentVerifiedCount={parentVerifiedCount}
            totalGamesWon={totalGamesWon}
            totalStudies={totalStudies}
            onOpenStudy={handleOpenStudy}
            onStartGame={handleStartGame}
            onToggleParentVerified={toggleVerifiedByParent}
            onToggleSelectedForStudy={toggleTopicSelectedForStudy}
            onSelectAllForStudy={selectAllTopicsForStudy}
            onDeselectAllForStudy={deselectAllTopicsForStudy}
            onResetAll={resetAllProgress}
          />
        )}

        {activeTab === 'o-programie' && <AboutView />}
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Nawigacja mobilna"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-md lg:hidden pb-safe"
      >
        <div className="grid h-16 grid-cols-6 items-center">
          {(
            [
              { id: 'nauka', label: 'Nauka', ariaLabel: 'Nauka', icon: BookOpen },
              { id: 'slownik', label: 'Słownik', ariaLabel: 'Słownik', icon: BookText },
              { id: 'gry', label: 'Gry', ariaLabel: 'Gry i Quizy', icon: Gamepad2 },
              { id: 'postepy', label: 'Postępy', ariaLabel: 'Postępy', icon: Award },
              { id: 'rodzic', label: 'Rodzic', ariaLabel: 'Dla rodziców', icon: ShieldCheck },
              { id: 'o-programie', label: 'Info', ariaLabel: 'O programie', icon: Info },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.ariaLabel}
                onClick={() => handleNavClick(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  isActive ? 'text-blue-700' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
                <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

        <SWUpdateBanner />
      </div>

      <LegalOnboardingModal isOpen={!legalAccepted} onAccept={handleAcceptLegalDocs} />
    </>
  );
}
