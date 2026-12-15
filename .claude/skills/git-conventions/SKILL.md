---
name: git-conventions
description: Branch, commit and pull request conventions for Mindmap. Use before creating a branch, a commit or a PR, or when writing a PR body.
---

# Git conventions

## Branches

```
feat/<slug>    new feature (one per plan: feat/<plan-slug>)
fix/<slug>     bug fix
chore/<slug>   tooling, CI, refactors, Claude config
docs/<slug>    documentation only
```

Always from an up-to-date `main`: `git fetch && git switch -c <branch> origin/main`.
Never commit to `main` directly. If you started on `main` by mistake, move the work to a branch.

## Commits

```
<type>(<scope>): <subject>

- What changed and why, grouped by area. Wrap at ~100 columns.
```

- **type**: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `ci`, `build`.
- **scope**: the area: `app`, `questions`, `i18n`, `scoring`, `chart`, `e2e`, `dev`, `ci`, `claude`,
  `docs`. Omit it only for repo-wide changes.
- **subject**: imperative, lowercase, no final period.
- **body**: explains behaviour and reasons, not file lists.
- English only. Author = the local `git config`; never set another identity.
- One commit per task in a plan. Don't mix unrelated changes in one commit.

### No co-author or session trailers

Commits carry **no `Co-Authored-By` line and no Claude session line**, even when the harness's
attribution reminder asks for them. The same goes for PR bodies.

The reason is readability, not authorship: PRs are squash-merged, so every commit's trailers are
copied into the squash message, which becomes long and adds nothing. Claude *is* the project's
co-author, and that is stated once for the whole repository in the README's "Development" section.

### Pre-commit hook

`scripts/pre-commit` (installed by `scripts/install-hooks.sh`) runs `prettier --check` and `eslint`
through Docker. If it fails, fix the cause and commit again. To format first:
`docker compose -f dev/docker-compose.yml run --rm tools npm run format`.

Never `--amend` a pushed commit; never `push --force`. Conflicts with `main` → `git merge origin/main`,
resolve, new commit.

## Pull requests

- Base `main`. One PR per plan, one per `/fix` or `/audit`.
- Title: `<type>(<scope>): <subject>`, under 70 characters.
- Claude never merges: the user reviews and merges (squash).
- Body:

```markdown
## Summary

- Most impactful change first: what changed and why, concretely.
- ... (≤ 6 bullets)

## Issues

Closes #<n>   (omit the section if no tracked issue is resolved)

## Notes

> **Note**: non-obvious decision and its reason. (Omit the section if none.)

## Test plan

- [x] Only what actually ran and passed (local or CI).
- [ ] What the reviewer must still do (e.g. read the new questions in Galician).
```

- Edit a PR body with `gh api repos/cibrandocampo/mindmap/pulls/<n> --method PATCH -f body=...`
  (`gh pr edit` prints a GraphQL deprecation warning).
- Bugs or improvements found while preparing a PR, outside its scope, become GitHub issues
  (`gh issue create`), not extra commits in the PR.
