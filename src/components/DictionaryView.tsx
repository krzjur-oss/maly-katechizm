import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Gamepad2, Search } from 'lucide-react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { TOPIC_EXPLANATIONS } from '../data/topicExplanations';
import { GameMode, TopicCategory } from '../types/catechism';
import { normalizeSearchText } from '../utils/search';
import { PWAInstallButton } from './PWAInstallControls';
import { TopicExplanationPanel } from './TopicExplanationPanel';

interface DictionaryViewProps {
  hiddenTopicIds: string[];
  onOpenStudy: (topicId: string) => void;
  onStartGame: (topicId: string, mode: GameMode) => void;
}

type CategoryFilter = 'all' | TopicCategory;

export function DictionaryView({
  hiddenTopicIds,
  onOpenStudy,
  onStartGame,
}: DictionaryViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [jumpId, setJumpId] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExplanation = (topicId: string) => {
    setExpandedIds((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const hiddenSet = useMemo(() => new Set(hiddenTopicIds), [hiddenTopicIds]);

  const filteredTopics = useMemo(() => {
    const q = normalizeSearchText(searchQuery.trim());
    return CATECHISM_TOPICS.filter((topic) => {
      const matchesCat = categoryFilter === 'all' || topic.category === categoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        normalizeSearchText(topic.title).includes(q) ||
        normalizeSearchText(topic.categoryLabel).includes(q) ||
        normalizeSearchText(topic.summaryForChild).includes(q) ||
        topic.segments.some((s) => normalizeSearchText(s.text).includes(q))
      );
    });
  }, [categoryFilter, searchQuery]);

  const totalTopics = CATECHISM_TOPICS.length;
  const prayersCount = CATECHISM_TOPICS.filter((t) => t.category === 'modlitwy').length;
  const actsCount = CATECHISM_TOPICS.filter((t) => t.category === 'akty').length;
  const truthsCount = CATECHISM_TOPICS.filter((t) => t.category === 'prawdy').length;

  const handleJump = (topicId: string) => {
    setJumpId(topicId);
    if (!topicId) return;
    setCategoryFilter('all');
    setSearchQuery('');
    window.setTimeout(() => {
      const el = document.getElementById(`slownik-${topicId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium text-stone-500">
            Pełne kompendium · {totalTopics} tekstów
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            Słownik modlitw i prawd wiary
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600">
            Tutaj zawsze znajdziesz wszystkie modlitwy, akty cnót, przykazania i prawdy katechizmowe dodane w programie — niezależnie od wyboru tematów w zakładce Nauka.
          </p>
        </div>

        <PWAInstallButton />
      </div>

      {/* Filters, Search & Quick Jump */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-stone-100 p-1">
            {(
              [
                { id: 'all', label: `Wszystkie (${totalTopics})` },
                { id: 'modlitwy', label: `Modlitwy (${prayersCount})` },
                { id: 'akty', label: `Akty cnót (${actsCount})` },
                { id: 'prawdy', label: `Przykazania i prawdy (${truthsCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  categoryFilter === tab.id
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Szukaj w słowniku..."
              aria-label="Szukaj tekstu w słowniku"
              className="min-h-[44px] w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <label htmlFor="dictionary-jump-select" className="text-xs font-medium text-stone-600 shrink-0">
            Szybki skok do treści:
          </label>
          <select
            id="dictionary-jump-select"
            value={jumpId}
            onChange={(e) => handleJump(e.target.value)}
            className="min-h-[44px] w-full sm:max-w-md rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          >
            <option value="">Wybierz z listy {totalTopics} tekstów...</option>
            {CATECHISM_TOPICS.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.number}. {topic.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Full Dictionary Entries */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Brak tekstów pasujących do wyszukiwania „{searchQuery}”.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTopics.map((topic) => {
            const isSelectedForStudy = !hiddenSet.has(topic.id);
            const detailedExplanation = TOPIC_EXPLANATIONS[topic.id];

            return (
              <article
                key={topic.id}
                id={`slownik-${topic.id}`}
                className="scroll-mt-20 rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-3.5">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-stone-500">
                      <span className="tabular-nums font-semibold text-stone-700">
                        {topic.number}.
                      </span>{' '}
                      <span aria-hidden="true">·</span> {topic.categoryLabel}
                      {isSelectedForStudy && (
                        <>
                          {' '}
                          <span aria-hidden="true">·</span>{' '}
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            W zakładce Nauka
                          </span>
                        </>
                      )}
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900">
                      {topic.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenStudy(topic.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tryb nauki</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartGame(topic.id, 'quiz')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap"
                    >
                      <Gamepad2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                      <span>Quiz</span>
                    </button>
                  </div>
                </div>

                {/* Full Verbatim Text */}
                <div className="space-y-1.5 font-serif text-base sm:text-lg leading-relaxed text-stone-900">
                  {topic.segments.map((seg) => (
                    <p
                      key={seg.id}
                      className={`flex items-baseline gap-2.5 ${
                        seg.isRubric ? 'italic text-stone-500' : ''
                      }`}
                    >
                      {seg.label && (
                        <span className="shrink-0 font-sans text-sm font-semibold tabular-nums text-stone-400">
                          {seg.label}
                        </span>
                      )}
                      <span>{seg.text}</span>
                    </p>
                  ))}
                </div>

                {/* Short Summary */}
                <div className="rounded-2xl bg-stone-50 p-4 text-sm leading-relaxed text-stone-600">
                  <span className="font-semibold text-stone-800">
                    {detailedExplanation ? 'W skrócie: ' : 'Wyjaśnienie: '}
                  </span>
                  {topic.summaryForChild}
                </div>

                {/* Expandable Full Explanation */}
                {detailedExplanation && (
                  <TopicExplanationPanel
                    topicTitle={topic.title}
                    explanation={detailedExplanation}
                    isExpanded={Boolean(expandedIds[topic.id])}
                    onToggle={() => toggleExplanation(topic.id)}
                  />
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
