import { expect } from '@playwright/test';
import { QUESTIONS, STYLES } from '../../../site/js/questions.js';

/** The same style's answer every time: 100 % for it. */
export function favour(style) {
  return () => style;
}

/** D, I, S, C in turn: 7-6-6-6, a balanced result (28-24-24-24). */
export function spread(question) {
  return STYLES[QUESTIONS.indexOf(question) % STYLES.length];
}

/** The button of a question's answer for one style, by what it shows. */
export function answerButton(page, dict, question, style) {
  const name = `${question.order.indexOf(style) + 1} ${dict.questions[question.id][style]}`;
  return page.getByRole('button', { name, exact: true });
}

/**
 * Answers situations `from`…`to - 1` (indexes, 0-based) with the style `pattern(question)` gives, by key
 * or click, waiting for each next situation. The page must be showing situation `from`.
 */
export async function answerRange(
  page,
  dict,
  pattern,
  { from = 0, to = QUESTIONS.length, by = 'key' } = {},
) {
  for (const question of QUESTIONS.slice(from, to)) {
    const style = pattern(question);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      dict.questions[question.id].situation,
    );
    if (by === 'key') await page.keyboard.press(String(question.order.indexOf(style) + 1));
    else await answerButton(page, dict, question, style).click();
  }
}

/** Starts the test from the welcome screen and answers all 25 situations. */
export async function answerAll(page, dict, pattern, options = {}) {
  await page.getByRole('button', { name: dict.ui.welcome.start }).click();
  await answerRange(page, dict, pattern, options);
}

/** A style as the result screen names it, e.g. "Red · Dominance". */
export function styleLabel(dict, style) {
  const { colour, name } = dict.styles[style];
  return dict.ui.styleLabel.replace('{colour}', colour).replace('{name}', name);
}
