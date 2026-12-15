# Mindmap

A DISC personality test that runs entirely in your browser. Answer one statement at a time on a
1–5 scale and see where your style falls on a two-axis chart: task- or people-oriented, measured or
active.

- **Galician, Spanish and English.**
- **Private by design**: no backend, no cookies, no storage, no analytics. Your answers never leave
  the page, and reloading forgets them.
- **A self-reflection tool**, not a validated psychometric instrument.

> Work in progress: the first version is being planned.

## Development

This project is developed hand in hand with [Claude](https://claude.com/claude-code) (Anthropic's AI,
through Claude Code). Claude writes most of the code, tests and documentation; the maintainer sets the
direction, takes the decisions, reviews the questions and their translations, and reviews and merges
every pull request. Commits do not carry per-commit co-author lines: this section is the attribution
for the whole repository.

Every feature goes through the same process (the workflow is in [CLAUDE.md](CLAUDE.md)):

1. **Brainstorming**: the idea is discussed with the maintainer; open questions are asked, not
   assumed.
2. **Planning**: a plan in `docs/plans/` (design, decisions, scope), split into self-contained tasks
   (local working files, not versioned).
3. **Refuting**: the plan and each task are challenged before any code: assumptions checked against
   the code, alternatives weighed, risks named.
4. **Build**: one task at a time, one commit per task, on one branch per feature.
5. **QA**: an independent QA agent re-runs every check from scratch and returns the task until it
   passes.
6. **CI and deploy**: the pull request goes green in CI, the maintainer merges, and GitHub Pages
   publishes the site.

Everything runs in Docker; nothing is installed on the host. Bugs and improvements found along the
way are tracked as GitHub issues.
