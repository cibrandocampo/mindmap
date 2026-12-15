// Guards for the product invariants (CLAUDE.md §7): nothing stored, nothing sent, CSP respected.
import { expect } from '@playwright/test';

/** Records every request URL the page makes. Call before navigating. */
export function trackRequests(page) {
  const urls = [];
  page.on('request', (request) => urls.push(request.url()));
  return urls;
}

/** Every request stays under the site's own origin and path (e.g. http://localhost/mindmap/). */
export function expectNoForeignRequests(urls, baseURL) {
  const foreign = urls.filter((url) => !url.startsWith(baseURL));
  expect(foreign).toEqual([]);
}

/** No Web Storage, cookies, IndexedDB, Cache API or Service Worker. */
export async function expectNoStorage(page) {
  const state = await page.evaluate(async () => ({
    local: localStorage.length,
    session: sessionStorage.length,
    databases: (await indexedDB.databases()).length,
    caches: (await caches.keys()).length,
    workers: (await navigator.serviceWorker.getRegistrations()).length,
  }));
  expect(state).toEqual({ local: 0, session: 0, databases: 0, caches: 0, workers: 0 });
  expect(await page.context().cookies()).toEqual([]);
}

/** Collects Content-Security-Policy violations. Call before navigating. */
export async function collectCspViolations(page) {
  const violations = [];
  await page.exposeFunction('__reportCspViolation', (v) => violations.push(v));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      window.__reportCspViolation(`${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  return violations;
}

/** Collects console errors and uncaught page errors. Call before navigating. */
export function collectErrors(page) {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}
