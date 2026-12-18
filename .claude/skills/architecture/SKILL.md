---
name: architecture
description: Architecture of Mindmap (a static, client-only DISC test: no backend, no build, nothing stored) and the checks to run before implementing a feature or fix. Use at the start of any feature or fix, before writing code.
---

# Architecture

## The system

```
Browser ──GET──► GitHub Pages at mindmap.cibran.es (site/, served as is)
   │
   └─ index.html ─► js/main.js        boot, routing (welcome / question / result, #r= links)
         ├─ i18n.js             picks gl / es / en, t() lookups   ◄── i18n/{gl,es,en}.js (ES modules)
         ├─ language-picker.js  the three toggles in the header
         ├─ questions.js        the bank: id, order of the answers (texts live in i18n)
         ├─ quiz.js             the test in progress, answers in memory only
         ├─ scoring.js          answers → D, I, S, C % → kind + position     pure
         ├─ share.js            #r=D-I-S-C codec (pure) + copyLink (clipboard)
         ├─ chart.js            geometry (pure) + the result chart and the welcome mark (SVG)
         └─ screens/            welcome.js, question.js, result.js: render(root, dict, …) → { focus, dispose? }
```

- **No backend, no build, no runtime dependency.** The site is plain HTML, CSS and native ES modules.
- **State lives in memory** for the life of the page. Reloading starts over (`CLAUDE.md` §7).
  `main.js` holds the language, the quiz and `state.colour` (the colour picked in "How to communicate
  with…": `defaultColour()` whenever a result is shown, kept across a language switch).
- **Language**: first guess from `navigator.languages` (the first `gl`, `es` or `en`; English if
  none), then the selector. Not persisted and not in the URL.
- **Result link**: finishing writes `#r=D-I-S-C` with `history.replaceState`; a valid fragment on
  load or `hashchange` opens that result exactly as on finishing (one result URL: whoever opens it is
  that person); anything else in the fragment is cleared. The fragment is never sent to a server.
- **Screens** build their DOM with `createElement`/`textContent` (never `innerHTML`), replace the
  content of `#app`, and return `focus()` (main calls it on navigation, not on a language switch) and,
  when they listen outside their root or hold a timer, `dispose()`.
- **Pure core**: `scoring`, the share codec and the chart's geometry take data and return data; they
  never touch the DOM, so they are unit-tested directly.
- **Deploy**: GitHub Actions publishes `site/` to Pages on every push to `main` (`ci` skill).

## Before implementing

1. Read `MEMORY.md` and the skills of the area (`frontend-patterns`, `disc-model`).
2. Does the change keep the invariants? Nothing stored, nothing sent, no third-party origin, all three
   languages, works with no build.
3. Does it belong in an existing module? Prefer extending one to adding a new one.
4. Is the logic pure? Keep it out of the DOM code so it can be tested.
5. Does it change the questions or the scoring? Then `disc-model` applies and the user reviews the
   wording.
