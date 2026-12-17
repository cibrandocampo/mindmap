// Answers → per-style scores → percentages → chart position → result. Pure functions, no DOM.
//
// Percentages are the source of truth for the result: a fresh result and its link (which
// carries only percentages) go through the same resultFromPercentages, so they always read alike.
import { QUESTIONS, STYLES } from './questions.js';

/** Within this distance of the centre (axes in −1…1) the profile is balanced. */
export const BALANCED_RADIUS = 0.3;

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

// Chart layout: C top-left, D top-right, S bottom-left, I bottom-right.
const QUADRANTS = { '1,1': 'D', '1,-1': 'I', '-1,-1': 'S', '-1,1': 'C' };

/**
 * Result for integer percentages: xn = D + I − S − C (positive towards extraversion) and
 * yn = D + C − I − S (positive towards task), in points. Returns the chart position too, where 100
 * points reach the edge. A sum of exactly 0 (only possible in a link from the first version of the
 * test) counts as positive.
 */
export function resultFromPercentages(p) {
  const xn = p.D + p.I - p.S - p.C;
  const yn = p.D + p.C - p.I - p.S;
  const position = { x: xn / 100, y: yn / 100 };
  const radius = 100 * BALANCED_RADIUS;

  if (xn * xn + yn * yn < radius * radius) return { kind: 'balanced', position };
  return { kind: 'style', style: QUADRANTS[`${xn < 0 ? -1 : 1},${yn < 0 ? -1 : 1}`], position };
}

/**
 * The colour you speak from in "How to communicate with…", and the one it starts on: your style;
 * balanced, the highest of the four (STYLES order on a tie).
 */
export function defaultColour(result, percentages) {
  if (result.kind === 'style') return result.style;
  return STYLES.reduce((best, style) => (percentages[style] > percentages[best] ? style : best));
}
