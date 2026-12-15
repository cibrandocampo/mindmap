import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { expectAccessible, expectNoHorizontalScroll } from './helpers/a11y.js';
import { answerAll, favour } from './helpers/answers.js';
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

test('finishing the test shows the full result as your own', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await expect(heading(page)).toHaveText(en.styles.D.name);
  await expect(heading(page)).toBeFocused();
  await expect(page.getByText(texts.sharedBanner)).toHaveCount(0);
  await expect(page.getByRole('img', { name: texts.chartTitle })).toBeVisible();
  await expect(page.locator('.bars li')).toHaveText([
    /Dominance\s*75%/,
    /Influence\s*25%/,
    /Steadiness\s*25%/,
    /Conscientiousness\s*25%/,
  ]);
  await expect(page.getByRole('heading', { name: texts.strengths })).toBeVisible();
  await expect(page.getByText(en.notice)).toBeVisible();
});

test('Take it again forgets the result and starts over', async ({ page }) => {
  await page.goto('./');
  await answerAll(page, en, favour('D'));
  await page.getByRole('button', { name: texts.takeAgain }).click();
  await expect(heading(page)).toHaveText(en.ui.welcome.title);
  await expect(page).toHaveURL(/\/mindmap\/$/);
  await page.getByRole('button', { name: en.ui.welcome.start }).click();
  await expect(page.getByRole('button', { name: `1 ${en.scale[0]}` })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

test('a shared link shows the result as shared, on the side its numbers give', async ({ page }) => {
  await page.goto('./#r=90-60-10-20'); // x = 60+10−90−20 < 0 (task), y = 90+60−10−20 > 0 (active): D
  await expect(page.getByText(texts.sharedBanner)).toBeVisible();
  await expect(heading(page)).toHaveText(en.styles.D.name);
  const point = page.locator('.chart .point');
  expect(Number(await point.getAttribute('cx'))).toBeLessThan(200);
  expect(Number(await point.getAttribute('cy'))).toBeLessThan(200);
  await expect(page.getByRole('button', { name: texts.takeAgain })).toHaveCount(0);
  await page.getByRole('button', { name: texts.takeTest }).click();
  await expect(heading(page)).toHaveText(en.ui.welcome.title);
  await expect(page).toHaveURL(/\/mindmap\/$/);
});

test('a shared link opens in the reader’s own language', async ({ page }) => {
  await page.goto('./#r=60-50-30-20');
  await page.getByRole('button', { name: 'Galego' }).click();
  await expect(heading(page)).toHaveText(`Entre ${gl.styles.D.name} e ${gl.styles.I.name}`);
  await expect(page.getByText(gl.ui.result.sharedBanner)).toBeVisible();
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

test.describe('sharing without a share sheet', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test.beforeEach(async ({ page }) => {
    // Desktop Chromium may or may not offer navigator.share; take it away so the copy path runs.
    await page.addInitScript(() => delete Navigator.prototype.share);
  });

  test('Share copies the link and says so', async ({ page }) => {
    await page.goto('./');
    await answerAll(page, en, favour('D'));
    await page.getByRole('button', { name: texts.share }).click();
    await expect(page.getByRole('status')).toHaveText(texts.copied);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
    expect(page.url()).toMatch(/\/mindmap\/#r=75-25-25-25$/);
  });

  test('the copied link opens the same result as shared', async ({ page, context }) => {
    await page.goto('./');
    await answerAll(page, en, favour('D'));
    await page.getByRole('button', { name: texts.share }).click();
    await expect(page.getByRole('status')).toHaveText(texts.copied);
    const link = await page.evaluate(() => navigator.clipboard.readText());
    const reader = await context.newPage();
    await reader.goto(link);
    await expect(reader.getByText(texts.sharedBanner)).toBeVisible();
    await expect(reader.locator('.bars li')).toHaveText([/75%/, /25%/, /25%/, /25%/]);
  });
});

for (const colorScheme of ['light', 'dark']) {
  test(`the result has no accessibility violations (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('./#r=90-60-10-20');
    await expect(heading(page)).toBeVisible();
    await page.getByText(texts.fourStyles).click(); // open the disclosure so its content is checked too
    await expectAccessible(page);
  });
}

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

test('a result, shared and copied, stores, sends and violates nothing', async ({
  page,
  baseURL,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.addInitScript(() => delete Navigator.prototype.share);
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
