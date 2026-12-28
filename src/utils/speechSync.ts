/**
 * Converts a Web Speech API `onboundary` charIndex (relative to `${prefix}${text}`)
 * into the 0-based word index inside `text` (tokenized by whitespace, matching StudyReader).
 *
 * Returns `null` when the boundary falls inside the spoken prefix, when `text` has no words,
 * or when `charIndex` is not a finite number.
 */
export function getWordIndexFromCharIndex(
  text: string,
  charIndex: number,
  prefixLength = 0
): number | null {
  if (!Number.isFinite(charIndex)) {
    return null;
  }

  const adjustedIndex = charIndex - Math.max(0, prefixLength);
  if (adjustedIndex < 0) {
    return null;
  }

  const spans: Array<{ start: number; end: number }> = [];
  const wordRegex = /\S+/g;
  let match: RegExpExecArray | null;
  while ((match = wordRegex.exec(text)) !== null) {
    spans.push({ start: match.index, end: match.index + match[0].length });
  }

  if (spans.length === 0) {
    return null;
  }

  if (adjustedIndex < spans[0].start) {
    return 0;
  }

  for (let i = 0; i < spans.length; i++) {
    const current = spans[i];
    const next = spans[i + 1];

    if (adjustedIndex >= current.start && adjustedIndex < current.end) {
      return i;
    }

    if (next && adjustedIndex >= current.end && adjustedIndex < next.start) {
      return i;
    }
  }

  return spans.length - 1;
}
