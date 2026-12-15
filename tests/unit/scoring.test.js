import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../../site/js/questions.js';
import {
  BALANCED_RADIUS,
  resultFromPercentages,
  styleScores,
  toPercentages,
} from '../../site/js/scoring.js';

/** Every question answered with the same value. */
const all = (value) => Object.fromEntries(QUESTIONS.map((q) => [q.id, value]));

/** Answers that push `style` to 1 and every other style to 0. */
function pure(style) {
  return Object.fromEntries(
    QUESTIONS.map((q) => {
      const agree = q.style === style;
      return [q.id, agree !== q.reversed ? 5 : 1];
    }),
  );
}

const resultOf = (answers) => resultFromPercentages(toPercentages(styleScores(answers)));

describe('styleScores', () => {
  it('gives every style 0.5 when every answer is 3', () => {
    expect(styleScores(all(3))).toEqual({ D: 0.5, I: 0.5, S: 0.5, C: 0.5 });
  });

  it('counts a reversed item as 6 − answer', () => {
    // All 5s: per style, 6 direct items at 5 and 2 reversed at 1 → mean 4 → 0.75.
    expect(styleScores(all(5))).toEqual({ D: 0.75, I: 0.75, S: 0.75, C: 0.75 });
  });

  it('reaches 1 for a style answered fully in its favour and 0 for the rest', () => {
    expect(styleScores(pure('S'))).toEqual({ D: 0, I: 0, S: 1, C: 0 });
  });

  it('throws on a missing answer', () => {
    const answers = all(3);
    delete answers.q17;
    expect(() => styleScores(answers)).toThrow(RangeError);
  });

  it('throws on an answer outside 1–5 or not an integer', () => {
    for (const bad of [0, 6, 2.5, '3']) {
      expect(() => styleScores({ ...all(3), q01: bad })).toThrow(RangeError);
    }
  });
});

describe('toPercentages', () => {
  it('rounds to the nearest integer, halves up', () => {
    expect(toPercentages({ D: 0.125, I: 0.374, S: 0, C: 1 })).toEqual({
      D: 13,
      I: 37,
      S: 0,
      C: 100,
    });
  });
});

describe('resultFromPercentages', () => {
  it('is balanced when every answer is 3', () => {
    expect(resultOf(all(3))).toEqual({ kind: 'balanced', position: { x: 0, y: 0 } });
  });

  it('is balanced when someone agrees with everything', () => {
    expect(resultOf(all(5)).kind).toBe('balanced');
  });

  it.each([
    ['D', { x: -0.5, y: 0.5 }],
    ['I', { x: 0.5, y: 0.5 }],
    ['S', { x: 0.5, y: -0.5 }],
    ['C', { x: -0.5, y: -0.5 }],
  ])('places a pure %s profile in its quadrant', (style, position) => {
    expect(resultOf(pure(style))).toEqual({ kind: 'style', style, position });
  });

  it('is "between" two styles exactly on an axis, even where floats would miss zero', () => {
    // As floats, (0.5 + 0.3 − 0.6 − 0.2) / 2 is 2.8e-17, not 0.
    expect(resultFromPercentages({ D: 60, I: 50, S: 30, C: 20 })).toEqual({
      kind: 'between',
      styles: ['D', 'I'],
      position: { x: 0, y: 0.3 },
    });
  });

  it.each([
    [{ D: 20, I: 30, S: 50, C: 60 }, ['S', 'C']],
    [{ D: 30, I: 60, S: 60, C: 30 }, ['I', 'S']],
    [{ D: 60, I: 30, S: 30, C: 60 }, ['D', 'C']],
  ])('names the neighbouring pair on each half-axis (%o)', (p, styles) => {
    expect(resultFromPercentages(p)).toMatchObject({ kind: 'between', styles });
  });

  it('uses a balanced radius of 0.15', () => {
    expect(BALANCED_RADIUS).toBe(0.15);
  });

  it('treats the balanced radius as exclusive', () => {
    // xn = 0, yn = 30: distance exactly BALANCED_RADIUS → not balanced.
    const p = { D: 60, I: 50, S: 45, C: 35 };
    expect(resultFromPercentages(p)).toMatchObject({
      kind: 'between',
      position: { x: 0, y: 0.15 },
    });
  });

  it('is balanced just inside the radius', () => {
    // xn = 8, yn = 28: 64 + 784 < 900.
    expect(resultFromPercentages({ D: 50, I: 54, S: 40, C: 36 }).kind).toBe('balanced');
  });
});
