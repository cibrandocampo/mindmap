// The whole product in each language: known answer patterns → the expected result, accessibility on
// every screen in light and dark, and the privacy guards after a complete run.
import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import es from '../../site/i18n/es.js';
import gl from '../../site/i18n/gl.js';
import { expectAccessible, expectNoHorizontalScroll } from './helpers/a11y.js';
import { answerAll, answerRange, favour, spread, styleLabel } from './helpers/answers.js';
import {
  collectCspViolations,
  collectErrors,
  expectNoForeignRequests,
  expectNoStorage,
  trackRequests,
} from './helpers/guards.js';

/** Opens every disclosure on the result: how it is worked out and the four colours. */
async function openAll(page) {
  await page.locator('details').evaluateAll((all) => all.forEach((d) => (d.open = true)));
}

// Choosing a style every time gives it 100 %, its corner; the four in turn, 7-6-6-6, a balanced result.
const PATTERNS = [
  ['favouring D', favour('D'), '#r=100-0-0-0', (dict) => styleLabel(dict, 'D')],
  ['favouring I', favour('I'), '#r=0-100-0-0', (dict) => styleLabel(dict, 'I')],
  ['favouring S', favour('S'), '#r=0-0-100-0', (dict) => styleLabel(dict, 'S')],
  ['favouring C', favour('C'), '#r=0-0-0-100', (dict) => styleLabel(dict, 'C')],
  ['the four in turn', spread, '#r=28-24-24-24', (dict) => dict.results.balanced.title],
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
        await answerRange(page, dict, spread, { to: 1 }); // situation 2, with Back enabled
        await expectAccessible(page);
        await answerRange(page, dict, spread, { from: 1 });
        await openAll(page);
        await expectAccessible(page);
        // A result opened from its link, in a quadrant: a style's own texts.
        await page.goto('./#r=90-60-10-20');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(styleLabel(dict, 'D'));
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

    for (const colorScheme of ['light', 'dark']) {
      test(`welcome, question and result are accessible (${colorScheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto('./');
        await expectAccessible(page);
        await page.getByRole('button', { name: gl.ui.welcome.start }).click();
        await answerRange(page, gl, spread, { to: 1 });
        await expectAccessible(page);
        await page.goto('./#r=90-60-10-20');
        await openAll(page);
        await expectAccessible(page);
      });
    }
  });
}

test.describe('the language toggles', () => {
  test.use({ locale: 'gl-ES' });
  const toggles = (page) =>
    page.getByRole('group', { name: gl.ui.languageLabel }).getByRole('button');

  test('show codes below 30rem, and keep the full name after the code', async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 800 });
    await page.goto('./');
    await expect(page.locator('.language-code')).toHaveText(['GL', 'ES', 'EN']);
    // Only the code takes room; the name is hidden from sight, not from assistive tech.
    const widths = await page
      .locator('.language-name')
      .evaluateAll((names) => names.map((n) => n.getBoundingClientRect().width));
    expect(widths).toEqual([1, 1, 1]);
    for (const [i, name] of ['GL Galego', 'ES Español', 'EN English'].entries()) {
      await expect(toggles(page).nth(i)).toHaveAccessibleName(name);
    }
  });

  test('show the full names from 30rem up', async ({ page }) => {
    await page.setViewportSize({ width: 480, height: 800 });
    await page.goto('./');
    await expect(toggles(page)).toHaveText(['Galego', 'Español', 'English'], {
      useInnerText: true,
    });
    await expect(page.locator('.language-code').first()).toBeHidden();
    await expect(toggles(page).first()).toHaveAccessibleName('Galego');
  });
});
