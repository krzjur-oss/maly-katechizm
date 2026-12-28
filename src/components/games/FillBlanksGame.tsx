import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Eye, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { CatechismTopic } from '../../types/catechism';

interface FillBlanksGameProps {
  topic: CatechismTopic;
  onWin: (topicId: string) => void;
  onOpenStudy: (topicId: string) => void;
}

type BlankDensity = 'easy' | 'standard' | 'hard';

const POLISH_STOP_WORDS = new Set([
  'oraz', 'albo', 'który', 'która', 'które', 'któryś', 'przez', 'przed', 'przede',
  'mnie', 'tobie', 'jego', 'nasz', 'nasza', 'nasze', 'naszym', 'naszego', 'naszych',
  'naszymi', 'swoim', 'swojego', 'swojej', 'swojemu', 'swoją', 'twoja', 'twoje',
  'twojego', 'twoją', 'swego', 'swój', 'wszystko', 'wszystkich', 'wszystkimi',
  'wszystkie', 'wszystkiego', 'jako', 'jednak', 'będzie', 'była', 'jest', 'twego',
  'twej', 'tego', 'tych', 'także', 'przeto', 'choć', 'tylko', 'sobie', 'sobą',
  'nami', 'wami', 'nimi', 'niego', 'nich', 'również', 'stamtąd', 'ponieważ',
  'według', 'między', 'przeciw', 'którzy', 'którego', 'którą', 'sądzę', 'bardzo',
  'zawsze', 'teraz', 'więc', 'bądź', 'daj', 'abyś', 'ciebie', 'cóż',
]);

interface Token {
  id: string;
  raw: string;
  cleanWord: string;
  trailingPunct: string;
  isBlank: boolean;
  blankIndex?: number;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function computeTargetBlanks(
  topic: CatechismTopic,
  totalWords: number,
  density: BlankDensity
): number {
  const kwCount = topic.keyWordsForBlanks.length;

  if (density === 'easy') {
    return Math.min(6, Math.max(3, Math.round(totalWords * 0.25)));
  }

  if (density === 'hard') {
    const proportional = Math.round(totalWords * 0.42);
    return Math.min(24, Math.max(kwCount, proportional, topic.isOrderedList ? kwCount : 4));
  }

  // standard (default): more blanks wherever the text allows it
  const proportional = topic.isOrderedList
    ? Math.round(totalWords * 0.32)
    : Math.round(totalWords * 0.3);
  return Math.min(18, Math.max(kwCount, proportional, 3));
}

function buildBlankExercise(topic: CatechismTopic, density: BlankDensity) {
  const targetKeywords = new Set(topic.keyWordsForBlanks.map((w) => w.toLowerCase()));
  const usedBlankWords = new Set<string>();

  const lines: {
    segmentId: string;
    label?: string;
    isRubric?: boolean;
    rawText?: string;
    tokens: Token[];
  }[] = [];
  let totalWords = 0;

  topic.segments.forEach((seg, sIdx) => {
    if (seg.isRubric) {
      lines.push({
        segmentId: seg.id,
        label: seg.label,
        isRubric: true,
        rawText: seg.text,
        tokens: [],
      });
      return;
    }

    const words = seg.text.split(/\s+/).filter(Boolean);
    totalWords += words.length;

    const tokens: Token[] = words.map((raw, wIdx) => {
      const match = raw.match(/^([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+)(.*)$/);
      const cleanWord = match ? match[1] : raw;
      const trailingPunct = match ? match[2] : '';
      return {
        id: `${sIdx}-${wIdx}`,
        raw,
        cleanWord,
        trailingPunct,
        isBlank: false,
      };
    });

    lines.push({ segmentId: seg.id, label: seg.label, tokens });
  });

  const maxBlanks = computeTargetBlanks(topic, totalWords, density);

  // Collect matching keyword token candidates
  const keywordCandidates: Token[] = [];
  const seenKw = new Set<string>();
  lines.forEach((line) => {
    if (line.isRubric) return;
    line.tokens.forEach((tok) => {
      const lower = tok.cleanWord.toLowerCase();
      if (targetKeywords.has(lower) && !seenKw.has(lower) && /^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+$/.test(tok.cleanWord)) {
        seenKw.add(lower);
        keywordCandidates.push(tok);
      }
    });
  });

  // In easy mode, shuffle keyword candidates so new rounds vary.
  // In standard/hard mode, pick all available keywords first (up to maxBlanks).
  const orderedKeywords =
    density === 'easy' && keywordCandidates.length > maxBlanks
      ? shuffleArray(keywordCandidates)
      : keywordCandidates;

  const selectedTokens = new Set<Token>();

  for (const tok of orderedKeywords) {
    if (selectedTokens.size >= maxBlanks) break;
    const lower = tok.cleanWord.toLowerCase();
    if (!usedBlankWords.has(lower)) {
      usedBlankWords.add(lower);
      selectedTokens.add(tok);
    }
  }

  // Supplement with additional meaningful words when the text allows more blanks
  if (selectedTokens.size < maxBlanks) {
    const extraNonAdjacent: Token[] = [];
    const extraAny: Token[] = [];

    lines.forEach((line) => {
      if (line.isRubric) return;
      line.tokens.forEach((tok, idx) => {
        if (selectedTokens.has(tok)) return;
        const lower = tok.cleanWord.toLowerCase();
        if (
          tok.cleanWord.length < 4 ||
          !/^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+$/.test(tok.cleanWord) ||
          usedBlankWords.has(lower) ||
          POLISH_STOP_WORDS.has(lower)
        ) {
          return;
        }
        const prevSelected = idx > 0 && selectedTokens.has(line.tokens[idx - 1]);
        const nextSelected = idx < line.tokens.length - 1 && selectedTokens.has(line.tokens[idx + 1]);
        if (!prevSelected && !nextSelected) {
          extraNonAdjacent.push(tok);
        } else {
          extraAny.push(tok);
        }
      });
    });

    const candidates = [
      ...shuffleArray(extraNonAdjacent),
      ...shuffleArray(extraAny),
    ];

    for (const tok of candidates) {
      if (selectedTokens.size >= maxBlanks) break;
      const lower = tok.cleanWord.toLowerCase();
      if (!usedBlankWords.has(lower)) {
        // Keep short lines from becoming completely empty in standard mode
        usedBlankWords.add(lower);
        selectedTokens.add(tok);
      }
    }
  }

  // Fallback for ultra-short edge cases if still fewer than 2 blanks
  if (selectedTokens.size < 2) {
    lines.forEach((line) => {
      if (line.isRubric) return;
      line.tokens.forEach((tok) => {
        if (!selectedTokens.has(tok) && tok.cleanWord.length >= 3 && selectedTokens.size < 3) {
          selectedTokens.add(tok);
        }
      });
    });
  }

  // Assign blankIndex in natural reading order
  const answers: string[] = [];
  lines.forEach((line) => {
    line.tokens.forEach((tok) => {
      if (selectedTokens.has(tok)) {
        tok.isBlank = true;
        tok.blankIndex = answers.length;
        answers.push(tok.cleanWord);
      }
    });
  });

  const bank = shuffleArray(
    answers.map((word, idx) => ({ id: `bank-${idx}-${word}`, word }))
  );

  return { lines, answers, bank };
}

export function FillBlanksGame({ topic, onWin, onOpenStudy }: FillBlanksGameProps) {
  const [roundSeed, setRoundSeed] = useState(0);
  const [density, setDensity] = useState<BlankDensity>('standard');
  const exercise = useMemo(
    () => buildBlankExercise(topic, density),
    [topic, density, roundSeed]
  );

  const [filled, setFilled] = useState<Record<number, { bankId: string; word: string }>>({});
  const [selectedBlank, setSelectedBlank] = useState<number>(0);
  const [checked, setChecked] = useState(false);
  const [showTextPeek, setShowTextPeek] = useState(false);
  const [wonRecorded, setWonRecorded] = useState(false);

  const resetRound = (newSeed = false) => {
    setFilled({});
    setSelectedBlank(0);
    setChecked(false);
    setWonRecorded(false);
    if (newSeed) setRoundSeed((s) => s + 1);
  };

  const handleChangeDensity = (nextDensity: BlankDensity) => {
    if (nextDensity === density) return;
    setDensity(nextDensity);
    setFilled({});
    setSelectedBlank(0);
    setChecked(false);
    setWonRecorded(false);
  };

  const usedBankIds = new Set(Object.values(filled).map((f) => f.bankId));

  const handleSelectBankWord = (bankItem: { id: string; word: string }) => {
    if (checked) setChecked(false);

    // Find target blank: selectedBlank if empty, else first empty blank
    let targetIdx = selectedBlank;
    if (filled[targetIdx] !== undefined) {
      const firstEmpty = exercise.answers.findIndex((_, idx) => filled[idx] === undefined);
      if (firstEmpty === -1) return;
      targetIdx = firstEmpty;
    }

    const nextFilled = {
      ...filled,
      [targetIdx]: { bankId: bankItem.id, word: bankItem.word },
    };
    setFilled(nextFilled);

    const nextEmpty = exercise.answers.findIndex((_, idx) => nextFilled[idx] === undefined);
    if (nextEmpty !== -1) {
      setSelectedBlank(nextEmpty);
    }
  };

  const handleTapBlank = (blankIndex: number) => {
    if (checked) setChecked(false);
    if (filled[blankIndex]) {
      // Remove word back to bank
      const next = { ...filled };
      delete next[blankIndex];
      setFilled(next);
    }
    setSelectedBlank(blankIndex);
  };

  const filledCount = Object.keys(filled).length;
  const allFilled = exercise.answers.every((_, idx) => filled[idx] !== undefined);
  const correctCount = exercise.answers.filter(
    (ans, idx) => filled[idx]?.word.toLowerCase() === ans.toLowerCase()
  ).length;
  const isAllCorrect = checked && correctCount === exercise.answers.length;

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === exercise.answers.length && !wonRecorded) {
      setWonRecorded(true);
      onWin(topic.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Peek Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-stone-500">Gra: Uzupełnij luki</p>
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
          <span>{showTextPeek ? 'Ukryj podgląd tekstu' : 'Podgląd pełnego tekstu'}</span>
        </button>
      </div>

      {/* Blank Density Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Liczba luk w tekście"
          className="inline-flex rounded-xl bg-stone-100 p-1"
        >
          {(
            [
              { id: 'easy', label: 'Mniej luk' },
              { id: 'standard', label: 'Standard' },
              { id: 'hard', label: 'Dużo luk' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={density === item.id}
              onClick={() => handleChangeDensity(item.id)}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                density === item.id
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-medium tabular-nums text-stone-500">
          Liczba luk w tej rundzie: {exercise.answers.length}
        </span>
      </div>

      {/* Optional Text Peek Panel */}
      {showTextPeek && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-stone-800 space-y-1.5">
          <p className="font-semibold text-amber-950">Ściąga — pełny tekst do przypomnienia:</p>
          {topic.segments.map((seg) => (
            <p
              key={seg.id}
              className={`font-serif leading-relaxed ${
                seg.isRubric ? 'italic text-stone-500' : ''
              }`}
            >
              {seg.label ? `${seg.label} ` : ''}
              {seg.text}
            </p>
          ))}
        </div>
      )}

      {/* Text with Blank Slots */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-7 space-y-3 shadow-xs">
        <p className="text-xs text-stone-500">
          Kliknij słowo z banku poniżej, aby wstawić je w podświetlone puste miejsce. Kliknięcie wypełnionej luki cofa słowo.
        </p>

        <div className="space-y-2.5 pt-1">
          {exercise.lines.map((line) =>
            line.isRubric ? (
              <div
                key={line.segmentId}
                className="flex items-baseline gap-2.5 text-lg sm:text-xl leading-[1.8] font-serif"
              >
                {line.label && (
                  <span className="shrink-0 font-sans text-sm font-semibold tabular-nums text-stone-400">
                    {line.label}
                  </span>
                )}
                <p className="italic text-stone-500">{line.rawText}</p>
              </div>
            ) : (
            <div key={line.segmentId} className="flex items-baseline gap-2.5 text-lg sm:text-xl leading-[1.8] font-serif">
              {line.label && (
                <span className="shrink-0 font-sans text-sm font-semibold tabular-nums text-stone-400">
                  {line.label}
                </span>
              )}
              <p className="text-stone-900">
                {line.tokens.map((tok) => {
                  if (!tok.isBlank || tok.blankIndex === undefined) {
                    return <span key={tok.id}>{tok.raw} </span>;
                  }

                  const bIdx = tok.blankIndex;
                  const entry = filled[bIdx];
                  const isSelected = selectedBlank === bIdx;
                  const isCorrect =
                    checked &&
                    entry?.word.toLowerCase() === exercise.answers[bIdx].toLowerCase();
                  const isWrong = checked && entry && !isCorrect;

                  return (
                    <span key={tok.id} className="inline-flex items-baseline">
                      <button
                        type="button"
                        onClick={() => handleTapBlank(bIdx)}
                        className={`inline-flex min-h-[38px] min-w-[84px] items-center justify-center rounded-xl border-2 px-3 py-0.5 mx-1 font-sans text-base font-semibold transition-colors ${
                          isCorrect
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : isWrong
                              ? 'border-rose-400 bg-rose-50 text-rose-800'
                              : entry
                                ? 'border-blue-600 bg-blue-50 text-blue-900'
                                : isSelected
                                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                                  : 'border-dashed border-stone-300 bg-stone-50 text-stone-400 hover:border-stone-400'
                        }`}
                      >
                        {entry ? entry.word : '......'}
                      </button>
                      {tok.trailingPunct}{' '}
                    </span>
                  );
                })}
              </p>
            </div>
            )
          )}
        </div>
      </div>

      {/* Word Bank */}
      <div className="rounded-3xl border border-stone-200 bg-stone-50 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-stone-600">
          <span>Bank słów do wstawienia:</span>
          <span className="tabular-nums text-stone-500">
            Uzupełniono: {filledCount} / {exercise.answers.length}
          </span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {exercise.bank.map((item) => {
            const isUsed = usedBankIds.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={isUsed}
                onClick={() => handleSelectBankWord(item)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                  isUsed
                    ? 'border-stone-200 bg-stone-100 text-stone-400 opacity-50'
                    : 'border-stone-300 bg-white text-stone-800 shadow-xs hover:border-blue-400 hover:bg-blue-50 active:scale-[0.97]'
                }`}
              >
                {item.word}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Banner */}
      {checked && (
        <div
          role="status"
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
            isAllCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-3">
            {isAllCorrect ? (
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="h-6 w-6 text-rose-600 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold text-sm">
                {isAllCorrect
                  ? 'Świetnie! Wszystkie brakujące słowa są na właściwym miejscu.'
                  : `Poprawnych słów: ${correctCount} z ${exercise.answers.length}. Kliknij czerwone pola, aby poprawić.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenStudy(topic.id)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 border border-stone-200 hover:bg-stone-50"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Wróć do tekstu</span>
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!allFilled}
          onClick={handleCheck}
          className="inline-flex min-h-[48px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-40"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Sprawdź odpowiedzi</span>
        </button>

        <button
          type="button"
          onClick={() => resetRound(true)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Nowe rozdanie</span>
        </button>
      </div>
    </div>
  );
}
