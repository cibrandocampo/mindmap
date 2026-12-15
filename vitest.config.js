import { defineConfig } from 'vitest/config';

// Node environment by default; DOM tests opt in with `// @vitest-environment jsdom`.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.js'],
    coverage: {
      provider: 'v8',
      include: ['site/js/**/*.js'],
      // main.js only wires the modules together at boot; the E2E suite covers it.
      exclude: ['site/js/main.js'],
      thresholds: { lines: 95, functions: 95, statements: 95, branches: 90 },
    },
  },
});
