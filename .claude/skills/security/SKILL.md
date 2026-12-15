---
name: security
description: Security and privacy model of Mindmap (static site, nothing stored or sent, strict CSP, no third parties) and the checklist to run before committing. Use before any commit that touches HTML, JS, dependencies, workflows or anything that could store or send data. For a full audit use the security-audit skill.
---

# Security and privacy

The repository is **public**. A weakness that is not fixed yet is never written into it (comments,
plans, `MEMORY.md`, PR bodies): describe the fix, not the weakness.

## The model — keep it intact

| Area | What is in place |
|---|---|
| Data | Answers live in JS memory only. No cookies, Web Storage, IndexedDB, Cache API, Service Worker, `postMessage` to other origins. `expectNoStorage` in the E2E guards fails otherwise |
| Network | The page requests only its own static files (`connect-src 'none'`: no `fetch` at all). No analytics, fonts, CDNs, images or scripts from another origin. `expectNoForeignRequests` fails on any request outside the site's base URL |
| CSP | GitHub Pages cannot set headers, so a `<meta http-equiv="Content-Security-Policy">` in `index.html`: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'`. `tests/unit/csp.test.js` pins the string; the E2E guards (`tests/e2e/helpers/guards.js`) fail on any `securitypolicyviolation` |
| Other headers | `<meta name="referrer" content="no-referrer">`. Framing cannot be blocked without headers: accepted, nothing on the page is worth clickjacking |
| DOM | Text through `textContent`; no `innerHTML`, `eval`, `new Function` or string timers |
| Supply chain | No runtime dependency. Dev dependencies pinned in `package-lock.json`, installed with `npm ci`; `npm audit` in CI; actions pinned to their major |
| Deploy | Pages from Actions with the minimal `pages: write` / `id-token: write` permissions |

## Checklist for every change

- [ ] Nothing new stores or sends data; no new origin in the page.
- [ ] No inline script, style or handler; nothing that needs a CSP exception.
- [ ] No `innerHTML` or equivalent with translated or computed text.
- [ ] External links (if any) have `rel="noopener noreferrer"`.
- [ ] New dev dependency: necessary, maintained, locked. Never a runtime one.
- [ ] Workflows: least privilege, no secret in a job-level `if:`.
- [ ] No token or key in code, evidence or PR bodies.

Read `git diff` line by line against the list. If something is uncertain, ask before committing.
