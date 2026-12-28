import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { MATCH_PAIR_SETS, MatchPairItem } from '../../data/catechismData';

interface MatchPairsGameProps {
  onWinSet: (topicIds: string[]) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchPairsGame({ onWinSet }: MatchPairsGameProps) {
  const [setIndex, setSetIndex] = useState(0);
  const currentSet = MATCH_PAIR_SETS[setIndex];

  const [seed, setSeed] = useState(0);
  const leftItems = useMemo(() => currentSet.pairs, [currentSet]);
  const rightItems = useMemo(() => shuffle(currentSet.pairs), [currentSet, seed]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [wonSet, setWonSet] = useState(false);

  const wrongTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
    };
  }, []);

  const clearWrongTimer = () => {
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }
  };

  const handleSelectSet = (idx: number) => {
    clearWrongTimer();
    const safeIdx = ((idx % MATCH_PAIR_SETS.length) + MATCH_PAIR_SETS.length) % MATCH_PAIR_SETS.length;
    setSetIndex(safeIdx);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPair(null);
    setWonSet(false);
    setSeed((s) => s + 1);
  };

  const handleRandomSet = () => {
    if (MATCH_PAIR_SETS.length <= 1) {
      handleSelectSet(0);
      return;
    }
    let nextIdx = setIndex;
    while (nextIdx === setIndex) {
      nextIdx = Math.floor(Math.random() * MATCH_PAIR_SETS.length);
    }
    handleSelectSet(nextIdx);
  };

  const handleTapRight = (rightItem: MatchPairItem) => {
    if (!selectedLeft || matchedIds.includes(rightItem.id)) return;

    if (selectedLeft === rightItem.id) {
      clearWrongTimer();
      const nextMatched = [...matchedIds, rightItem.id];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setWrongPair(null);

      if (nextMatched.length === currentSet.pairs.length && !wonSet) {
        setWonSet(true);
        const topics = Array.from(new Set(currentSet.pairs.map((p) => p.topicId)));
        onWinSet(topics);
      }
    } else {
      clearWrongTimer();
      setWrongPair({ left: selectedLeft, right: rightItem.id });
      wrongTimerRef.current = window.setTimeout(() => {
        setWrongPair(null);
        wrongTimerRef.current = null;
      }, 650);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-stone-500 tabular-nums">
            Gra: Dopasuj pary · Zestaw {setIndex + 1} z {MATCH_PAIR_SETS.length}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900">
            {currentSet.title}
          </h2>
        </div>
      </div>

      {/* Set Selector (scales cleanly for many sets) */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 rounded-2xl border border-stone-200 bg-white p-3.5">
        <label htmlFor="match-set-select" className="sr-only">
          Wybierz zestaw par
        </label>
        <select
          id="match-set-select"
          value={setIndex}
          onChange={(e) => handleSelectSet(Number(e.target.value))}
          className="min-h-[44px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-900 focus:border-blue-600 focus:bg-white focus:outline-none"
        >
          {MATCH_PAIR_SETS.map((set, idx) => (
            <option key={set.id} value={idx}>
              {idx + 1}. {set.title}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelectSet(setIndex - 1)}
            aria-label="Poprzedni zestaw"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleRandomSet}
            className="inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>Losowy zestaw</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSet(setIndex + 1)}
            aria-label="Następny zestaw"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="text-sm text-stone-600">
        Najpierw wybierz hasło po lewej, a potem dopasuj pasujący początek lub treść po prawej.
      </p>

      {/* Columns */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2.5">
          {leftItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedLeft === item.id;
            const isWrong = wrongPair?.left === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  clearWrongTimer();
                  setWrongPair(null);
                  setSelectedLeft(item.id);
                }}
                className={`flex min-h-[54px] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  isMatched
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-900'
                      : isSelected
                        ? 'border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700'
                        : 'border-stone-200 bg-white text-stone-900 hover:border-blue-300'
                }`}
              >
                <span>{item.left}</span>
                {isMatched && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isWrong = wrongPair?.right === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched || !selectedLeft}
                onClick={() => handleTapRight(item)}
                className={`flex min-h-[54px] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                  isMatched
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 font-medium'
                    : isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-900'
                      : selectedLeft
                        ? 'border-stone-300 bg-white text-stone-800 hover:border-blue-400 hover:bg-blue-50/40'
                        : 'border-stone-200 bg-stone-50 text-stone-500'
                }`}
              >
                <span className="font-serif text-base">{item.right}</span>
                {isMatched && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {wonSet && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold">
              Świetnie! Wszystkie pary w tym zestawie zostały połączone.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandomSet}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Losowy</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectSet(setIndex + 1)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
            >
              <span>Następny zestaw</span>
            </button>
          </div>
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={() => handleSelectSet(setIndex)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Zacznij ten zestaw od nowa</span>
        </button>
      </div>
    </div>
  );
}
