import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { expectAccessible } from './helpers/a11y.js';
import { answerAll, answerRange, favour } from './helpers/answers.js';
import {
  collectCspViolations,
  collectErrors,
  expectNoForeignRequests,
  expectNoStorage,
  trackRequests,
} from './helpers/guards.js';

// Favouring D: D statements 5 (its 2 reversed count 1), the rest 1 (their 2 reversed count 5):
// D = (6·5 + 2·1)/8 = 4 → 75 %; I, S, C = (6·1 + 2·5)/8 = 2 → 25 %, so #r=75-25-25-25.

test.use({ locale: 'en-GB', reducedMotion: 'reduce' });

test('a full run by keyboard ends on the result with the percentages in the address', async ({
  page,
}) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(page).toHaveURL(/#r=75-25-25-25$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.styles.D.name);
  await expect(page.getByRole('listitem')).toHaveText([
    'Dominance: 75%',
    'Influence: 25%',
    'Steadiness: 25%',
    'Conscientiousness: 25%',
  ]);
});

test('a full run by clicking gives the same result', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'), { by: 'click' });
  await expect(page).toHaveURL(/#r=75-25-25-25$/);
});

test('Back keeps every answer, and a changed answer changes the result', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await expect(page.getByRole('button', { name: en.ui.question.back })).toBeDisabled();
  await answerRange(page, en, favour('D'), { to: 3 }); // q01 D 5, q02 I 1, q03 S 1
  const back = page.getByRole('button', { name: en.ui.question.back });
  await back.click();
  await back.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.questions.q02);
  await expect(page.getByRole('button', { name: `1 ${en.scale[0]}` })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.keyboard.press('5'); // q02 (I) now 5: I = (5·1 + 5 + 2·5)/8 = 2.5 → 37.5 → 38 %
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.questions.q03);
  await expect(page.getByRole('button', { name: `1 ${en.scale[0]}` })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await answerRange(page, en, favour('D'), { from: 2 });
  await expect(page).toHaveURL(/#r=75-38-25-25$/);
});

test('switching language mid-test keeps the statement and the answers', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await answerRange(page, en, favour('D'), { to: 9 });
  await page.getByRole('button', { name: 'Galego' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(gl.questions.q10);
  await expect(page.getByRole('progressbar', { name: 'Afirmación 10 de 32' })).toBeVisible();
  await answerRange(page, gl, favour('D'), { from: 9 });
  await expect(page).toHaveURL(/#r=75-25-25-25$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(gl.styles.D.name);
});

test.describe('advance timing', () => {
  for (const [reducedMotion, waitsFor] of [
    ['no-preference', 300],
    ['reduce', 0],
  ]) {
    test(`with ${reducedMotion} motion the next statement comes after ${waitsFor} ms`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion });
      await page.clock.install();
      await page.goto('./');
      await page.getByRole('button', { name: en.ui.welcome.start }).click();
      await page.getByRole('button', { name: `4 ${en.scale[3]}` }).click();
      const heading = page.getByRole('heading', { level: 1 });
      if (waitsFor > 0) {
        await expect(heading).toHaveText(en.questions.q01);
        await page.keyboard.press('2'); // ignored while waiting
        await page.clock.runFor(waitsFor);
      }
      await expect(heading).toHaveText(en.questions.q02);
      await expect(heading).toBeFocused();
      await page.getByRole('button', { name: en.ui.question.back }).click();
      await expect(page.getByRole('button', { name: `4 ${en.scale[3]}` })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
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

for (const colorScheme of ['light', 'dark']) {
  test(`a question screen has no accessibility violations (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('./');
    await page.getByRole('button', { name: en.ui.welcome.start }).click();
    await answerRange(page, en, favour('D'), { to: 1 });
    await expect(page.getByRole('button', { name: `5 ${en.scale[4]}` })).toBeVisible();
    await expectAccessible(page);
  });
}

test('a full run stores, sends and violates nothing', async ({ page, baseURL }) => {
  const requests = trackRequests(page);
  const violations = await collectCspViolations(page);
  const errors = collectErrors(page);
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(page).toHaveURL(/#r=/);
  await expectNoStorage(page);
  expectNoForeignRequests(requests, baseURL);
  expect(violations).toEqual([]);
  expect(errors).toEqual([]);
});
