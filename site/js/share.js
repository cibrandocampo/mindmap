// The shareable result link: the four percentages in the URL fragment, `#r=D-I-S-C`. A fragment is
// never sent to the server, so sharing does not break "nothing sent".
import { STYLES } from './questions.js';

const PERCENT = '(0|[1-9][0-9]?|100)'; // 0–100, no sign, decimals or leading zeros
const FRAGMENT = new RegExp(`^#?r=${PERCENT}-${PERCENT}-${PERCENT}-${PERCENT}$`);

/** `{ D, I, S, C }` integer percentages → `'r=72-45-30-61'`. */
export function encodeFragment(p) {
  return `r=${STYLES.map((s) => p[s]).join('-')}`;
}

/**
 * `'#r=72-45-30-61'` (or without `#`) → `{ D, I, S, C }`, or `null` for anything else: one canonical
 * spelling per result, nothing extra accepted.
 */
export function parseFragment(hash) {
  const match = FRAGMENT.exec(hash);
  if (!match) return null;
  return Object.fromEntries(STYLES.map((s, i) => [s, +match[i + 1]]));
}
