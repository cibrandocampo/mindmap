import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../../site/js/questions.js';
import {
  defaultColour,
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
    ['D', { x: 1, y: 1 }],
    ['I', { x: 1, y: -1 }],
    ['S', { x: -1, y: -1 }],
    ['C', { x: -1, y: 1 }],
  ])('places a pure %s profile in its corner', (style, position) => {
    expect(resultOf(pure(style))).toEqual({ kind: 'style', style, position });
  });

  it.each([
    [{ D: 60, I: 50, S: 30, C: 20 }, 'D'], // y = 0, towards extraversion
    [{ D: 20, I: 30, S: 50, C: 60 }, 'C'], // y = 0, towards introversion
    [{ D: 60, I: 30, S: 30, C: 60 }, 'D'], // x = 0, towards task
    [{ D: 30, I: 60, S: 60, C: 30 }, 'I'], // x = 0, towards people
  ])('counts a sum of 0, from an old link, as positive (%o → %s)', (p, style) => {
    expect(resultFromPercentages(p)).toMatchObject({ kind: 'style', style });
  });

  it('uses a balanced radius of 30 points, 0.3 of the chart', () => {
    expect(BALANCED_RADIUS).toBe(0.3);
  });

  it('treats the balanced radius as exclusive', () => {
    // xn = 30, yn = 0: distance exactly BALANCED_RADIUS → not balanced.
    expect(resultFromPercentages({ D: 60, I: 50, S: 45, C: 35 })).toEqual({
      kind: 'style',
      style: 'D',
      position: { x: 0.3, y: 0 },
    });
  });

  it('is balanced just inside the radius', () => {
    // xn = 28, yn = −8: 784 + 64 < 900.
    expect(resultFromPercentages({ D: 50, I: 54, S: 40, C: 36 }).kind).toBe('balanced');
  });

  // The first version's rule, kept here verbatim, proves that turning the chart a quarter and doubling
  // its scale (both 2026-12) changed no shared result: same kind and style, and the position is the
  // old one turned (x_new = y_old, y_new = −x_old) at twice the scale. Only a result exactly on an
  // axis, which read as between two styles, now shows one of the two.
  function firstVersionResult(p) {
    const xn = p.I + p.S - p.D - p.C;
    const yn = p.D + p.I - p.S - p.C;
    const quadrants = { '-1,1': 'D', '1,1': 'I', '1,-1': 'S', '-1,-1': 'C' };
    if (xn * xn + yn * yn < 900) return { kind: 'balanced', xn, yn };
    if (xn !== 0 && yn !== 0)
      return { kind: 'style', style: quadrants[`${Math.sign(xn)},${Math.sign(yn)}`], xn, yn };
    const styles = xn === 0 ? (yn > 0 ? ['D', 'I'] : ['S', 'C']) : xn > 0 ? ['I', 'S'] : ['D', 'C'];
    return { kind: 'between', styles, xn, yn };
  }

  it('gives every old link the result it had in the first version', () => {
    const steps = Array.from({ length: 11 }, (_, i) => i * 10);
    let checked = 0;
    for (const D of steps)
      for (const I of steps)
        for (const S of steps)
          for (const C of steps) {
            const p = { D, I, S, C };
            const now = resultFromPercentages(p);
            const before = firstVersionResult(p);
            if (before.kind === 'between') expect(before.styles).toContain(now.style);
            else expect([now.kind, now.style]).toEqual([before.kind, before.style]);
            expect(now.position.x).toBe(before.yn / 100);
            expect(now.position.y).toBe(-before.xn / 100 || 0);
            checked += 1;
          }
    expect(checked).toBe(11 ** 4);
  });
});

describe('defaultColour', () => {
  const pick = (p) => defaultColour(resultFromPercentages(p), p);

  it('is the style of a result in a quadrant, even when another % is higher', () => {
    expect(pick({ D: 60, I: 65, S: 0, C: 10 })).toBe('D');
  });

  it('balanced: the highest of the four, in D I S C order on a tie', () => {
    expect(pick({ D: 50, I: 50, S: 55, C: 50 })).toBe('S');
    expect(pick({ D: 50, I: 50, S: 50, C: 50 })).toBe('D');
    expect(pick({ D: 40, I: 50, S: 40, C: 50 })).toBe('I');
  });
});
