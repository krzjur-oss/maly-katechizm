import { describe, expect, it } from 'vitest';
import { getWordIndexFromCharIndex } from './speechSync';

describe('getWordIndexFromCharIndex', () => {
  const sampleText = 'Nie będziesz miał bogów cudzych przede Mną.';

  it('przelicza charIndex na numer słowa bez prefiksu', () => {
    expect(getWordIndexFromCharIndex(sampleText, 0)).toBe(0); // "Nie"
    expect(getWordIndexFromCharIndex(sampleText, 4)).toBe(1); // "będziesz"
    expect(getWordIndexFromCharIndex(sampleText, 7)).toBe(1); // w środku "będziesz"
    expect(getWordIndexFromCharIndex(sampleText, 13)).toBe(2); // "miał"
    expect(getWordIndexFromCharIndex(sampleText, 18)).toBe(3); // "bogów"
    expect(getWordIndexFromCharIndex(sampleText, 39)).toBe(6); // "Mną."
  });

  it('odejmuje długość prefiksu i ignoruje granice wewnątrz prefiksu', () => {
    const prefix = '1. ';
    expect(getWordIndexFromCharIndex(sampleText, 0, prefix.length)).toBeNull(); // "1"
    expect(getWordIndexFromCharIndex(sampleText, 2, prefix.length)).toBeNull(); // " "
    expect(getWordIndexFromCharIndex(sampleText, 3, prefix.length)).toBe(0); // "Nie"
    expect(getWordIndexFromCharIndex(sampleText, 7, prefix.length)).toBe(1); // "będziesz"
    expect(getWordIndexFromCharIndex(sampleText, 16, prefix.length)).toBe(2); // "miał"
    expect(getWordIndexFromCharIndex(sampleText, 42, prefix.length)).toBe(6); // "Mną."
  });

  it('obsługuje przypadki brzegowe (spacje, koniec tekstu, pusty tekst, NaN)', () => {
    expect(getWordIndexFromCharIndex(sampleText, 3)).toBe(0); // spacja po "Nie"
    expect(getWordIndexFromCharIndex(sampleText, 999)).toBe(6); // poza końcem tekstu
    expect(getWordIndexFromCharIndex('  Ojcze   nasz', 2)).toBe(0);
    expect(getWordIndexFromCharIndex('  Ojcze   nasz', 10)).toBe(1);
    expect(getWordIndexFromCharIndex('   ', 0)).toBeNull();
    expect(getWordIndexFromCharIndex(sampleText, Number.NaN)).toBeNull();
  });
});
