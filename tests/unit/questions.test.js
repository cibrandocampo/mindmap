import { describe, expect, it } from 'vitest';
import { QUESTIONS, STYLES } from '../../site/js/questions.js';

describe('the question bank', () => {
  it('has 32 items with ids q01 to q32 in order', () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual(
      Array.from({ length: 32 }, (_, i) => `q${String(i + 1).padStart(2, '0')}`),
    );
  });

  it('has 8 items per style', () => {
    for (const style of STYLES) {
      expect(QUESTIONS.filter((q) => q.style === style)).toHaveLength(8);
    }
  });

  it('has exactly 2 reversed items per style', () => {
    for (const style of STYLES) {
      expect(QUESTIONS.filter((q) => q.style === style && q.reversed)).toHaveLength(2);
    }
  });

  it('never puts two items of the same style in a row', () => {
    const repeats = QUESTIONS.slice(1).filter((q, i) => q.style === QUESTIONS[i].style);
    expect(repeats).toEqual([]);
  });

  it('never puts two reversed items in a row', () => {
    const repeats = QUESTIONS.slice(1).filter((q, i) => q.reversed && QUESTIONS[i].reversed);
    expect(repeats).toEqual([]);
  });

  it('is frozen, items included', () => {
    expect(Object.isFrozen(QUESTIONS)).toBe(true);
    expect(QUESTIONS.every(Object.isFrozen)).toBe(true);
    expect(Object.isFrozen(STYLES)).toBe(true);
  });
});
