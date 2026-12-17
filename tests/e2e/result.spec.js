import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { expectNoHorizontalScroll } from './helpers/a11y.js';
import { QUESTIONS } from '../../site/js/questions.js';
import { answerAll, answerButton, favour, styleLabel } from './helpers/answers.js';
import {
  collectCspViolations,
  collectErrors,
  expectNoForeignRequests,
  expectNoStorage,
  trackRequests,
} from './helpers/guards.js';

const { result: texts } = en.ui;

test.use({ locale: 'en-GB', reducedMotion: 'reduce' });

function heading(page) {
  return page.getByRole('heading', { level: 1 });
}

test('finishing the test shows the full result', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(heading(page)).toHaveText(styleLabel(en, 'D'));
  await expect(heading(page)).toBeFocused();
  await expect(page.getByRole('img', { name: texts.chartTitle })).toBeVisible();
  await expect(page.locator('.split-bar')).toBeVisible();
  await expect(page.locator('.split-bar text')).toHaveText(['100%']);
  await expect(page.locator('.bars li')).toHaveText([
    /Dominance\s*100%/,
    /Influence\s*0%/,
    /Steadiness\s*0%/,
    /Conscientiousness\s*0%/,
  ]);
  await expect(page.getByRole('heading', { name: texts.goodDay })).toBeVisible();
  await expect(page.getByText(en.notice)).toBeVisible();
});

test('Take it again forgets the result and starts over', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await page.getByRole('button', { name: texts.takeAgain }).click();
  await expect(heading(page)).toHaveText(en.ui.welcome.title);
  await expect(page).toHaveURL(/\/mindmap\/$/);
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await expect(answerButton(page, en, QUESTIONS[0], 'D')).toHaveAttribute('aria-pressed', 'false');
});

test('a result link shows that result as your own, on the side its numbers give', async ({
  page,
}) => {
  await page.goto('./#r=90-60-10-20'); // x = 90+60−10−20 > 0 (extraversion), y = 90+20−60−10 > 0 (task): D
  await expect(heading(page)).toHaveText(styleLabel(en, 'D'));
  const point = page.locator('.chart .point');
  expect(Number(await point.getAttribute('cx'))).toBeGreaterThan(200); // D is top-right
  expect(Number(await point.getAttribute('cy'))).toBeLessThan(200);
  await expect(page.getByRole('heading', { name: texts.communicateHeading })).toBeVisible();
  await page.getByRole('button', { name: texts.takeAgain }).click();
  await expect(heading(page)).toHaveText(en.ui.welcome.title);
  await expect(page).toHaveURL(/\/mindmap\/$/);
});

test('reloading a result shows exactly the same page', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  const before = await page.locator('main').innerText();
  await page.reload();
  await expect(heading(page)).toHaveText(styleLabel(en, 'D'));
  expect(await page.locator('main').innerText()).toBe(before);
});

test('a result link opens in the reader’s own language', async ({ page }) => {
  await page.goto('./#r=60-50-30-20');
  await page.getByRole('button', { name: 'Galego' }).click();
  await expect(heading(page)).toHaveText(styleLabel(gl, 'D'));
});

test('a link changed while the page is open is followed', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => (location.hash = 'r=50-50-50-50'));
  await expect(heading(page)).toHaveText(en.results.balanced.title);
  await expect(heading(page)).toBeFocused();
});

for (const hash of ['#r=999', '#r=1-2-3', '#r=050-50-50-50', '#anything']) {
  test(`an invalid link (${hash}) shows the welcome and is cleared`, async ({ page }) => {
    await page.goto(`./${hash}`);
    await expect(heading(page)).toHaveText(en.ui.welcome.title);
    await expect(page).toHaveURL(/\/mindmap\/$/);
  });
}

test.describe('Share', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('copies the link and says so, without opening a share sheet', async ({ page }) => {
    await page.addInitScript(() => {
      window.shareCalls = 0;
      Navigator.prototype.share = async () => {
        window.shareCalls += 1;
      };
    });
    await page.goto('./');
    await answerAll(page, en, favour('D'));
    await page.getByRole('button', { name: texts.share }).click();
    await expect(page.getByRole('status')).toHaveText(texts.copied);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
    expect(page.url()).toMatch(/\/mindmap\/#r=100-0-0-0$/);
    expect(await page.evaluate(() => window.shareCalls)).toBe(0);
  });

  test('when copying fails, says to copy the address instead', async ({ page }) => {
    await page.addInitScript(() => {
      Clipboard.prototype.writeText = () =>
        Promise.reject(new DOMException('no', 'NotAllowedError'));
    });
    await page.goto('./#r=90-60-10-20');
    await page.getByRole('button', { name: texts.share }).click();
    await expect(page.getByRole('status')).toHaveText(texts.copyFailed);
  });

  test('the copied link opens the same result', async ({ page, context }) => {
    await page.goto('./');
    await answerAll(page, en, favour('D'));
    await page.getByRole('button', { name: texts.share }).click();
    await expect(page.getByRole('status')).toHaveText(texts.copied);
    const link = await page.evaluate(() => navigator.clipboard.readText());
    const reader = await context.newPage();
    await reader.goto(link);
    await expect(reader.getByRole('heading', { level: 1 })).toHaveText(styleLabel(en, 'D'));
    await expect(reader.locator('.bars li')).toHaveText([/100%/, /0%/, /0%/, /0%/]);
  });
});

test.describe('at 320 px', () => {
  test.use({ viewport: { width: 320, height: 640 }, locale: 'gl-ES' });

  for (const hash of ['#r=90-60-10-20', '#r=50-50-50-50', '#r=60-50-30-20']) {
    test(`the result ${hash} does not scroll sideways`, async ({ page }) => {
      await page.goto(`./${hash}`);
      await expect(page.getByRole('img')).toBeVisible();
      await expectNoHorizontalScroll(page);
    });
  }
});

test('a result opened from its link and copied stores, sends and violates nothing', async ({
  page,
  baseURL,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const requests = trackRequests(page);
  const violations = await collectCspViolations(page);
  const errors = collectErrors(page);
  await page.goto('./#r=90-60-10-20');
  await page.getByRole('button', { name: texts.share }).click();
  await expect(page.getByRole('status')).toHaveText(texts.copied);
  await expectNoStorage(page);
  expectNoForeignRequests(requests, baseURL);
  expect(violations).toEqual([]);
  expect(errors).toEqual([]);
});
