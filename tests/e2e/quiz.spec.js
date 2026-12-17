import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { QUESTIONS } from '../../site/js/questions.js';
import { answerAll, answerButton, answerRange, favour, styleLabel } from './helpers/answers.js';

const [q01, q02, q03] = QUESTIONS;

test.use({ locale: 'en-GB', reducedMotion: 'reduce' });

test('a full run by keyboard ends on the result with the percentages in the address', async ({
  page,
}) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(page).toHaveURL(/#r=100-0-0-0$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(styleLabel(en, 'D'));
});

test('a full run by clicking gives the same result', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'), { by: 'click' });
  await expect(page).toHaveURL(/#r=100-0-0-0$/);
});

test('Back keeps every answer, and a changed answer changes the result', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await expect(page.getByRole('button', { name: en.ui.question.back, exact: true })).toBeDisabled();
  await answerRange(page, en, favour('D'), { to: 3 });
  const back = page.getByRole('button', { name: en.ui.question.back, exact: true });
  await back.click();
  await back.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.questions.q02.situation);
  await expect(answerButton(page, en, q02, 'D')).toHaveAttribute('aria-pressed', 'true');
  await answerButton(page, en, q02, 'I').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.questions.q03.situation);
  await expect(answerButton(page, en, q03, 'D')).toHaveAttribute('aria-pressed', 'true');
  await answerRange(page, en, favour('D'), { from: 2 });
  await expect(page).toHaveURL(/#r=96-4-0-0$/);
});

test('switching language mid-test keeps the situation and the answers', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await answerRange(page, en, favour('D'), { to: 9 });
  await page.getByRole('button', { name: 'Galego' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(gl.questions.q10.situation);
  await expect(page.getByRole('progressbar', { name: 'Situación 10 de 25' })).toBeVisible();
  await answerRange(page, gl, favour('D'), { from: 9 });
  await expect(page).toHaveURL(/#r=100-0-0-0$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(styleLabel(gl, 'D'));
});

test.describe('advance timing', () => {
  for (const [reducedMotion, waitsFor] of [
    ['no-preference', 300],
    ['reduce', 0],
  ]) {
    test(`with ${reducedMotion} motion the next situation comes after ${waitsFor} ms`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion });
      await page.clock.install();
      await page.goto('./');
      await page.getByRole('button', { name: en.ui.welcome.start }).click();
      await answerButton(page, en, q01, 'S').click();
      const heading = page.getByRole('heading', { level: 1 });
      if (waitsFor > 0) {
        await expect(heading).toHaveText(en.questions.q01.situation);
        await page.keyboard.press('2'); // ignored while waiting
        await page.clock.runFor(waitsFor);
      }
      await expect(heading).toHaveText(en.questions.q02.situation);
      await expect(heading).toBeFocused();
      await page.getByRole('button', { name: en.ui.question.back, exact: true }).click();
      await expect(answerButton(page, en, q01, 'S')).toHaveAttribute('aria-pressed', 'true');
    });
  }
});

test('leaving is confirmed only while the test is half answered', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await answerRange(page, en, favour('D'), { to: 1 });
  const dialog = page.waitForEvent('dialog');
  await page.close({ runBeforeUnload: true });
  expect((await dialog).type()).toBe('beforeunload');
  await (await dialog).dismiss();
});

test('no leave confirmation once the result is shown', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(page).toHaveURL(/#r=/);
  let asked = false;
  page.on('dialog', (d) => {
    asked = true;
    return d.dismiss();
  });
  await page.close({ runBeforeUnload: true });
  expect(asked).toBe(false);
});
