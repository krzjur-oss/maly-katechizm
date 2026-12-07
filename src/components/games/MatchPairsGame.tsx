import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { MATCH_PAIR_SETS, MatchPairItem } from '../../data/catechismData';

interface MatchPairsGameProps {
  onWin: (topicId: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchPairsGame({ onWin }: MatchPairsGameProps) {
  const [setIndex, setSetIndex] = useState(0);
  const currentSet = MATCH_PAIR_SETS[setIndex];

  const [seed, setSeed] = useState(0);
  const leftItems = useMemo(() => currentSet.pairs, [currentSet]);
  const rightItems = useMemo(() => shuffle(currentSet.pairs), [currentSet, seed]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [wonSet, setWonSet] = useState(false);

  const handleSelectSet = (idx: number) => {
    setSetIndex(idx);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPair(null);
    setWonSet(false);
    setSeed((s) => s + 1);
  };

  const handleTapRight = (rightItem: MatchPairItem) => {
    if (!selectedLeft || matchedIds.includes(rightItem.id)) return;

    if (selectedLeft === rightItem.id) {
      const nextMatched = [...matchedIds, rightItem.id];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setWrongPair(null);

      if (nextMatched.length === currentSet.pairs.length && !wonSet) {
        setWonSet(true);
        const topics = new Set(currentSet.pairs.map((p) => p.topicId));
        topics.forEach((id) => onWin(id));
      }
    } else {
      setWrongPair({ left: selectedLeft, right: rightItem.id });
      window.setTimeout(() => {
        setWrongPair(null);
      }, 650);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-stone-500">Gra: Dopasuj pary</p>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900">
          {currentSet.title}
        </h2>
      </div>

      {/* Set Selector */}
      <div className="flex flex-wrap gap-2">
        {MATCH_PAIR_SETS.map((set, idx) => (
          <button
            key={set.id}
            type="button"
            onClick={() => handleSelectSet(idx)}
            className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              idx === setIndex
                ? 'bg-blue-700 text-white'
                : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            Zestaw {idx + 1}
          </button>
        ))}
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
          <button
            type="button"
            onClick={() => handleSelectSet((setIndex + 1) % MATCH_PAIR_SETS.length)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            <span>Następny zestaw</span>
          </button>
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
