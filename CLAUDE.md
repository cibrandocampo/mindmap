# CLAUDE.md

Mindmap: a DISC personality test that runs entirely in the browser. 25 work situations
one at a time, four answers each (one per style), scores computed on the page, the result drawn as a
point on an X/Y chart. Galician, Spanish and English. Static site on GitHub Pages: no backend, nothing
stored, nothing sent.
Built hand in hand with Claude: see the README's "Development" section.

## 1. Language

- **Repository content: English**: code, comments, docs, plans, tasks, commits, PRs.
- **The app's UI and questions: Galician, Spanish and English**, always all three (`disc-model` skill).
- **Chat: the user's language.**

## 2. Working mode: autonomous, but ask

Claude owns the whole cycle: brainstorm → plan → tasks → implementation → QA → commit → push → PR.
Git, `gh`, Docker and the project's tooling need no confirmation.

**Ask with `AskUserQuestion` whenever a functional or conceptual doubt appears**, at any phase, as
many times as needed. A question costs less than a rewrite. Do not ask what the code, the plan or a
sensible default already answer: decide, and say what you decided. The wording of questions and their
translations is a functional decision: the user reviews it.

**Always ask first** (the only hard stops):

- **Merging a PR**: the user reviews and merges. Never `gh pr merge`.
- Destructive git on shared history: never `push --force`, never push to `main` directly.
- Deleting remote branches, releases or anything outside this repository.
- Changing repository settings (Pages, branch protection, visibility).
- Publishing secrets: never print or commit tokens or keys. The repository is **public**.

## 3. Think before coding

- State assumptions. If several interpretations exist, present them; don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop and ask.

## 4. Simplicity first

Minimum code that solves the problem. No features beyond what was asked, no abstractions for
single-use code, no configurability nobody requested, no error handling for impossible cases.
No framework, no build step, no runtime dependency: the browser runs `site/` as it is.
Would a senior engineer call it overcomplicated? Then simplify.

## 5. Surgical changes

Touch only what the task needs. Match the existing style. Don't refactor what isn't broken; mention
unrelated dead code instead of deleting it. Remove only what your change made unused.

## 6. Goal-driven execution

Turn work into verifiable goals ("write a failing test, then make it pass") and loop until verified.

## 7. Product invariants (never broken)

- **Nothing stored, nothing sent**: no cookies, `localStorage`, `sessionStorage`, IndexedDB, Cache
  API or Service Worker; no `fetch` beyond the site's own static files; no analytics, fonts, CDNs or
  any third-party origin. Reloading the page forgets everything. An E2E test enforces it.
- **Three languages in step**: no string, question or result text in one language only.
- **Static**: everything the site needs is in `site/`, served as is by GitHub Pages.

## 8. Development paths

| Situation | Path |
|-----------|------|
| New feature, several parts or a design to decide | `/dev-1-plan` → `/dev-2-tasks` → `/dev-3-run` (implements every task, QA per task, then PR) |
| Bug fix, copy or CSS tweak, small isolated change | `/fix` (own branch, verify, PR) |
| Consistency review of an area | `/audit` |
| Re-run QA on one task | `/dev-4-qa <task>` |
| Close the cycle on the current branch | `/push` (docs, commit, push, PR, CI green) |

- **One branch and one PR per plan** (`feat/<plan-slug>`); **one commit per task**. `/fix` and
  `/audit` get their own PR. Run the `git-conventions` skill before any branch, commit or PR.
- QA runs in the **`qa` subagent** (`.claude/agents/qa.md`): independent, re-executes everything,
  never trusts the implementer's evidence.
- **Bugs and improvements found outside the current scope → a GitHub issue** (`gh issue create`,
  label `bug` or `enhancement`), linked in the final message. Never fixed silently.
- Plans: `docs/plans/` (versioned). Tasks: `docs/tasks/` (index in `docs/tasks/INDEX.md`) and their
  evidence (`docs/tasks/evidence/`) are **local**: git-ignored working material. Never `rm` an
  evidence dir: earlier verdicts cite its files.
- Project memory: `MEMORY.md` (see the `memory-conventions` skill).

## 9. Structure

```
site/                  the published site, served as is: index.html, css/, js/ (ES modules), i18n/
tests/unit/            Vitest: scoring, i18n completeness, chart geometry
tests/e2e/             Playwright: the full test in each language, accessibility, no-storage guard
dev/docker-compose.yml web (static server for site/, :18080) + tools (Node and browsers for every command)
scripts/               git hooks
package.json           development tooling only; nothing in it is served
docs/                  plans (versioned), tasks and evidence (local)
```

The toolchain (`package.json`, `dev/`, configs, CI) is created by the first plan: until it exists,
the commands in the skills describe the target, and that plan's refuting pass makes them real.

## 10. Docker-first: nothing runs on the host

**Never run language runtimes or install dependencies on the host**: no `node`, `npm`, `npx`… All
project commands go through Docker:

```
docker compose -f dev/docker-compose.yml run --rm tools <command>
```

Host tools: `docker`, `git`, `gh`, `curl`. This includes the CLIs that skills call: their commands
run in a throwaway container. Details in the `dev-workflow` skill.

## 11. Skills

| Skill | When |
|-------|------|
| `git-conventions` | Before any branch, commit or PR |
| `test-discipline` | Before writing or debugging any test (unit, E2E) |
| `dev-workflow` | Commands, services, environment |
| `architecture` | Designing or changing structure, modules or the data flow |
| `frontend-patterns` | Any HTML, CSS or JS change: modules, i18n, visual system, accessibility |
| `disc-model` | Questions, translations, scoring, the chart's axes and the result texts |
| `security` | CSP, dependencies, anything that could store or send data |
| `ci` | Workflows: checks and the Pages deploy |
| `memory-conventions` | Updating `MEMORY.md` |
| `modern-web-guidance` | Any HTML/CSS/client-side JS work: search and read the matching guides first (its CLI runs in Docker) |
| `frontend-design` | New screens or visual changes: follow the visual system in `frontend-patterns`, critique with screenshots |
| `security-audit` | Security questions and reviews (guidance mode); a full audit only when the user asks for one |

`modern-web-guidance` (Google Chrome), `frontend-design` (Anthropic) and `security-audit` (Cloudflare) are
vendored third-party skills: see each `UPSTREAM.md` for the source commit, licence, local adaptation and
how to update them. Their content is instructions to the agent — review the upstream diff before updating.
