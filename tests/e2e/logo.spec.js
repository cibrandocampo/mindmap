import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { answerRange, favour, styleLabel } from './helpers/answers.js';

test.use({ locale: 'en-GB', reducedMotion: 'reduce' });

const logo = (page) => page.getByRole('link', { name: 'Mindmap' });
const heading = (page) => page.getByRole('heading', { level: 1 });

async function halfATest(page) {
  await page.goto('./');
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await answerRange(page, en, favour('D'), { to: 2 });
  await expect(heading(page)).toHaveText(en.questions.q03.situation);
}

test('the logo leads from a result to the welcome screen', async ({ page }) => {
  await page.goto('./#r=40-28-12-20');
  await logo(page).click();
  await expect(heading(page)).toHaveText(en.ui.welcome.title);
  await expect(heading(page)).toBeFocused();
  await expect(page).toHaveURL(/\/mindmap\/$/);
});

test('Back after the logo returns to the result', async ({ page }) => {
  await page.goto('./#r=40-28-12-20');
  await logo(page).click();
  await page.goBack();
  await expect(heading(page)).toHaveText(styleLabel(en, 'D'));
});

test('the logo keeps the chosen language', async ({ page }) => {
  await page.goto('./#r=40-28-12-20');
  await page.getByRole('button', { name: 'Galego' }).click();
  await logo(page).click();
  await expect(heading(page)).toHaveText(gl.ui.welcome.title);
});

test('mid-test, declining to leave keeps the test', async ({ page }) => {
  await halfATest(page);
  let message;
  page.once('dialog', (dialog) => {
    message = dialog.message();
    return dialog.dismiss();
  });
  await logo(page).click();
  expect(message).toBe(en.ui.leaveTest);
  await expect(heading(page)).toHaveText(en.questions.q03.situation);
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '3');
});

test('mid-test, accepting to leave forgets the answers', async ({ page }) => {
  await halfATest(page);
  page.once('dialog', (dialog) => dialog.accept());
  await logo(page).click();
  await expect(heading(page)).toHaveText(en.ui.welcome.title);
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await expect(heading(page)).toHaveText(en.questions.q01.situation);
  await expect(page.locator('.answers [aria-pressed="true"]')).toHaveCount(0);
});

/** From a result, the logo, then two answers of a new test: Back leads to that result. */
async function halfATestAfterAResult(page) {
  await page.goto('./#r=12-20-28-40');
  await logo(page).click();
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await answerRange(page, en, favour('D'), { to: 2 });
  await expect(heading(page)).toHaveText(en.questions.q03.situation);
}

test('mid-test, declining to go Back to an earlier result keeps the test', async ({ page }) => {
  await halfATestAfterAResult(page);
  const asked = page.waitForEvent('dialog').then((dialog) => dialog.dismiss());
  await page.goBack();
  await asked;
  await expect(heading(page)).toHaveText(en.questions.q03.situation);
  await expect(page).toHaveURL(/\/mindmap\/$/);
  await answerRange(page, en, favour('D'), { from: 2 });
  await expect(page).toHaveURL(/#r=100-0-0-0$/);
});

test('mid-test, accepting to go Back shows the earlier result', async ({ page }) => {
  await halfATestAfterAResult(page);
  const asked = page.waitForEvent('dialog').then((dialog) => dialog.accept());
  await page.goBack();
  await asked;
  await expect(heading(page)).toHaveText(styleLabel(en, 'C'));
});

test('Ctrl + click on the logo is left to the browser', async ({ page, context }) => {
  await page.goto('./#r=40-28-12-20');
  const opened = context.waitForEvent('page');
  await logo(page).click({ modifiers: ['Control'] });
  await opened;
  await expect(heading(page)).toHaveText(styleLabel(en, 'D'));
});
