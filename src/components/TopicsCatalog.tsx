import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  Gamepad2,
  Search,
  ShieldCheck,
} from 'lucide-react';
import heroBookImg from '../assets/images/hero_catechism_book_1796664351627.webp';
import doveBadgeImg from '../assets/images/badge_prayers_dove_1796664351080.webp';
import lanternBadgeImg from '../assets/images/badge_truths_lantern_1796664351642.webp';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { CatechismTopic, GameMode, ProgressMap, TopicCategory } from '../types/catechism';
import { normalizeSearchText } from '../utils/search';
import { PWAInstallButton } from './PWAInstallControls';

interface TopicsCatalogProps {
  selectedTopics: CatechismTopic[];
  progress: ProgressMap;
  onSelectTopic: (topicId: string) => void;
  onStartGame: (topicId: string, mode: GameMode) => void;
  onOpenDictionary: () => void;
  onOpenParentPanel: () => void;
}

type CategoryFilter = 'all' | TopicCategory;

export function TopicsCatalog({
  selectedTopics,
  progress,
  onSelectTopic,
  onStartGame,
  onOpenDictionary,
  onOpenParentPanel,
}: TopicsCatalogProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);

  const filteredTopics = selectedTopics.filter((topic) => {
    const matchesCat = categoryFilter === 'all' || topic.category === categoryFilter;
    const q = normalizeSearchText(searchQuery.trim());
    const matchesSearch =
      !q ||
      normalizeSearchText(topic.title).includes(q) ||
      topic.segments.some((s) => normalizeSearchText(s.text).includes(q));
    return matchesCat && matchesSearch;
  });

  const nextTopic =
    selectedTopics.find(
      (t) => !progress[t.id]?.masteredByChild && !progress[t.id]?.verifiedByParent
    ) ?? selectedTopics[0];

  const totalSelected = selectedTopics.length;
  const totalAll = CATECHISM_TOPICS.length;
  const isFilteredByParent = totalSelected < totalAll;
  const selectedMasteredCount = selectedTopics.filter(
    (t) => progress[t.id]?.masteredByChild || progress[t.id]?.verifiedByParent
  ).length;

  const prayersCount = selectedTopics.filter((t) => t.category === 'modlitwy').length;
  const actsCount = selectedTopics.filter((t) => t.category === 'akty').length;
  const truthsCount = selectedTopics.filter((t) => t.category === 'prawdy').length;

  return (
    <div className="space-y-8 pb-24 lg:pb-10">
      {/* Hero Banner Split (Balanced 2-col on Desktop, Clean Stacked on Mobile) */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-stone-500">
                {isFilteredByParent
                  ? `Wybrane do nauki: ${totalSelected} z ${totalAll} tematów · Nauka z podświetlaniem`
                  : `${totalAll} modlitw i prawd katechetycznych · Nauka z podświetlaniem`}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 leading-[1.15]">
                Ucz się modlitw krok po kroku razem z rodzicami
              </h1>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-stone-600">
                Czytaj tekst z podświetlaniem słowo po słowie, odkrywaj zakryte fragmenty i utrwalaj wiadomości w interaktywnych grach oraz quizach.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {nextTopic ? (
                <button
                  type="button"
                  onClick={() => onSelectTopic(nextTopic.id)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:scale-[0.98] whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Otwórz: {nextTopic.number}. {nextTopic.title}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenParentPanel}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Wybierz treści dla rodziców</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onStartGame('all', 'quiz')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-5 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap"
              >
                <Gamepad2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Wielki Quiz</span>
              </button>

              <PWAInstallButton />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-stone-100 pt-4 text-xs text-stone-500">
              <span className="tabular-nums font-medium text-stone-700">
                Opanowane: {selectedMasteredCount} z {totalSelected} tematów
              </span>
              <span aria-hidden="true">·</span>
              <span>4 tryby gier i ćwiczeń</span>
              {isFilteredByParent && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onOpenParentPanel}
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    Zmień wybrane treści ({totalSelected}/{totalAll})
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="relative min-h-[200px] lg:col-span-5 bg-stone-100">
            {!heroImgError ? (
              <img
                src={heroBookImg}
                alt="Ilustrowana książeczka do nauki modlitw na słonecznym drewnianym biurku"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-stone-100 p-8 text-center">
                <BookOpen className="h-10 w-10 text-amber-700" aria-hidden="true" />
                <p className="mt-2 font-display text-lg font-semibold text-stone-800">
                  Mały Katechizm
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      {totalSelected === 0 ? (
        <section className="rounded-3xl border border-stone-200 bg-white p-8 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-500">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-stone-900">
              Brak zaznaczonych treści do nauki
            </h2>
            <p className="mx-auto max-w-md text-sm text-stone-600">
              W zakładce „Dla rodziców” odznaczono wszystkie tematy. Zaznacz wybrane modlitwy i prawdy, aby pojawiły się tutaj — lub zajrzyj do pełnego Słownika.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenParentPanel}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Zaznacz treści w „Dla rodziców”</span>
            </button>
            <button
              type="button"
              onClick={onOpenDictionary}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap"
            >
              <BookText className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>Otwórz Słownik ({totalAll})</span>
            </button>
          </div>
        </section>
      ) : (
        <section aria-label={`Lista ${totalSelected} tematów do nauki`} className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Category Segmented Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-stone-100 p-1">
              {(
                [
                  { id: 'all', label: `Wszystkie (${totalSelected})` },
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

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Szukaj modlitwy lub prawdy..."
                aria-label="Szukaj modlitwy lub prawdy"
                className="min-h-[44px] w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Topics Grid */}
          {filteredTopics.length === 0 ? (
            <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
              Brak zaznaczonych tematów pasujących do tego filtra lub wyszukiwania. Wszystkie {totalAll} tekstów znajdziesz w zakładce Słownik.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTopics.map((topic) => {
                const p = progress[topic.id];
                const isMastered = Boolean(p?.masteredByChild || p?.verifiedByParent);
                const previewText = topic.segments
                  .slice(0, 2)
                  .map((s) =>
                    s.label && s.label !== 'Wstęp' && s.label !== 'K.' && s.label !== 'W.'
                      ? `${s.label} ${s.text}`
                      : s.text
                  )
                  .join(' ');

                return (
                  <article
                    key={topic.id}
                    className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-xs font-medium text-stone-500">
                          <span className="tabular-nums font-semibold text-stone-700">
                            {topic.number}.
                          </span>{' '}
                          <span aria-hidden="true">·</span> {topic.categoryLabel}
                        </span>

                        {isMastered && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Opanowane</span>
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2 font-display text-xl font-semibold text-stone-900">
                        {topic.title}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600 font-serif">
                        {previewText}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectTopic(topic.id)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 whitespace-nowrap"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Czytaj i ucz się</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onStartGame(topic.id, 'luki')}
                        aria-label={`Zagraj w grę dla tematu ${topic.title}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50 whitespace-nowrap"
                      >
                        <span>Graj</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Visual Companions Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-3xl border border-stone-200 bg-white p-4 sm:p-5">
          <img
            src={doveBadgeImg}
            alt="Akwarelowa ilustracja gołębicy z gałązką oliwną"
            referrerPolicy="no-referrer"
            className="h-20 w-20 shrink-0 rounded-2xl object-cover border border-stone-100"
          />
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-stone-900">
              Codzienna modlitwa z podświetlaniem
            </h3>
            <p className="text-xs leading-relaxed text-stone-600">
              Kliknij „Podświetlaj tekst” w dowolnej modlitwie, aby kolejne słowa prowadziły wzrok dziecka podczas wspólnego czytania.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-3xl border border-stone-200 bg-white p-4 sm:p-5">
          <img
            src={lanternBadgeImg}
            alt="Akwarelowa ilustracja złotej latarenki i zwoju"
            referrerPolicy="no-referrer"
            className="h-20 w-20 shrink-0 rounded-2xl object-cover border border-stone-100"
          />
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-stone-900">
              Prawdy wiary i przykazania w grach
            </h3>
            <p className="text-xs leading-relaxed text-stone-600">
              Uzupełniaj luki, układaj przykazania i sakramenty w kolejności oraz sprawdzaj wiedzę w quizie z objaśnieniami.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
