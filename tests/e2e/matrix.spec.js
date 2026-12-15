// The whole product in each language: known answer patterns → the expected result, accessibility on
// every screen in light and dark, and the privacy guards after a complete run.
import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import es from '../../site/i18n/es.js';
import gl from '../../site/i18n/gl.js';
import { expectAccessible, expectNoHorizontalScroll } from './helpers/a11y.js';
import { answerAll, answerRange, favour, styleLabel } from './helpers/answers.js';
import {
  collectCspViolations,
  collectErrors,
  expectNoForeignRequests,
  expectNoStorage,
  trackRequests,
} from './helpers/guards.js';

/** Opens every disclosure on the result: the pair blocks and the four colours. */
async function openAll(page) {
  await page.locator('details').evaluateAll((all) => all.forEach((d) => (d.open = true)));
}

// Favouring a style (5 to its statements, 1 to the rest) gives it 75 % and the others 25 %, which
// lands in its quadrant; all 3s give 50 % each, the centre.
const PATTERNS = [
  ['favouring D', favour('D'), '#r=75-25-25-25', (dict) => styleLabel(dict, 'D')],
  ['favouring I', favour('I'), '#r=25-75-25-25', (dict) => styleLabel(dict, 'I')],
  ['favouring S', favour('S'), '#r=25-25-75-25', (dict) => styleLabel(dict, 'S')],
  ['favouring C', favour('C'), '#r=25-25-25-75', (dict) => styleLabel(dict, 'C')],
  ['all 3s', () => 3, '#r=50-50-50-50', (dict) => dict.results.balanced.title],
];

for (const [locale, lang, dict] of [
  ['gl-ES', 'gl', gl],
  ['es-ES', 'es', es],
  ['en-GB', 'en', en],
]) {
  test.describe(`in ${lang}`, () => {
    test.use({ locale, reducedMotion: 'reduce' });

    for (const [name, pattern, fragment, expected] of PATTERNS) {
      test(`${name} gives ${expected(dict)}`, async ({ page }) => {
        await page.goto('./');
        await answerAll(page, dict, pattern);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(expected(dict));
        expect(new URL(page.url()).hash).toBe(fragment);
      });
    }

    for (const colorScheme of ['light', 'dark']) {
      test(`welcome, question and result are accessible (${colorScheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto('./');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(dict.ui.welcome.title);
        await expectAccessible(page);
        await page.getByRole('button', { name: dict.ui.welcome.start }).click();
        await answerRange(page, dict, () => 4, { to: 1 }); // statement 2, with Back enabled
        await expectAccessible(page);
        await answerRange(page, dict, () => 4, { from: 1 });
        await openAll(page);
        await expectAccessible(page);
        // A shared result in a quadrant: the banner with Take the test, and a style's own texts.
        await page.goto('./#r=90-60-10-20');
        await expect(page.getByText(dict.ui.result.sharedBanner)).toBeVisible();
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(styleLabel(dict, 'D'));
        await page.getByRole('radio', { name: styleLabel(dict, 'S') }).check();
        await openAll(page);
        await expectAccessible(page);
      });
    }

    test('a complete run stores, sends and violates nothing, under /mindmap/ only', async ({
      page,
      baseURL,
    }) => {
      const requests = trackRequests(page);
      const violations = await collectCspViolations(page);
      const errors = collectErrors(page);
      await page.goto('./');
      await answerAll(page, dict, favour('S'));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(styleLabel(dict, 'S'));
      await page.getByRole('radio', { name: styleLabel(dict, 'C') }).check();
      await expectNoStorage(page);
      expectNoForeignRequests(requests, baseURL);
      expect(baseURL).toMatch(/\/mindmap\/$/);
      expect(requests.filter((url) => !new URL(url).pathname.startsWith('/mindmap/'))).toEqual([]);
      expect(violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  });
}

// 200 % zoom on a 1280 px window is a 640 px viewport; 320 px is WCAG 1.4.10's reflow width.
for (const viewport of [
  { width: 640, height: 400 },
  { width: 320, height: 640 },
]) {
  test.describe(`at ${viewport.width} px`, () => {
    test.use({ viewport, locale: 'gl-ES', reducedMotion: 'reduce' });

    test('no screen scrolls sideways', async ({ page }) => {
      await page.goto('./');
      await expectNoHorizontalScroll(page);
      await page.getByRole('button', { name: gl.ui.welcome.start }).click();
      await expectNoHorizontalScroll(page);
      await answerRange(page, gl, favour('C'));
      await openAll(page);
      await expectNoHorizontalScroll(page);
    });
  });
}
