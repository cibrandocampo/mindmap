// The item bank: which style each statement feeds and whether agreeing lowers it (reversed).
// Texts live in site/i18n/*.js under the same ids. Order is the display order: blocks of four with
// a different permutation of the styles each, never two consecutive items of the same style, and
// the reversed items spread out (never two in a row).

/** Canonical style order; also the order of the four numbers in a shared link. */
export const STYLES = Object.freeze(['D', 'I', 'S', 'C']);

const ORDER = 'DISC' + 'SDCI' + 'CSID' + 'ICDS' + 'DSCI' + 'CIDS' + 'DCSI' + 'SICD';
const REVERSED = new Set([6, 9, 13, 18, 21, 23, 27, 30]);

export const QUESTIONS = Object.freeze(
  [...ORDER].map((style, i) =>
    Object.freeze({
      id: `q${String(i + 1).padStart(2, '0')}`,
      style,
      reversed: REVERSED.has(i + 1),
    }),
  ),
);
