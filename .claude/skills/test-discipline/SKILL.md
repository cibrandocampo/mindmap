---
name: test-discipline
description: Testing discipline for Mindmap — strict tests, fail hard when they reveal bugs, diagnose and fix the root cause (code, environment or test), re-run until green. Use whenever writing or running tests (Vitest, Playwright), debugging a failing test, or tempted to skip a test, weaken an assertion or call a failure "pre-existing".
---

# Test discipline

A test softened to pass while the site is broken is worse than no test: it lies.

## Principles

1. **One test = one concept.** Several `expect()` are fine if they check one concept. If the name
   needs "and", split it.
2. **Fail hard.** A test that reveals a bug fails until the bug is fixed: never comment the
   assertion, loosen it, skip the test or label it "flaky / pre-existing".
3. **Diagnose before changing anything.** Reproduce the exact signal in isolation first.
4. **Fix at the right layer**: the test (wrong selector, stale fixture), the app (a real bug) or the
   environment (stale container, server not serving the latest files, browser cache).
5. **Deterministic green**: 3 consecutive runs of the touched suite without retries before calling it
   done.

## When a test fails

1. Read the failure: message, stack, and for E2E the screenshot and trace.
2. Run it alone. Intermittent → treat it as a race, never retry until it passes.
3. Classify the layer (above), apply the minimal fix there.
4. Re-run it alone, then the full suite, then 3 times back to back.
5. Write the diagnosis, and which layer was wrong, in the task's `Execution evidence`; a trap that
   can bite again goes to `MEMORY.md`.

A real app bug outside the task: stop, explain it with a proposed fix, and ask whether it is in scope
or becomes an issue. Leave the failing test in place.

## Forbidden

- `test.skip` / `it.skip` without an open issue number.
- `toBeTruthy()` where `toEqual(specific)` works; `expect.anything()` hiding the value.
- Raising timeouts to hide a race; catching errors inside a test to avoid a failure.
- Editing the assertion to match current behaviour without understanding why it is wrong.
- Merging with a test skipped or failing.

## In Mindmap

| Suite | Runs with | Notes |
|---|---|---|
| Unit | `docker compose -f dev/docker-compose.yml run --rm tools npx vitest run [tests/unit/<file>]` (coverage: `npm run test:coverage`) | Pure modules (`scoring`, `i18n`, chart geometry) are tested without the DOM; DOM code under jsdom, queried by role and accessible name |
| E2E | `… run --rm tools npx playwright test --retries=0` against the `web` service | Covers the full test in gl, es and en; accessibility with axe; the no-storage guard (`localStorage`, `sessionStorage`, cookies, IndexedDB empty and no request beyond the site's own files after a full run) |

Things every relevant change is tested for:

- **Scoring** — known answer sets give known percentages and quadrants, including the limits (one style
  every time, an even spread), every possible split of the answers, and links from the first version.
- **i18n completeness** — every key and every question exists in all three languages, with no empty
  string.
- **Chart** — score → coordinates mapping, the axes' limits, the point inside the plot.

Evidence files go to `docs/tasks/evidence/<task>/` (git-ignored).
