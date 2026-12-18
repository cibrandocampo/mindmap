---
name: ci
description: GitHub Actions of Mindmap — the checks on pull requests and the GitHub Pages deploy, which gates block a PR, and how to reproduce a gate locally. Use when touching .github/ or diagnosing a red CI run.
---

# CI — GitHub Actions

## `ci.yml` — pull requests to `main` and pushes to `main`

Four independent jobs. Each checks out, exports `HOST_UID`/`HOST_GID` from the runner's `id -u` /
`id -g` (so the `tools` container writes files as the runner user), and runs the **same
`dev/docker-compose.yml` commands as locally** — CI and a laptop cannot drift apart.

| Job | Runs | Local equivalent |
|---|---|---|
| `lint` | `npm ci`, `npm run lint`, `npm run format:check` | the same, with `$DC run --rm tools` |
| `unit` | `npm ci`, `npm run test:coverage` (thresholds in `vitest.config.js`) | the same |
| `e2e` | `npm ci`, `up -d web`, `npx playwright test --retries=0 --trace=retain-on-failure`; on failure uploads `playwright-report/` and `test-results/` as the `playwright-report` artifact (7 days) | the same |
| `audit` | `npm audit --audit-level=high`; `continue-on-error`, informative | the same |

`permissions: contents: read` only; one run per ref (`concurrency`, cancel in progress). No path
filters yet: every PR runs everything (a few minutes).

## `pages.yml` — pushes to `main` (and manual)

`actions/configure-pages` → `actions/upload-pages-artifact` with `path: site` →
`actions/deploy-pages`. No build. Permissions `contents: read`, `pages: write`, `id-token: write`;
`environment: github-pages`; `concurrency: pages` without cancelling a deploy in progress.

The repository's Pages source must be "GitHub Actions" (Settings → Pages): a repository setting the
user changes, never Claude without asking. Until then the deploy job fails on `main`.
The site is served at the custom domain `mindmap.cibran.es` (Settings → Pages → Custom domain, HTTPS
enforced); `site/CNAME` holds the same name.

## Action versions

Pinned to their major: `actions/checkout@v7`, `actions/upload-artifact@v7`,
`actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`
(checked 2026-12). Check the latest release (`gh api repos/<owner>/<repo>/releases/latest --jq
.tag_name`) instead of relying on memory when changing them.

## Changing workflows

- Validate with actionlint in Docker: `docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest`.
- Least privilege per workflow; secrets never in a job-level `if:`.
- A new check goes through `dev/docker-compose.yml` like the others, so it can be reproduced locally.

## A red run

`gh pr checks <n>`, then `gh run view <id> --log-failed`; for E2E download the report artifact
(`gh run download <id> -n playwright-report`) and open a `trace.zip` at
https://trace.playwright.dev (processed locally in the page). Reproduce locally through Docker before
changing anything (`test-discipline`): a CI failure has a cause to find, not a retry to add.
