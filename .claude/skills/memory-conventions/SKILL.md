---
name: memory-conventions
description: How to use MEMORY.md — what to record, how to structure it, and when to update it. Use whenever writing to or reading from MEMORY.md.
---

# Memory conventions

## Two memory systems — use the right one

| | `MEMORY.md` (project) | Auto-memory (harness) |
|---|---|---|
| **Lives in** | Repository root, committed | `~/.claude/projects/.../memory/` |
| **Scope** | Project knowledge | User preferences |
| **Who sees it** | Anyone working on this repo | Only the current user |
| **Contains** | Gotchas, decisions, environment quirks, recurring patterns | Feedback, workflow preferences, personal context |

**Rule**: knowledge about the project (technical, product, environment) goes in `MEMORY.md`; how the
user works or what they prefer goes in the auto-memory. The repository is **public**: no private
details, no open security findings.

`MEMORY.md` captures what is **not derivable from reading the code**, so it is not re-learned.

## Record

- **Gotchas**: things that look one way and behave another, and how to avoid them.
- **Non-obvious decisions**: product or technical choices a future reader would question (why a
  question was reworded, why a scoring formula, why no build step), with the reason and the date.
- **Environment quirks**: Docker, GitHub Pages, browsers.
- **Recurring patterns**: "when adding a question, also update X and Y".
- **Current context**: phase, priorities, constraints that shape the work.

## Do not record

- What the code, `git log`, `CLAUDE.md` or a skill already say.
- Temporary task state (it belongs in the task file).
- User preferences (auto-memory).

## Structure

```markdown
# MEMORY — Mindmap

## Decisions
- **<Decision>**: what was decided. **Why**: the constraint or reasoning. **Date**: YYYY-MM.

## Gotchas
- **<Area>**: the trap and how to avoid it.

## Environment
- **<Topic>**: the quirk and its explanation.

## Recurring patterns
- **<Pattern>**: when and how.

## Current context
- **<Topic>**: status or constraint that affects ongoing work.
```

A good entry says *why* something is surprising and *how to handle it*; a bad one restates the code.
One paragraph at most: longer knowledge belongs in a skill.

## When

- **Update**: right after a gotcha bites, after a deliberate decision, after the third repetition of
  a pattern.
- **Read**: at the start of every `/dev-1-plan`, `/dev-3-run`, `/dev-4-qa`, `/fix` and `/audit`.
- **Clean**: remove entries that are no longer true; rewrite a superseded entry instead of appending
  a correction.
