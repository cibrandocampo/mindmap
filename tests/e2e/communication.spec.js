import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { answerAll, favour, styleLabel } from './helpers/answers.js';

const { result: texts } = en.ui;

test.use({ locale: 'en-GB', reducedMotion: 'reduce' });

const radio = (page, dict, style) => page.getByRole('radio', { name: styleLabel(dict, style) });
const blocks = (page) => page.locator('.pair summary');
const firstTip = (page) => page.locator('.pair').first().getByRole('listitem').first();
const withLabel = (dict, style) =>
  dict.ui.result.withColour.replace('{label}', styleLabel(dict, style));

test('own result: Your colour starts on your style, with a block per colour', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(radio(page, en, 'D')).toBeChecked();
  await expect(blocks(page)).toHaveText(['D', 'I', 'S', 'C'].map((s) => withLabel(en, s)));
  await expect(firstTip(page)).toHaveText(en.pairs.D.D.communicate[0]);
});

test('arrow keys change your colour and the blocks, and focus stays on the radio', async ({
  page,
}) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await radio(page, en, 'D').focus();
  await page.keyboard.press('ArrowRight');
  await expect(radio(page, en, 'I')).toBeChecked();
  await expect(radio(page, en, 'I')).toBeFocused();
  await expect(firstTip(page)).toHaveText(en.pairs.I.D.communicate[0]);
});

test('the picked colour survives a language switch', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await radio(page, en, 'C').check();
  await page.getByRole('button', { name: 'Galego' }).click();
  await expect(radio(page, gl, 'C')).toBeChecked();
  await expect(firstTip(page)).toHaveText(gl.pairs.C.D.communicate[0]);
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
  await expect(radio(page, en, 'C')).not.toBeChecked();
});

test('shared link: the communication section comes before the chart', async ({ page }) => {
  await page.goto('./#r=90-60-10-20');
  await expect(page.getByRole('heading', { name: texts.communicateShared })).toBeVisible();
  const position = await page.evaluate(() =>
    document
      .querySelector('.communication')
      .compareDocumentPosition(document.querySelector('.chart')),
  );
  expect(position).toBe(4); // Node.DOCUMENT_POSITION_FOLLOWING: the chart comes after
});

test('shared link: nothing picked, an invitation to pick or take the test', async ({ page }) => {
  await page.goto('./#r=90-60-10-20');
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
  await expect(page.getByText(texts.pickColour)).toBeVisible();
  await expect(page.locator('.pairs').getByRole('button', { name: texts.takeTest })).toBeVisible();
  await expect(blocks(page)).toHaveCount(0);
});

test('shared link: picking your colour shows how to communicate with their style', async ({
  page,
}) => {
  await page.goto('./#r=90-60-10-20');
  await radio(page, en, 'S').check();
  await expect(blocks(page)).toHaveText([withLabel(en, 'D')]);
  await expect(page.locator('.pair').first()).toHaveAttribute('open', '');
  await expect(firstTip(page)).toHaveText(en.pairs.S.D.communicate[0]);
});

test('shared link between two styles: a block for each', async ({ page }) => {
  await page.goto('./#r=60-50-30-20');
  await radio(page, en, 'C').check();
  await expect(blocks(page)).toHaveText([withLabel(en, 'D'), withLabel(en, 'I')]);
});
