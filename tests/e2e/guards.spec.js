import { expect, test } from '@playwright/test';
import {
  collectCspViolations,
  collectErrors,
  expectNoForeignRequests,
  expectNoStorage,
  trackRequests,
} from './helpers/guards.js';

test('the page loads without storing, sending or violating anything', async ({ page, baseURL }) => {
  const requests = trackRequests(page);
  const violations = await collectCspViolations(page);
  const errors = collectErrors(page);

  await page.goto('./');
  await expect(page.locator('#app')).toHaveAttribute('data-ready', 'true');

  await expectNoStorage(page);
  expectNoForeignRequests(requests, baseURL);
  expect(violations).toEqual([]);
  expect(errors).toEqual([]);
});
