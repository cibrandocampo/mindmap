# MEMORY — Mindmap

Project knowledge that the code does not say by itself: traps, decisions, environment quirks and
recurring patterns. Conventions in the `memory-conventions` skill; read this file at the start of
every plan, run, QA, fix and audit. Task ids (T001…) are provenance: the task files in `docs/tasks/`
are local (git-ignored), so a fresh clone does not have them.

## Decisions

- **Answer format** (2026-12): one statement per screen, agreement on a 1–5 scale. **Why**: easier to
  translate faithfully into three languages and to score than "most / least like me" word groups.
- **Item source** (2026-12): half of the 32 statements are adapted from the IPIP (public domain, may
  be edited and translated freely), half written for Mindmap; Galician and Spanish translations are
  Mindmap's own, never a third party's (a user-supplied reference test had IPIP items in its own
  Spanish wording). **Why**: some research grounding without licence risk, and control over the
  professional, non-invasive tone the user asked for.
- **Vanilla JS, no build** (2026-12): plain HTML, CSS and ES modules served as is by GitHub Pages;
  tooling only for lint and tests, all in Docker. **Why**: a one-page test does not need a framework
  or a bundler, and no runtime dependency means nothing to update or audit in production.
- **Nothing stored, nothing sent** (2026-12): no storage APIs, no third-party origins, no analytics.
  **Why**: a product requirement from the start; reloading forgets everything.

## Gotchas

## Environment

- **Repository**: `cibrandocampo/mindmap`, public (GitHub Pages needs it on the free plan). Site at
  `https://cibrandocampo.github.io/mindmap/` once Pages is enabled with "GitHub Actions" as source.

## Recurring patterns

## Current context

- **Bootstrap** (2026-12): Claude configuration in place, adapted from the `nudge` project. Next: the
  first plan (toolchain, item bank, scoring, chart, three languages).
