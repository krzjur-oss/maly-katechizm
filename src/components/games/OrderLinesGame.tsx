import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { CatechismTopic, TextSegment } from '../../types/catechism';

interface OrderLinesGameProps {
  topic: CatechismTopic;
  onWin: (topicId: string) => void;
}

function shuffleSegments(items: TextSegment[]): TextSegment[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not already in exact sorted order if >= 2 items
  if (arr.length >= 2 && arr.every((el, idx) => el.id === items[idx].id)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export function OrderLinesGame({ topic, onWin }: OrderLinesGameProps) {
  // For the 10 Commandments (11 segments), keep gameplay crisp by using numbered commandments 1-10 (or first 6 / 5-10) or all 10 without the intro
  const targetSegments = useMemo(() => {
    const clean = topic.segments.filter((s) => s.label !== 'Wstęp' && !s.isRubric);
    return clean;
  }, [topic.segments]);

  const [seed, setSeed] = useState(0);
  const shuffledPool = useMemo(() => shuffleSegments(targetSegments), [targetSegments, seed]);

  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [showTextPeek, setShowTextPeek] = useState(false);
  const [wonRecorded, setWonRecorded] = useState(false);

  const segmentById = useMemo(() => {
    const map: Record<string, TextSegment> = {};
    targetSegments.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, [targetSegments]);

  const handleAddToSequence = (id: string) => {
    if (checked) setChecked(false);
    if (placedIds.includes(id)) return;
    setPlacedIds((prev) => [...prev, id]);
  };

  const handleRemoveFromSequence = (id: string) => {
    if (checked) setChecked(false);
    setPlacedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleReset = (reshuffle = false) => {
    setPlacedIds([]);
    setChecked(false);
    setWonRecorded(false);
    if (reshuffle) setSeed((s) => s + 1);
  };

  const isComplete = placedIds.length === targetSegments.length;
  const correctPositions = placedIds.filter(
    (id, idx) => targetSegments[idx]?.id === id
  ).length;
  const isAllCorrect = checked && correctPositions === targetSegments.length;

  const handleCheck = () => {
    setChecked(true);
    if (correctPositions === targetSegments.length && !wonRecorded) {
      setWonRecorded(true);
      onWin(topic.id);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-stone-500">Gra: Ułóż w kolejności</p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-stone-900">
            {topic.number}. {topic.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowTextPeek((v) => !v)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          <Eye className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span>{showTextPeek ? 'Ukryj podgląd' : 'Podgląd tekstu'}</span>
        </button>
      </div>

      {showTextPeek && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-stone-800 space-y-1.5">
          <p className="font-semibold text-amber-950">Właściwa kolejność:</p>
          {targetSegments.map((seg, i) => (
            <p key={seg.id} className="font-serif">
              <span className="font-sans font-semibold text-stone-500 mr-1.5">
                {seg.label ?? `${i + 1}.`}
              </span>
              {seg.text}
            </p>
          ))}
        </div>
      )}

      {/* Two-Column / Mobile Stacked Ordering Area */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Placed Sequence */}
        <div className="rounded-3xl border border-stone-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-stone-900">
              Twoja kolejność ({placedIds.length}/{targetSegments.length})
            </h3>
            {placedIds.length > 0 && (
              <button
                type="button"
                onClick={() => handleReset(false)}
                className="text-xs font-medium text-stone-500 hover:text-stone-900"
              >
                Wyczyść ułożenie
              </button>
            )}
          </div>

          {placedIds.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-6 text-center text-sm text-stone-500">
              Klikaj kafelki z rozsypanki po kolei od początku do końca.
            </div>
          ) : (
            <div className="space-y-2">
              {placedIds.map((id, idx) => {
                const seg = segmentById[id];
                const isRightSpot = checked && targetSegments[idx]?.id === id;
                const isWrongSpot = checked && !isRightSpot;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleRemoveFromSequence(id)}
                    className={`flex w-full min-h-[48px] items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left transition-colors ${
                      isRightSpot
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : isWrongSpot
                          ? 'border-rose-300 bg-rose-50 text-rose-950'
                          : 'border-blue-200 bg-blue-50/50 text-stone-900 hover:bg-blue-50'
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="shrink-0 text-xs font-bold tabular-nums text-blue-700">
                        {idx + 1}.
                      </span>
                      <span className="font-serif text-base">{seg?.text}</span>
                    </div>
                    <span className="shrink-0 text-xs text-stone-400">Cofnij</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Shuffled Pool */}
        <div className="rounded-3xl border border-stone-200 bg-stone-50 p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-semibold text-stone-900">Rozsypane części tekstu</h3>
          <div className="space-y-2">
            {shuffledPool.map((seg) => {
              const isPlaced = placedIds.includes(seg.id);
              return (
                <button
                  key={seg.id}
                  type="button"
                  disabled={isPlaced}
                  onClick={() => handleAddToSequence(seg.id)}
                  className={`flex w-full min-h-[48px] items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left transition-all ${
                    isPlaced
                      ? 'border-stone-200 bg-stone-100 text-stone-400 opacity-45'
                      : 'border-stone-200 bg-white text-stone-900 shadow-xs hover:border-blue-300 hover:bg-blue-50/40 active:scale-[0.99]'
                  }`}
                >
                  <span className="font-serif text-base">{seg.text}</span>
                  {!isPlaced && (
                    <span className="shrink-0 text-xs font-medium text-blue-700">Dodaj</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {checked && (
        <div
          role="status"
          className={`flex items-center gap-3 rounded-2xl border p-4 ${
            isAllCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          {isAllCorrect ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" aria-hidden="true" />
          ) : (
            <XCircle className="h-6 w-6 text-rose-600 shrink-0" aria-hidden="true" />
          )}
          <p className="text-sm font-semibold">
            {isAllCorrect
              ? 'Brawo! Cała kolejność ułożona bezbłędnie.'
              : `Na właściwym miejscu: ${correctPositions} z ${targetSegments.length}. Kliknij czerwone kafelki, aby je przestawić.`}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!isComplete}
          onClick={handleCheck}
          className="inline-flex min-h-[48px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-40"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Sprawdź kolejność</span>
        </button>

        <button
          type="button"
          onClick={() => handleReset(true)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Wymieszaj ponownie</span>
        </button>
      </div>
    </div>
  );
}
