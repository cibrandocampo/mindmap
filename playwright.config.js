import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // The tools container shares the web service's network: the site is on localhost.
    baseURL: process.env.BASE_URL ?? 'http://localhost/mindmap/',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
