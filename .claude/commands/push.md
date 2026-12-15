---
description: Close the cycle — docs updated, commit, push, PR created or updated, CI green
argument-hint: <change description or plan slug (optional)>
---

# Push: $ARGUMENTS

**Goal**: the branch's work is documented, committed, pushed, in a PR, with CI green. The user merges.

## 1 — State

`git status`, `git diff --stat`, `git log origin/main..HEAD --oneline`. Nothing to ship → say so and
stop. On `main` with changes → create the right branch first (`git-conventions`).

If the branch belongs to a plan (or a phase of one), read the plan and INDEX.md: every task must be
`Completed` with QA `Approved`. Otherwise finish them (`/dev-3-run`) or tell the user what is missing.

## 2 — Docs

Update what the change made stale, nothing more:

- `README.md` (features, how to run it, screenshots) when a user-visible feature shipped.
- `MEMORY.md` (decisions and gotchas, per `memory-conventions`).
- `CLAUDE.md` and `.claude/skills/*` if a convention or workflow changed.
- Plan file: mark it implemented, note deviations from the original design.

## 3 — Verify

Unless every commit was QA-approved and nothing changed since, run the full suites and builds of
the areas touched through Docker (`dev-workflow`): lint, format check, unit tests with coverage, and
E2E if anything the user sees changed. Red → fix first.

## 4 — Commit and push

Remaining changes → commit per `git-conventions` (no co-author or session trailers).
`git push -u origin <branch>`. Hook or push rejected → fix and make a new commit; never `--force`,
never `--amend` a pushed commit.

## 5 — PR

No PR for the branch → `gh pr create --base main` with the body format from `git-conventions`
(`Closes #<n>` for every issue the branch resolves). PR exists → it updates with the push; refresh
its body if the summary changed (`gh api repos/cibrandocampo/mindmap/pulls/<n> --method PATCH -f body=...`).

**Stacked PR**: if the base is another branch, CI does not run until it targets `main`. When the
parent is merged, retarget it (`gh api … --method PATCH -f base=main`) and check `baseRefName`
before calling it ready.

## 6 — CI

`gh pr checks <n> --watch`. Failure → `gh run view <id> --log-failed` (the E2E job uploads the
Playwright report with traces on failure), diagnose, fix locally, verify, new
commit, push, watch again. Don't hand a red PR to the user.

## 7 — Report (in the user's language)

PR link, CI status, what it contains, the issues it closes and the ones opened on the way, and what
the user must do: review and merge, plus any manual check (wording, translations, a look on a phone).
