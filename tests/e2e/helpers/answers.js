import { expect } from '@playwright/test';
import { QUESTIONS } from '../../../site/js/questions.js';

/** Answer for each statement: 5 for one style's statements, 1 for the rest. */
export function favour(style) {
  return (question) => (question.style === style ? 5 : 1);
}

/**
 * Answers statements `from`…`to - 1` (indexes, 0-based) with `pattern(question)`, by key or click,
 * waiting for each next statement. The page must be showing statement `from`.
 */
export async function answerRange(
  page,
  dict,
  pattern,
  { from = 0, to = QUESTIONS.length, by = 'key' } = {},
) {
  for (let i = from; i < to; i += 1) {
    const value = pattern(QUESTIONS[i]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      dict.questions[QUESTIONS[i].id],
    );
    if (by === 'key') await page.keyboard.press(String(value));
    else await page.getByRole('button', { name: `${value} ${dict.scale[value - 1]}` }).click();
  }
}

/** Starts the test from the welcome screen and answers all 32 statements. */
export async function answerAll(page, dict, pattern, options = {}) {
  await page.getByRole('button', { name: dict.ui.welcome.start }).click();
  await answerRange(page, dict, pattern, options);
}

/** A style as the result screen names it, e.g. "Red · Dominance". */
export function styleLabel(dict, style) {
  const { colour, name } = dict.styles[style];
  return dict.ui.styleLabel.replace('{colour}', colour).replace('{name}', name);
}
