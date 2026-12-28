import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { getWordIndexFromCharIndex } from '../utils/speechSync';
import {
  drawNextMaskOffset,
  isRotatingMaskMode,
  shouldMaskWord,
} from '../utils/masking';
import {
  CatechismTopic,
  FontScale,
  GameMode,
  MaskMode,
  PaceSpeed,
  TopicProgress,
} from '../types/catechism';

interface StudyReaderProps {
  topic: CatechismTopic;
  topicProgress: TopicProgress;
  maskMode: MaskMode;
  onChangeMaskMode: (mode: MaskMode) => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  pace: PaceSpeed;
  onChangePace: (pace: PaceSpeed) => void;
  voiceEnabled: boolean;
  onChangeVoiceEnabled: (enabled: boolean) => void;
  onBack: () => void;
  onSelectTopic: (topicId: string) => void;
  onRecordStudy: (topicId: string) => void;
  onToggleMastered: (topicId: string) => void;
  onStartGame: (topicId: string, mode: GameMode) => void;
  prevTopic?: CatechismTopic;
  nextTopic?: CatechismTopic;
}

const WORD_PACE_MS: Record<PaceSpeed, number> = {
  slow: 620,
  normal: 410,
  fast: 270,
};

function pickPolishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const polishVoices = voices.filter((v) => {
    const lang = v.lang.replace('_', '-').toLowerCase();
    return lang === 'pl' || lang.startsWith('pl-');
  });
  if (polishVoices.length === 0) return null;

  const preferredNames = ['google polski', 'paulina', 'zosia', 'krzysztof', 'adam', 'marek', 'ewa'];
  const scored = [...polishVoices].sort((a, b) => {
    const score = (v: SpeechSynthesisVoice) => {
      let s = 0;
      const lang = v.lang.replace('_', '-').toLowerCase();
      const name = v.name.toLowerCase();
      if (lang === 'pl-pl') s += 10;
      if (v.localService) s += 3;
      if (preferredNames.some((p) => name.includes(p))) s += 5;
      if (v.default) s += 1;
      return s;
    };
    return score(b) - score(a);
  });

  return scored[0] ?? null;
}

function maskWord(word: string, mode: MaskMode): string {
  const match = word.match(/^([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+)(.*)$/);
  if (!match) return word;
  const [, letters, punct] = match;
  if (mode === 'initials') {
    return `${letters[0]}${'·'.repeat(Math.max(2, Math.min(5, letters.length - 1)))}${punct}`;
  }
  return `${'_'.repeat(Math.max(3, Math.min(8, letters.length)))}${punct}`;
}

function getSegmentSpokenPrefix(label?: string): string {
  return label && label !== 'Wstęp' && label !== 'K.' && label !== 'W.' ? `${label} ` : '';
}

export function StudyReader({
  topic,
  topicProgress,
  maskMode,
  onChangeMaskMode,
  fontScale,
  onChangeFontScale,
  pace,
  onChangePace,
  voiceEnabled,
  onChangeVoiceEnabled,
  onBack,
  onSelectTopic,
  onRecordStudy,
  onToggleMastered,
  onStartGame,
  prevTopic,
  nextTopic,
}: StudyReaderProps) {
  const playableIndices = useMemo(
    () =>
      topic.segments
        .map((seg, idx) => (seg.isRubric ? -1 : idx))
        .filter((idx) => idx >= 0),
    [topic.segments]
  );
  const firstPlayableIndex = playableIndices[0] ?? 0;
  const lastPlayableIndex = playableIndices[playableIndices.length - 1] ?? 0;

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(firstPlayableIndex);
  const [activeWordIndex, setActiveWordIndex] = useState<number>(-1);
  const [revealedWords, setRevealedWords] = useState<Record<string, boolean>>({});

  const studyLoggedRef = useRef<string | null>(null);
  const speechAvailable = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() =>
    speechAvailable ? window.speechSynthesis.getVoices() : []
  );
  const [voicesLoaded, setVoicesLoaded] = useState<boolean>(() =>
    speechAvailable ? window.speechSynthesis.getVoices().length > 0 : false
  );

  useEffect(() => {
    if (!speechAvailable) return;
    const syncVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      if (list.length > 0) {
        setVoicesLoaded(true);
      }
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, [speechAvailable]);

  const polishVoice = useMemo(() => pickPolishVoice(voices), [voices]);

  // Tokenize each non-rubric segment into words (rubrics excluded from word counter & highlight)
  const segmentWords = useMemo(() => {
    return topic.segments.map((seg) =>
      seg.isRubric ? [] : seg.text.split(/\s+/).filter(Boolean)
    );
  }, [topic.segments]);

  const segmentGlobalWordOffsets = useMemo(() => {
    let running = 0;
    return segmentWords.map((words) => {
      const start = running;
      running += words.length;
      return start;
    });
  }, [segmentWords]);

  const totalWords = useMemo(
    () => segmentWords.reduce((sum, arr) => sum + arr.length, 0),
    [segmentWords]
  );

  const initializedMaskKeyRef = useRef<string | null>(null);
  const [maskOffset, setMaskOffset] = useState<number>(0);

  useEffect(() => {
    if (!isRotatingMaskMode(maskMode)) {
      initializedMaskKeyRef.current = null;
      return;
    }
    const key = `${topic.id}:${maskMode}`;
    if (initializedMaskKeyRef.current === key) return;
    initializedMaskKeyRef.current = key;
    setMaskOffset(drawNextMaskOffset(topic.id, maskMode, totalWords));
  }, [topic.id, maskMode, totalWords]);

  const [speechPollTick, setSpeechPollTick] = useState(0);
  const [replayTick, setReplayTick] = useState(0);
  const [usingBoundarySync, setUsingBoundarySync] = useState(false);
  const speechDoneRef = useRef<boolean>(true);
  const speechSafetyTimerRef = useRef<number | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const boundaryActiveRef = useRef<boolean>(false);
  const singleSegmentModeRef = useRef<boolean>(false);

  const stopSpeech = useCallback(() => {
    speechDoneRef.current = true;
    activeUtteranceRef.current = null;
    boundaryActiveRef.current = false;
    setUsingBoundarySync(false);
    if (speechSafetyTimerRef.current !== null) {
      window.clearTimeout(speechSafetyTimerRef.current);
      speechSafetyTimerRef.current = null;
    }
    if (speechAvailable) {
      window.speechSynthesis.cancel();
    }
  }, [speechAvailable]);

  // Reset transient playback state whenever topic changes
  useEffect(() => {
    stopSpeech();
    singleSegmentModeRef.current = false;
    setIsPlaying(false);
    setActiveSegmentIndex(firstPlayableIndex);
    setActiveWordIndex(-1);
    setRevealedWords({});
    studyLoggedRef.current = null;
  }, [topic.id, firstPlayableIndex, stopSpeech]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  // Speak active segment in Polish when voiceEnabled and playing
  const speakSegment = useCallback(
    (segmentText: string, prefix: string) => {
      if (!voiceEnabled || !speechAvailable) {
        speechDoneRef.current = true;
        return;
      }
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      if (speechSafetyTimerRef.current !== null) {
        window.clearTimeout(speechSafetyTimerRef.current);
      }
      speechDoneRef.current = false;
      boundaryActiveRef.current = false;
      setUsingBoundarySync(false);

      const latestVoices = window.speechSynthesis.getVoices();
      const selectedVoice = polishVoice ?? pickPolishVoice(latestVoices);

      const fullText = `${prefix}${segmentText}`;
      const prefixLength = prefix.length;

      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = selectedVoice?.lang ? selectedVoice.lang.replace('_', '-') : 'pl-PL';
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.rate = pace === 'slow' ? 0.78 : pace === 'fast' ? 1.12 : 0.94;
      utterance.pitch = 1;

      utterance.onboundary = (event) => {
        if (activeUtteranceRef.current !== utterance) return;
        if (event.name !== 'word') return;
        const wordIdx = getWordIndexFromCharIndex(segmentText, event.charIndex, prefixLength);
        if (wordIdx === null) return;
        if (!boundaryActiveRef.current) {
          boundaryActiveRef.current = true;
          setUsingBoundarySync(true);
        }
        setActiveWordIndex(wordIdx);
      };

      utterance.onend = () => {
        if (activeUtteranceRef.current === utterance) {
          activeUtteranceRef.current = null;
          speechDoneRef.current = true;
          setSpeechPollTick((t) => t + 1);
        }
      };
      utterance.onerror = () => {
        if (activeUtteranceRef.current === utterance) {
          activeUtteranceRef.current = null;
          speechDoneRef.current = true;
          setSpeechPollTick((t) => t + 1);
        }
      };

      activeUtteranceRef.current = utterance;
      // Safety fallback scaled to word count and speech rate in case browser TTS does not fire onend
      const wordCount = fullText.split(/\s+/).filter(Boolean).length;
      const safetyTimeoutMs = Math.max(15000, (wordCount * 1000) / utterance.rate);
      speechSafetyTimerRef.current = window.setTimeout(() => {
        if (activeUtteranceRef.current === utterance) {
          activeUtteranceRef.current = null;
          speechDoneRef.current = true;
          setSpeechPollTick((t) => t + 1);
        }
      }, safetyTimeoutMs);
      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled, speechAvailable, pace, polishVoice]
  );

  // Trigger voice when segment advances, playback resumes, pace/voice changes, or voice is enabled mid-play
  useEffect(() => {
    if (isPlaying && voiceEnabled) {
      const seg = topic.segments[activeSegmentIndex];
      if (seg && !seg.isRubric) {
        const prefix = getSegmentSpokenPrefix(seg.label);
        setActiveWordIndex(0);
        speakSegment(seg.text, prefix);
      }
    }
  }, [isPlaying, activeSegmentIndex, replayTick, voiceEnabled, topic.segments, speakSegment]);

  // Word-by-word highlight timer (uses onboundary when emitted; falls back to WORD_PACE_MS; waits for onend)
  useEffect(() => {
    if (!isPlaying) return;

    if (studyLoggedRef.current !== topic.id) {
      studyLoggedRef.current = topic.id;
      onRecordStudy(topic.id);
    }

    const advanceOrStop = () => {
      if (singleSegmentModeRef.current) {
        singleSegmentModeRef.current = false;
        setIsPlaying(false);
        setActiveWordIndex(-1);
        return;
      }
      const nextPlayable = playableIndices.find((idx) => idx > activeSegmentIndex);
      if (nextPlayable !== undefined) {
        if (voiceEnabled && speechAvailable) {
          speechDoneRef.current = false;
        }
        setActiveSegmentIndex(nextPlayable);
        setActiveWordIndex(0);
      } else {
        setIsPlaying(false);
        setActiveSegmentIndex(firstPlayableIndex);
        setActiveWordIndex(-1);
        stopSpeech();
      }
    };

    const wordsInCurrent = segmentWords[activeSegmentIndex] ?? [];
    const intervalMs = WORD_PACE_MS[pace];
    const isAtEndOfSegment = activeWordIndex + 1 >= wordsInCurrent.length;
    const waitingForSpeech = voiceEnabled && speechAvailable && !speechDoneRef.current;

    if (voiceEnabled && speechAvailable && usingBoundarySync) {
      if (speechDoneRef.current) {
        advanceOrStop();
      }
      return;
    }

    const timer = window.setTimeout(() => {
      if (!isAtEndOfSegment) {
        setActiveWordIndex((w) => w + 1);
      } else if (waitingForSpeech) {
        setSpeechPollTick((t) => t + 1);
      } else {
        advanceOrStop();
      }
    }, activeWordIndex === -1 ? 180 : isAtEndOfSegment && waitingForSpeech ? 250 : intervalMs);

    return () => window.clearTimeout(timer);
  }, [
    isPlaying,
    activeSegmentIndex,
    activeWordIndex,
    speechPollTick,
    usingBoundarySync,
    segmentWords,
    playableIndices,
    firstPlayableIndex,
    topic.id,
    pace,
    voiceEnabled,
    speechAvailable,
    onRecordStudy,
    stopSpeech,
  ]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      singleSegmentModeRef.current = false;
      setIsPlaying(false);
      stopSpeech();
    } else {
      if (playableIndices.length === 0) return;
      singleSegmentModeRef.current = false;
      if (!playableIndices.includes(activeSegmentIndex)) {
        setActiveSegmentIndex(firstPlayableIndex);
      }
      if (activeWordIndex === -1 || voiceEnabled) {
        setActiveWordIndex(0);
      }
      setIsPlaying(true);
    }
  };

  const handleResetHighlight = () => {
    singleSegmentModeRef.current = false;
    setIsPlaying(false);
    stopSpeech();
    setActiveSegmentIndex(firstPlayableIndex);
    setActiveWordIndex(-1);
  };

  const handleStepSegment = (delta: number) => {
    if (playableIndices.length === 0) return;
    singleSegmentModeRef.current = false;
    stopSpeech();
    const currentPos = playableIndices.indexOf(activeSegmentIndex);
    const safePos = currentPos >= 0 ? currentPos : 0;
    const nextPos = Math.max(0, Math.min(playableIndices.length - 1, safePos + delta));
    const nextIdx = playableIndices[nextPos] ?? firstPlayableIndex;
    setActiveSegmentIndex(nextIdx);
    setActiveWordIndex(0);
  };

  const handleTapSegment = (segIndex: number) => {
    const seg = topic.segments[segIndex];
    if (!seg || seg.isRubric) return;
    stopSpeech();
    setActiveSegmentIndex(segIndex);
    setActiveWordIndex(0);
    if (voiceEnabled && speechAvailable) {
      if (isPlaying) {
        singleSegmentModeRef.current = false;
        setReplayTick((t) => t + 1);
      } else {
        singleSegmentModeRef.current = true;
        setIsPlaying(true);
      }
      return;
    }
    if (studyLoggedRef.current !== topic.id) {
      studyLoggedRef.current = topic.id;
      onRecordStudy(topic.id);
    }
  };

  const toggleWordReveal = (key: string) => {
    setRevealedWords((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-lg leading-relaxed'
      : fontScale === 'lg'
        ? 'text-2xl sm:text-[26px] leading-relaxed'
        : 'text-xl sm:text-[22px] leading-relaxed';

  const isMastered = topicProgress.masteredByChild || topicProgress.verifiedByParent;
  const completedWords =
    activeWordIndex < 0
      ? 0
      : segmentWords
          .slice(0, activeSegmentIndex)
          .reduce((sum, arr) => sum + arr.length, 0) +
        activeWordIndex +
        1;
  const progressPercent = totalWords > 0 ? Math.round((completedWords / totalWords) * 100) : 0;

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Top Contextual Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="whitespace-nowrap">Wszystkie tematy</span>
        </button>

        <div className="flex items-center gap-2 text-sm text-stone-500">
          <span className="tabular-nums font-medium text-stone-700">
            Temat {topic.number} z {CATECHISM_TOPICS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>{topic.categoryLabel}</span>
        </div>
      </div>

      {/* Main Split Stage: Study Text (left/center) + Controls & Tips (right on desktop, stacked cleanly on mobile) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Primary Reading Stage */}
        <section
          aria-label="Tekst do nauki z podświetlaniem"
          className="lg:col-span-8 rounded-3xl border border-stone-200 bg-white p-5 sm:p-8 shadow-sm"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <p className="text-xs font-medium text-stone-500">
                Tryb edukacyjny z podświetlaniem tekstu
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
                {topic.number}. {topic.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => onToggleMastered(topic.id)}
              disabled={topicProgress.verifiedByParent}
              aria-pressed={isMastered}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-default ${
                isMastered
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <CheckCircle2
                className={`h-4 w-4 ${isMastered ? 'text-emerald-600' : 'text-stone-400'}`}
                aria-hidden="true"
              />
              <span>
                {topicProgress.verifiedByParent
                  ? 'Zaliczone z rodzicem'
                  : isMastered
                    ? 'Znam na pamięć'
                    : 'Oznacz jako poznane'}
              </span>
            </button>
          </div>

          {/* Highlight Progress Strip */}
          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums text-stone-500">
              {completedWords}/{totalWords} słów
            </span>
          </div>

          {/* Interactive Highlightable Prayer / Truth Text */}
          <div className="mt-6 space-y-2.5">
            {topic.segments.map((seg, segIdx) => {
              if (seg.isRubric) {
                return (
                  <div key={seg.id} className="rounded-2xl px-4 py-2">
                    <div className={`flex items-baseline gap-3 ${textSizeClass}`}>
                      {seg.label && (
                        <span className="shrink-0 font-semibold tabular-nums text-base sm:text-lg text-stone-400">
                          {seg.label}
                        </span>
                      )}
                      <p className="font-serif italic text-stone-500 leading-[1.65]">
                        {seg.text}
                      </p>
                    </div>
                  </div>
                );
              }

              const isSegActive = segIdx === activeSegmentIndex && activeWordIndex >= 0;
              const isSegCompleted =
                activeWordIndex >= 0 && segIdx < activeSegmentIndex;
              const words = segmentWords[segIdx] ?? [];

              return (
                <div
                  key={seg.id}
                  onClick={() => handleTapSegment(segIdx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTapSegment(segIdx);
                    }
                  }}
                  aria-label={
                    maskMode !== 'full'
                      ? `Wers ${segIdx + 1}. Kliknij, aby podświetlić.`
                      : `Wers ${segIdx + 1}: ${seg.text}. Kliknij, aby podświetlić.`
                  }
                  className={`group cursor-pointer rounded-2xl px-4 py-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isSegActive
                      ? 'bg-amber-50/90 ring-1 ring-amber-300'
                      : isSegCompleted
                        ? 'bg-stone-50/70 text-stone-700'
                        : 'hover:bg-stone-50'
                  }`}
                >
                  <div className={`flex items-baseline gap-3 ${textSizeClass}`}>
                    {seg.label && (
                      <span
                        className={`shrink-0 font-semibold tabular-nums text-base sm:text-lg ${
                          isSegActive ? 'text-blue-700' : 'text-stone-400'
                        }`}
                      >
                        {seg.label}
                      </span>
                    )}

                    <p className="font-serif text-stone-900 leading-[1.65]">
                      {words.map((word, wordIdx) => {
                        const wordKey = `${seg.id}-${wordIdx}`;
                        const isWordCurrent = isSegActive && wordIdx === activeWordIndex;
                        const isWordSpoken =
                          isSegCompleted || (isSegActive && wordIdx < activeWordIndex);

                        const globalWordIdx =
                          (segmentGlobalWordOffsets[segIdx] ?? 0) + wordIdx;
                        const shouldMask = shouldMaskWord(
                          globalWordIdx,
                          maskMode,
                          maskOffset
                        );

                        const isRevealed = Boolean(revealedWords[wordKey]);
                        const displayWord =
                          shouldMask && !isRevealed ? maskWord(word, maskMode) : word;

                        if (shouldMask) {
                          const firstLetter = word.match(/^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/)?.[0];
                          const wordAriaLabel = isRevealed
                            ? `${word}. Kliknij, aby zakryć`
                            : maskMode === 'initials' && firstLetter
                              ? `Zakryte słowo na literę ${firstLetter}. Kliknij, aby odsłonić`
                              : 'Zakryte słowo. Kliknij, aby odsłonić';

                          return (
                            <span key={wordKey}>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleWordReveal(wordKey);
                                }}
                                aria-pressed={isRevealed}
                                aria-label={wordAriaLabel}
                                title={
                                  isRevealed
                                    ? 'Kliknij, aby znów zakryć'
                                    : 'Kliknij, aby podejrzeć słowo'
                                }
                                className={`inline-block rounded-lg px-1.5 py-0.5 mx-0.5 transition-colors ${
                                  isWordCurrent
                                    ? 'bg-amber-300 text-stone-950 font-semibold shadow-xs'
                                    : isRevealed
                                      ? 'bg-blue-50 text-blue-900 underline decoration-blue-300 decoration-2 underline-offset-4'
                                      : 'bg-stone-200/80 text-stone-600 hover:bg-stone-300/80 font-sans text-[0.82em]'
                                }`}
                              >
                                {displayWord}
                              </button>{' '}
                            </span>
                          );
                        }

                        return (
                          <span key={wordKey}>
                            <span
                              className={`inline-block rounded-md px-1 -mx-0.5 transition-colors duration-150 ${
                                isWordCurrent
                                  ? 'bg-amber-300 text-stone-950 font-semibold'
                                  : isWordSpoken
                                    ? 'text-blue-900 bg-blue-50/70'
                                    : 'text-stone-900'
                              }`}
                            >
                              {displayWord}
                            </span>{' '}
                          </span>
                        );
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Helper note on tap-to-reveal when masking is active */}
          {maskMode !== 'full' && (
            <p className="mt-4 flex items-center gap-2 text-xs text-stone-500">
              <Eye className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>
                Kliknij dowolne zakryte słowo, aby je na chwilę odsłonić i sprawdzić swoją pamięć.
              </span>
            </p>
          )}

          {/* Primary Read-Along Highlighting Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-stone-50 p-3 sm:p-4 border border-stone-200/70">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pauza</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Podświetlaj tekst</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleStepSegment(-1)}
                disabled={playableIndices.length === 0 || activeSegmentIndex <= firstPlayableIndex}
                aria-label="Poprzedni wers"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <SkipBack className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleStepSegment(1)}
                disabled={playableIndices.length === 0 || activeSegmentIndex >= lastPlayableIndex}
                aria-label="Następny wers"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleResetHighlight}
                aria-label="Od początku"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {speechAvailable && (
              <div className="flex flex-col items-end gap-1">
                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceEnabled;
                    onChangeVoiceEnabled(next);
                    if (!next) {
                      stopSpeech();
                    } else {
                      const list = window.speechSynthesis.getVoices();
                      if (list.length > 0) {
                        setVoices(list);
                        setVoicesLoaded(true);
                      }
                    }
                  }}
                  aria-pressed={voiceEnabled}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    voiceEnabled
                      ? 'border-blue-300 bg-blue-50 text-blue-800'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {voiceEnabled ? (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {voiceEnabled
                      ? polishVoice
                        ? 'Lektor PL włączony'
                        : 'Lektor (pl-PL) włączony'
                      : 'Włącz lektora PL'}
                  </span>
                </button>
                {voiceEnabled && voicesLoaded && !polishVoice && (
                  <p className="text-[11px] text-amber-800">
                    Brak zainstalowanego polskiego głosu w systemie — używam wymowy pl-PL.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right / Bottom Control & Concept Deck */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Study Settings Card */}
          <div className="rounded-3xl border border-stone-200 bg-white p-5 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-stone-900">
                Ustawienia czytania i pamięci
              </h2>
              <p className="mt-0.5 text-xs text-stone-500">
                Dopasuj tempo podświetlania i zakrywanie słów
              </p>
            </div>

            {/* Masking Mode */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                <span className="flex items-center gap-1.5">
                  <EyeOff className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                  Tryb pamięciówki (zakrywanie)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-stone-100 p-1">
                {(
                  [
                    { id: 'full', label: 'Pełny tekst' },
                    { id: 'every4', label: 'Co 4. słowo' },
                    { id: 'every2', label: 'Co 2. słowo' },
                    { id: 'initials', label: 'Pierwsze litery' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    title={
                      isRotatingMaskMode(item.id)
                        ? 'Kliknij ponownie, aby zakryć inne słowa'
                        : undefined
                    }
                    onClick={() => {
                      if (isRotatingMaskMode(item.id)) {
                        initializedMaskKeyRef.current = `${topic.id}:${item.id}`;
                        setMaskOffset(drawNextMaskOffset(topic.id, item.id, totalWords));
                      }
                      onChangeMaskMode(item.id);
                      setRevealedWords({});
                    }}
                    className={`min-h-[40px] rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      maskMode === item.id
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pace */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-stone-700">
                Tempo podświetlania
              </span>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-stone-100 p-1">
                {(
                  [
                    { id: 'slow', label: 'Wolno' },
                    { id: 'normal', label: 'Normalnie' },
                    { id: 'fast', label: 'Szybko' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangePace(item.id)}
                    className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      pace === item.id
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Size */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-stone-700">
                Wielkość liter
              </span>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-stone-100 p-1">
                {(
                  [
                    { id: 'sm', label: 'Mały' },
                    { id: 'md', label: 'Średni' },
                    { id: 'lg', label: 'Duży' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeFontScale(item.id)}
                    className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      fontScale === item.id
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Meaning & Dad's Tip */}
          <div className="rounded-3xl border border-stone-200 bg-white p-5 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-stone-900">O czym jest ten tekst?</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                {topic.summaryForChild}
              </p>
            </div>
            <div className="border-t border-stone-100 pt-4">
              <h3 className="text-sm font-semibold text-stone-900">Wskazówka do nauki</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{topic.practiceTip}</p>
            </div>
          </div>

          {/* Direct Launch to Games for this Topic */}
          <div className="rounded-3xl border border-stone-200 bg-stone-50 p-5 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-semibold text-stone-900">
              <Gamepad2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>Poćwicz ten temat w grze</span>
            </h2>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onStartGame(topic.id, 'luki');
                }}
                className="flex min-h-[44px] items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-left text-sm font-medium text-stone-800 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <span>Uzupełnij brakujące słowa</span>
                <ArrowRight className="h-4 w-4 text-stone-400" aria-hidden="true" />
              </button>

              {playableIndices.length >= 3 && (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    onStartGame(topic.id, 'kolejnosc');
                  }}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-left text-sm font-medium text-stone-800 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <span>Ułóż wersy w dobrej kolejności</span>
                  <ArrowRight className="h-4 w-4 text-stone-400" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onStartGame(topic.id, 'quiz');
                }}
                className="flex min-h-[44px] items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-left text-sm font-medium text-stone-800 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <span>Rozwiąż quiz (pula {topic.quizQuestions.length} pyt.)</span>
                <ArrowRight className="h-4 w-4 text-stone-400" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Prev / Next Topic Navigation */}
          <div className="flex items-center justify-between gap-3">
            {prevTopic ? (
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onSelectTopic(prevTopic.id);
                }}
                className="flex min-h-[44px] flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-left text-xs font-medium text-stone-700 hover:bg-stone-50"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{prevTopic.number}. {prevTopic.title}</span>
              </button>
            ) : (
              <div className="flex-1" />
            )}

            {nextTopic && (
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onSelectTopic(nextTopic.id);
                }}
                className="flex min-h-[44px] flex-1 items-center justify-end gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-right text-xs font-medium text-stone-700 hover:bg-stone-50"
              >
                <span className="truncate">{nextTopic.number}. {nextTopic.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
