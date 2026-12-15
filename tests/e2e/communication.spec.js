import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { answerAll, favour, styleLabel } from './helpers/answers.js';

const { result: texts } = en.ui;

test.use({ locale: 'en-GB', reducedMotion: 'reduce' });

const radio = (page, dict, style) => page.getByRole('radio', { name: styleLabel(dict, style) });
const firstTip = (page) => page.locator('.pair').getByRole('listitem').first();

test('own result: How to communicate with… starts on your colour and shows one pair', async ({
  page,
}) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(page.getByRole('group', { name: texts.communicateHeading })).toBeVisible();
  await expect(radio(page, en, 'D')).toBeChecked();
  await expect(page.locator('.pair')).toHaveCount(1);
  await expect(firstTip(page)).toHaveText(en.pairs.D.D.communicate[0]);
});

test('arrow keys pick the other colour and the pair, and focus stays on the radio', async ({
  page,
}) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await radio(page, en, 'D').focus();
  await page.keyboard.press('ArrowRight');
  await expect(radio(page, en, 'I')).toBeChecked();
  await expect(radio(page, en, 'I')).toBeFocused();
  await expect(firstTip(page)).toHaveText(en.pairs.D.I.communicate[0]);
});

test('the picked colour survives a language switch', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await radio(page, en, 'C').check();
  await page.getByRole('button', { name: 'Galego' }).click();
  await expect(radio(page, gl, 'C')).toBeChecked();
  await expect(firstTip(page)).toHaveText(gl.pairs.D.C.communicate[0]);
});

test('after Take it again, the next result starts on its own style, not the picked one', async ({
  page,
}) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await radio(page, en, 'C').check();
  await page.getByRole('button', { name: texts.takeAgain }).click();
  await answerAll(page, en, favour('S'));
  await expect(radio(page, en, 'S')).toBeChecked();
  await expect(firstTip(page)).toHaveText(en.pairs.S.S.communicate[0]);
});

test('shared link: no communication section, the same order as your own result', async ({
  page,
}) => {
  await page.goto('./#r=90-60-10-20');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(styleLabel(en, 'D'));
  await expect(page.locator('.communication')).toHaveCount(0);
  await expect(page.getByRole('radio')).toHaveCount(0);
});
