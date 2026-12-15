---
name: frontend-patterns
description: Frontend conventions for Mindmap — vanilla HTML, CSS and ES modules with no build, i18n, the visual system, accessibility and the reuse rules. Use when creating or modifying anything in site/.
---

# Frontend patterns

## Stack

- **Vanilla**: semantic HTML, modern CSS, native ES modules (`<script type="module">`). No framework,
  no bundler, no transpiler, no runtime dependency. Baseline Widely available features without
  fallbacks; anything newer follows the `modern-web-guidance` fallback advice.
- **Imports** are relative with the extension (`./scoring.js`); no bare specifiers, no import maps.
- **No inline `<script>`, `<style>` or `style=""` attributes, no `on*=` handlers**: the CSP forbids
  them (`security`). Dynamic positions in the chart are SVG attributes, not inline styles.
- **DOM**: build nodes with `document.createElement` / `textContent` or `<template>`; never
  `innerHTML` with text that comes from the translations.

## Reuse first

Before writing anything new, look for what exists and extend it:

1. **Tokens** — `site/css/tokens.css` (colours, spacing, radii, type scale, motion). Never hardcode a
   value a token covers.
2. **Shared CSS** — `site/css/app.css` (buttons, layout, typography).
3. **Modules** — `site/js/`. A new helper joins the module whose intent it shares.

**1 / 2 / 3 rule**: one occurrence stays local; a second with the same intent is extracted before it
lands; a third is debt that blocks the merge. Don't abstract superficially similar things with
different meanings.

## i18n

- One ES module per language: `site/i18n/gl.js`, `es.js`, `en.js`, each `export default { ui, scale,
  questions, styles, results, notice }` with the same keys in the same order. Questions (by id
  `q01`–`q32`) and result texts live there too (`disc-model`). Not JSON: JSON module imports are
  Baseline 2025 (newly available, not widely until late 2027) and `fetch` would need `connect-src`.
- `site/js/i18n.js`: `LANGS`, `pickLanguage(navigator.languages)` (first `gl`/`es`/`en` primary
  subtag, else `en`), `t(dict, 'dotted.key', vars)` (fills `{name}`; a missing key or value throws),
  `setLanguage(lang)` (sets `<html lang>` and the title, returns the deeply frozen dictionary).
  Lists (`scale`, `strengths`, `watchOuts`) are read from the dictionary directly.
- Every visible string comes from the dictionary, including `aria-label`, `<title>` and the chart's
  accessible description.
- `tests/unit/i18n.test.js` fails if a key is missing, extra, out of order or empty in any language,
  or a placeholder the screens use cannot be filled.
- Galician follows the current RAG norm; Spanish is neutral (peninsular spelling); English is plain
  British or American, consistent within the file. Use gender-neutral wording where the language
  allows it.

## Accessibility (WCAG 2.2 AA, mandatory)

- The 1–5 answer is a real `<fieldset>` + `<legend>` (the question) with five radio inputs, each
  labelled with its number and its meaning ("1 — Strongly disagree"). Keyboard: arrows choose,
  Enter / a Next button advances; focus moves to the new question's legend.
- Progress is announced ("Question 7 of 28") and also shown visually.
- Back is always possible; changing an earlier answer keeps the later ones.
- The chart has a text alternative: the scores and the resulting style in words, not just the point.
  Colour is never the only carrier of meaning (quadrant labels are text).
- Targets ≥ 44×44 px; visible focus; `prefers-reduced-motion` honoured; works at 320 px and 200 % zoom.
- E2E runs axe on the welcome, a question and the result, in every language.

## Visual system

Not designed yet: the first visual plan fills this section (palette, type, layout, light/dark,
quadrant colours) with the `frontend-design` process, and records the tokens in `site/css/tokens.css`.
After that, new screens follow it and are critiqued with screenshots (light, dark, 320 px).

## Required for every frontend change

- [ ] `modern-web-guidance` searched for the UI pattern touched.
- [ ] Texts in all three languages.
- [ ] Keyboard and screen reader path works; axe clean.
- [ ] Unit tests for new logic; E2E updated if the flow changed.
- [ ] Nothing stored, nothing fetched from outside `site/`.
