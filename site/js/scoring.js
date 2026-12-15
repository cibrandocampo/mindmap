// Answers → per-style scores → percentages → chart position → result. Pure functions, no DOM.
//
// Percentages are the source of truth for the result: a fresh result and a shared link (which
// carries only percentages) go through the same resultFromPercentages, so they always read alike.
import { QUESTIONS, STYLES } from './questions.js';

/** Within this distance of the centre (axes in −1…1) the profile is balanced. */
export const BALANCED_RADIUS = 0.15;

/**
 * Mean of each style's answers, normalised to 0…1. `answers` maps every question id to 1…5;
 * reversed items count 6 − answer. Throws on a missing or invalid answer (a bug, not user input).
 */
export function styleScores(answers) {
  const sums = { D: 0, I: 0, S: 0, C: 0 };
  const counts = { D: 0, I: 0, S: 0, C: 0 };
  for (const { id, style, reversed } of QUESTIONS) {
    const answer = answers[id];
    if (!Number.isInteger(answer) || answer < 1 || answer > 5) {
      throw new RangeError(`Invalid answer for ${id}: ${answer}`);
    }
    sums[style] += reversed ? 6 - answer : answer;
    counts[style] += 1;
  }
  return Object.fromEntries(STYLES.map((s) => [s, (sums[s] / counts[s] - 1) / 4]));
}

/** Scores 0…1 → integer percentages 0–100. */
export function toPercentages(scores) {
  return Object.fromEntries(STYLES.map((s) => [s, Math.round(scores[s] * 100)]));
}

const QUADRANTS = { '-1,1': 'D', '1,1': 'I', '1,-1': 'S', '-1,-1': 'C' };

/**
 * Result for integer percentages. The kind is decided on integers — xn = I + S − D − C and
 * yn = D + I − S − C — because the same test on floats is not exact (60-50-30-20 would give
 * x = 2.8e-17 instead of 0). Returns the chart position too.
 */
export function resultFromPercentages(p) {
  const xn = p.I + p.S - p.D - p.C;
  const yn = p.D + p.I - p.S - p.C;
  const position = { x: xn / 200, y: yn / 200 };
  const radius = 200 * BALANCED_RADIUS;

  if (xn * xn + yn * yn < radius * radius) return { kind: 'balanced', position };
  if (xn !== 0 && yn !== 0) {
    return { kind: 'style', style: QUADRANTS[`${Math.sign(xn)},${Math.sign(yn)}`], position };
  }
  // Exactly on an axis, outside the balanced zone: between the two neighbouring styles.
  const neighbours =
    xn === 0 ? (yn > 0 ? ['D', 'I'] : ['S', 'C']) : xn > 0 ? ['I', 'S'] : ['D', 'C'];
  return { kind: 'between', styles: neighbours, position };
}
