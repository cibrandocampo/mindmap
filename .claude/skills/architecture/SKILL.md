---
name: architecture
description: Architecture of Mindmap (a static, client-only DISC test: no backend, no build, nothing stored) and the checks to run before implementing a feature or fix. Use at the start of any feature or fix, before writing code.
---

# Architecture

## The system

```
Browser ──GET──► GitHub Pages (site/, served as is)
   │
   └─ index.html ─► js/main.js (ES module)
         ├─ i18n      picks gl / es / en, renders texts         ◄── i18n/*.json (static)
         ├─ questions the item bank: id, style, reversed?, text per language
         ├─ quiz      one question at a time, answers in memory only
         ├─ scoring   answers → D, I, S, C → (x, y)               pure functions
         └─ chart     SVG quadrant chart with the point
```

- **No backend, no build, no runtime dependency.** The site is plain HTML, CSS and native ES modules.
- **State lives in memory** for the life of the page. Reloading starts over (`CLAUDE.md` §7).
- **Language**: chosen by the user, first guess from `navigator.languages` (gl → es → en fallback);
  not persisted. It may be reflected in the URL (`?lang=gl`) if a plan decides so — a URL is not
  storage.
- **Pure core**: `scoring` and the chart's geometry take data and return data; they never touch the
  DOM, so they are unit-tested directly.
- **Deploy**: GitHub Actions publishes `site/` to Pages on every push to `main` (`ci` skill).

The module names above are the intended split; the first plan settles them, and this map is updated
when it changes.

## Before implementing

1. Read `MEMORY.md` and the skills of the area (`frontend-patterns`, `disc-model`).
2. Does the change keep the invariants? Nothing stored, nothing sent, no third-party origin, all three
   languages, works with no build.
3. Does it belong in an existing module? Prefer extending one to adding a new one.
4. Is the logic pure? Keep it out of the DOM code so it can be tested.
5. Does it change the questions or the scoring? Then `disc-model` applies and the user reviews the
   wording.
