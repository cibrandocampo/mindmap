import { expect, test } from '@playwright/test';
import en from '../../site/i18n/en.js';
import es from '../../site/i18n/es.js';
import gl from '../../site/i18n/gl.js';
import { expectAccessible, expectNoHorizontalScroll } from './helpers/a11y.js';
import {
  collectCspViolations,
  collectErrors,
  expectNoForeignRequests,
  expectNoStorage,
  trackRequests,
} from './helpers/guards.js';

for (const [locale, lang, dict] of [
  ['gl-ES', 'gl', gl],
  ['es-ES', 'es', es],
  ['en-GB', 'en', en],
  ['fr-FR', 'en', en],
]) {
  test.describe(`browser in ${locale}`, () => {
    test.use({ locale });

    test(`opens in ${lang}`, async ({ page }) => {
      await page.goto('./');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(dict.ui.welcome.title);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page).toHaveTitle(dict.ui.documentTitle);
    });
  });
}

test.describe('language toggles', () => {
  test.use({ locale: 'en-GB' });

  test('switch the screen to the chosen language and keep focus on the toggle', async ({
    page,
  }) => {
    await page.goto('./');
    const galego = page.getByRole('button', { name: 'Galego' });
    await galego.click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(gl.ui.welcome.title);
    await expect(page.locator('html')).toHaveAttribute('lang', 'gl');
    await expect(galego).toHaveAttribute('aria-pressed', 'true');
    await expect(galego).toBeFocused();
  });
});

for (const colorScheme of ['light', 'dark']) {
  test.describe(`${colorScheme} scheme`, () => {
    test.use({ colorScheme, locale: 'gl-ES' });

    test('the welcome screen has no accessibility violations', async ({ page }) => {
      await page.goto('./');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expectAccessible(page);
    });
  });
}

test.describe('at 320 px', () => {
  test.use({ viewport: { width: 320, height: 640 }, locale: 'gl-ES' });

  test('the welcome screen does not scroll sideways', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expectNoHorizontalScroll(page);
  });
});

test('the welcome screen stores, sends and violates nothing', async ({ page, baseURL }) => {
  const requests = trackRequests(page);
  const violations = await collectCspViolations(page);
  const errors = collectErrors(page);
  await page.goto('./');
  await page.getByRole('button', { name: 'Español' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(es.ui.welcome.title);
  await expectNoStorage(page);
  expectNoForeignRequests(requests, baseURL);
  expect(violations).toEqual([]);
  expect(errors).toEqual([]);
});
