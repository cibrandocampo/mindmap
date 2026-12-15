---
name: dev-workflow
description: Development environment and Docker commands for Mindmap — serving the site locally, running lint, unit and E2E tests, installing dev dependencies. Use when setting up the environment, running any project command or debugging containers.
---

# Development workflow

## Golden rule

**Never run Node, npm or npx on the host.** Every command runs in the `tools` service of
`dev/docker-compose.yml`. Host tools: `docker`, `git`, `gh`, `curl`.

```
DC="docker compose -f dev/docker-compose.yml"
```

## Services

| Service | Host port | Purpose |
|---|---|---|
| `web` | `18080` | Static server for `site/` (bind mount, read-only): what GitHub Pages will serve. Open `http://localhost:18080` |
| `tools` | — | Playwright image (Node, npm and the browsers); the repository bind-mounted at `/app`, `node_modules` in a named volume. Used with `run --rm` |

Host ports are prefixed with `1` (as in the rest of the user's projects); internal ports are standard.
No build step: editing a file in `site/` and reloading the page is the whole loop.

## Commands

```bash
$DC up -d web                                   # serve the site on :18080
$DC down                                        # stop

$DC run --rm tools npm ci                       # install dev dependencies (first time, or after package.json changes)
$DC run --rm tools npm run lint                 # eslint, zero warnings
$DC run --rm tools npm run format               # prettier --write
$DC run --rm tools npm run format:check         # prettier --check
$DC run --rm tools npx vitest run               # unit tests
$DC run --rm tools npm run test:coverage        # unit tests with coverage thresholds
$DC run --rm tools npx playwright test --retries=0   # E2E (needs `web` up)
```

The E2E tests reach the site at `http://web` inside the compose network (`BASE_URL`).

## Dependencies

- Dev dependencies only (`package.json` + `package-lock.json`); `site/` never imports from
  `node_modules`.
- Latest within the current major; a major is a deliberate change. The Playwright image tag in
  `dev/docker-compose.yml` moves together with `@playwright/test`.

## Gotchas

- Browser cache when reviewing changes by hand: hard reload, or the old module stays.
- ES modules need a server: opening `site/index.html` as `file://` fails. Use `web`.
