import { describe, expect, it } from 'vitest';
import { QUESTIONS, STYLES } from '../../site/js/questions.js';

describe('the question bank', () => {
  it('has 25 situations with ids q01 to q25 in order', () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual(
      Array.from({ length: 25 }, (_, i) => `q${String(i + 1).padStart(2, '0')}`),
    );
  });

  it('shows one answer per style in every situation', () => {
    for (const { order } of QUESTIONS) expect([...order].sort()).toEqual([...STYLES].sort());
  });

  it('shows each style 6 or 7 times in each position, so the position gives nothing away', () => {
    for (const style of STYLES) {
      for (const position of [0, 1, 2, 3]) {
        const times = QUESTIONS.filter((q) => q.order[position] === style).length;
        expect([6, 7]).toContain(times);
      }
    }
  });

  it('is frozen, situations and orders included', () => {
    expect(Object.isFrozen(QUESTIONS)).toBe(true);
    expect(QUESTIONS.every((q) => Object.isFrozen(q) && Object.isFrozen(q.order))).toBe(true);
    expect(Object.isFrozen(STYLES)).toBe(true);
  });
});
