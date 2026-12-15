---
name: ci
description: GitHub Actions of Mindmap — the checks on pull requests and the GitHub Pages deploy, which gates block a PR, and how to reproduce a gate locally. Use when touching .github/ or diagnosing a red CI run.
---

# CI — GitHub Actions

Both workflows are created by the first plan; this is their intended shape.

## `ci.yml` — pull requests to `main` and pushes to `main`

```
lint ──► unit ──► e2e
audit (informative)
```

| Job | Does | Local equivalent |
|---|---|---|
| `lint` | `npm ci`, `npm run lint`, `npm run format:check` | `$DC run --rm tools npm run lint` / `format:check` |
| `unit` | `npm run test:coverage` with the thresholds in `vitest.config.js` | `$DC run --rm tools npm run test:coverage` |
| `e2e` | Playwright container, static server for `site/`, `npx playwright test --retries=0 --trace=retain-on-failure`; uploads the report on failure | the E2E command in `dev-workflow` |
| `audit` | `npm audit --audit-level=high`; does not block | — |

A PR that only touches docs or `.claude/` may skip `unit` and `e2e` (path filters) once that is set up.

## `pages.yml` — pushes to `main` (and manual)

Uploads `site/` as the Pages artifact (`actions/upload-pages-artifact`) and deploys it
(`actions/deploy-pages`). No build. Permissions: `contents: read`, `pages: write`, `id-token: write`.
The repository's Pages source must be "GitHub Actions" (a settings change: ask the user first).

## Changing workflows

- Validate with actionlint in Docker: `docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest`.
- Pin actions to their current major; check it instead of relying on memory.
- Least privilege per workflow; secrets never in a job-level `if:`.

## A red run

`gh pr checks <n>`, then `gh run view <id> --log-failed`; for E2E download the report artifact
(`gh run download <id>`). Reproduce locally through Docker before changing anything
(`test-discipline`): a CI failure has a cause to find, not a retry to add.
