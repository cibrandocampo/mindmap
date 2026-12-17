import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../../site/js/questions.js';
import {
  defaultColour,
  BALANCED_RADIUS,
  percentagesOf,
  resultFromPercentages,
} from '../../site/js/scoring.js';

/** Answers with the given number of answers for each style, 25 in all. */
function answersWith({ D = 0, I = 0, S = 0, C = 0 }) {
  const chosen = ['D', 'I', 'S', 'C'].flatMap((style, i) => Array([D, I, S, C][i]).fill(style));
  expect(chosen).toHaveLength(QUESTIONS.length);
  return Object.fromEntries(QUESTIONS.map((q, i) => [q.id, chosen[i]]));
}

const resultOf = (counts) => resultFromPercentages(percentagesOf(answersWith(counts)));

describe('percentagesOf', () => {
  it('gives each style its share of the answers', () => {
    expect(percentagesOf(answersWith({ D: 10, I: 7, S: 3, C: 5 }))).toEqual({
      D: 40,
      I: 28,
      S: 12,
      C: 20,
    });
  });

  it('gives 100 to a style chosen every time and 0 to the rest', () => {
    expect(percentagesOf(answersWith({ S: 25 }))).toEqual({ D: 0, I: 0, S: 100, C: 0 });
  });

  it('always adds up to 100 and never lands on an axis, for every possible split', () => {
    let checked = 0;
    for (let D = 0; D <= 25; D += 1)
      for (let I = 0; I <= 25 - D; I += 1)
        for (let S = 0; S <= 25 - D - I; S += 1) {
          const p = percentagesOf(answersWith({ D, I, S, C: 25 - D - I - S }));
          expect(p.D + p.I + p.S + p.C).toBe(100);
          const { x, y } = resultFromPercentages(p).position;
          expect([x, y]).not.toContain(0);
          checked += 1;
        }
    expect(checked).toBe(3276); // 28 choose 3
  });

  it('throws on a missing answer', () => {
    const answers = answersWith({ D: 25 });
    delete answers.q17;
    expect(() => percentagesOf(answers)).toThrow(RangeError);
  });

  it('throws on an answer that is not a style', () => {
    for (const bad of ['A', 'd', 1, null]) {
      expect(() => percentagesOf({ ...answersWith({ D: 25 }), q01: bad })).toThrow(RangeError);
    }
  });
});

describe('resultFromPercentages', () => {
  it('is balanced when the answers are spread evenly', () => {
    expect(resultOf({ D: 7, I: 6, S: 6, C: 6 })).toEqual({
      kind: 'balanced',
      position: { x: 0.04, y: 0.04 },
    });
  });

  it('is the style of the quadrant the four shares point to', () => {
    expect(resultOf({ D: 10, I: 7, S: 3, C: 5 })).toEqual({
      kind: 'style',
      style: 'D',
      position: { x: 0.36, y: 0.2 },
    });
  });

  it.each([
    ['D', { x: 1, y: 1 }],
    ['I', { x: 1, y: -1 }],
    ['S', { x: -1, y: -1 }],
    ['C', { x: -1, y: 1 }],
  ])('places a pure %s profile in its corner', (style, position) => {
    expect(resultOf({ [style]: 25 })).toEqual({ kind: 'style', style, position });
  });

  it.each([
    [{ D: 60, I: 50, S: 30, C: 20 }, 'D'], // y = 0, towards extraversion
    [{ D: 20, I: 30, S: 50, C: 60 }, 'C'], // y = 0, towards introversion
    [{ D: 60, I: 30, S: 30, C: 60 }, 'D'], // x = 0, towards task
    [{ D: 30, I: 60, S: 60, C: 30 }, 'I'], // x = 0, towards people
  ])('counts a sum of 0, from an old link, as positive (%o → %s)', (p, style) => {
    expect(resultFromPercentages(p)).toMatchObject({ kind: 'style', style });
  });

  it('uses a balanced radius of 15 points, 0.15 of the chart', () => {
    expect(BALANCED_RADIUS).toBe(0.15);
  });

  it('is a style just outside the radius', () => {
    // xn = 14, yn = 6: 196 + 36 > 225. (Whole percentages never land exactly on the circle.)
    expect(resultFromPercentages({ D: 60, I: 50, S: 50, C: 46 })).toEqual({
      kind: 'style',
      style: 'D',
      position: { x: 0.14, y: 0.06 },
    });
  });

  it('is balanced just inside the radius', () => {
    // xn = 14, yn = 4: 196 + 16 < 225.
    expect(resultFromPercentages({ D: 59, I: 50, S: 50, C: 45 }).kind).toBe('balanced');
  });

  // The first version's rule, kept here verbatim, proves what later changes did to shared results. The
  // position is the old one turned a quarter (x_new = y_old, y_new = −x_old) at twice the scale. Kind
  // and style are the same, except exactly on an axis, which read as between two styles and now shows
  // one of the two, and from 15 to 30 points from the centre, once balanced and now a style.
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

  it('gives an old link its first result, except on an axis or 15 to 30 points from the centre', () => {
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
            else if (before.kind === 'balanced')
              expect(now.kind).toBe(before.xn ** 2 + before.yn ** 2 < 225 ? 'balanced' : 'style');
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
