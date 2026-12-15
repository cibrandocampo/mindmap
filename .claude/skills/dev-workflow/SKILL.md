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
| `web` | `18080` | nginx serving `site/` read-only under `/mindmap/`, the same sub-path GitHub Pages uses. Open `http://localhost:18080/mindmap/` |
| `tools` | — | Playwright image (Node, npm and the browsers), repo bind-mounted at `/app`. Used with `run --rm`; starts `web` too |

- `tools` shares `web`'s network namespace (`network_mode: service:web`): inside it the site is
  `http://localhost/mindmap/` (`BASE_URL`). `localhost` is a secure context, like Pages' HTTPS, so
  the clipboard and storage APIs behave as in production.
- `tools` runs as `${HOST_UID:-1000}:${HOST_GID:-1000}` with `HOME=/tmp` and the npm cache in
  `.npm-cache/`: files it writes (`package-lock.json`, `node_modules/`) belong to the host user.
  `node_modules/` lives in the repo (git-ignored), not in a named volume.
- Host ports are prefixed with `1`. No build step: edit a file in `site/`, reload the page.

## Commands

```bash
$DC up -d web                                   # serve the site on :18080/mindmap/
$DC down                                        # stop

$DC run --rm tools npm ci                       # install dev dependencies (first time, or after package.json changes)
$DC run --rm tools npm run lint                 # eslint, zero warnings
$DC run --rm tools npm run format               # prettier --write (Markdown and docs/ are ignored)
$DC run --rm tools npm run format:check         # prettier --check
$DC run --rm tools npm test                     # unit tests (Vitest)
$DC run --rm tools npm run test:coverage        # unit tests with coverage thresholds
$DC run --rm tools npx playwright test --retries=0   # E2E
```

## Dependencies

- Dev dependencies only (`package.json` + `package-lock.json`); `site/` never imports from
  `node_modules`.
- Latest within the current major; a major is a deliberate change. The Playwright image tag in
  `dev/docker-compose.yml` moves together with `@playwright/test`.

## Gotchas

- Browser cache when reviewing changes by hand: hard reload, or the old module stays.
- Chromium forces HTTPS for the bare host `http://web/` and does not fall back, and it ignores
  `--unsafely-treat-insecure-origin-as-secure`: that is why the browser reaches the site through
  `localhost` in the shared network namespace, not through the service name.
- ES modules need a server: opening `site/index.html` as `file://` fails. Use `web`.
