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

- One ES module per language: `site/i18n/gl.js`, `es.js`, `en.js`, each `export default { ui,
  questions, styles, results, pairs, notice }` with the same keys in the same order. Questions (by id
  `q01`–`q25`, each `{ situation, D, I, S, C }`) and result texts live there too
  (`disc-model`). Not JSON: JSON module imports are
  Baseline 2025 (newly available, not widely until late 2027) and `fetch` would need `connect-src`.
- `site/js/i18n.js`: `LANGS`, `pickLanguage(navigator.languages)` (first `gl`/`es`/`en` primary
  subtag, else `en`), `t(dict, 'dotted.key', vars)` (fills `{name}`; a missing key or value throws),
  `setLanguage(lang)` (sets `<html lang>` and the title, returns the deeply frozen dictionary).
  Lists (`goodDay`, `badDay`, `pairs.X.Y.communicate`) are read from the dictionary
  directly. Styles are shown as `ui.styleLabel` ("Red · Dominance"), never the bare name,
  except in the score list, where the dot already gives the colour.
- Every visible string comes from the dictionary, including `aria-label`, `<title>` and the chart's
  accessible description.
- `tests/unit/i18n.test.js` fails if a key is missing, extra, out of order or empty in any language,
  or a placeholder the screens use cannot be filled.
- Galician follows the current RAG norm; Spanish is neutral (peninsular spelling); English is plain
  British or American, consistent within the file. Use gender-neutral wording where the language
  allows it.

## Accessibility (WCAG 2.2 AA, mandatory)

- The answers are a `role="group"` (`.answers`) labelled by the situation (the screen's `<h1>`) with four
  `<button type="button">` in the order the bank gives, each showing its number and its text,
  `aria-pressed="true"` on the current answer. Numbers, not letters: "C" and "D" would read as styles. Not
  radio inputs: here choosing *is* the action (it advances), and arrow keys on a radio group change the
  selection, which would advance on every arrow press. Keys `1`–`4` answer anywhere on the screen; focus
  moves to the new situation's heading.
- **Buttons or radios**: `aria-pressed` buttons where choosing *advances* (the answers);
  native radios in a `<fieldset>` where choosing only *reveals* content ("How to communicate
  with…": the fieldset is named by the section's h2 through `aria-labelledby`; `.colours` chips in an
  equal-width grid, radio visible with `accent-color`, checked state = dot + ink border + bold, a
  decorative `.swatch`). Changing it replaces only the content it controls, so focus stays.
- **Pair**: one `.pair` block for the picked colour, seen from your own (`defaultColour()`), with h3
  part headings.
- **Share** copies the result's address to the clipboard and says so in a `role="status"` line; if
  the copy fails, the same line says to copy the address from the browser bar. No share sheet.
- **Scores**: above the chart, one bar split into the four colours (`.split-bar`, decoration, parts in
  proportion to their sum, highest first, each with its percentage if it fits); under the chart, a list in the same order with each
  style's `.swatch`, name and percentage, which carries the information.
- Progress: a native `<progress>` named "Situation 7 of 25" plus the visible "7 / 25" (hidden from
  assistive tech, the bar already says it). Never focus the `<progress>`.
- Back works from every situation but the first (where it is `disabled`); changing an earlier
  answer keeps the later ones, and navigation never drops an answer.
- The chart has a text alternative: the scores and the resulting style in words, not just the point.
  Colour is never the only carrier of meaning (quadrant labels are text).
- Targets ≥ 44×44 px; visible focus; `prefers-reduced-motion` honoured; works at 320 px and 200 % zoom.
- E2E runs axe on the welcome, a question and the result, in every language.

## Visual system

Concept: "a map of how you act". The **four-colour quadrant mark** (`welcomeMark()` in `chart.js`:
C top-left, D top-right, S bottom-left, I bottom-right) is the one bold element: the result chart in
small, its four colours equally strong, its point taking a walk through the four quadrants (under five seconds, so no
pause control; still under reduced motion) before settling in the centre. Centred above the welcome's left-aligned text, it opens the welcome screen
and becomes the result chart, centred, at most 26rem wide so that it does not fill the screen, axis labels
inside its edges. Chart and split bar share one look: rounded corners, no frame, and gaps in the page
colour between the colours. In the result chart each quadrant is as strong as its style's percentage,
relative to the highest (`quadrantOpacity()`); letters turn dark on the strong ones. The logo in the header is
the same mark as an icon (`favicon.svg`, also the tab's) beside the name; it leads to the welcome screen
without a reload (`goHome()` in `main.js`), and asks first if a test is half answered. Everything else is quiet: cool neutral page, ink text, no cards,
gradients, shadows or eyebrow labels.

- **Tokens** (`site/css/tokens.css`, light by default, dark through `@media (prefers-color-scheme:
  dark)` on `:root`; `light-dark()` is not used, it is only newly available):
  `--c-bg`, `--c-surface`, `--c-ink`, `--c-muted` (≥ 4.5:1 on bg), `--c-line` (control borders,
  ≥ 3:1), `--c-d` coral, `--c-i` sunflower, `--c-s` sea green, `--c-c` atlantic blue (the familiar
  DISC red/yellow/green/blue, muted), `--c-on-style` (dark text on a style colour, both schemes);
  `--font`, `--text-body` 1.125rem, `--text-small`, `--text-statement`, `--text-title` (clamp, max
  ≤ 2.5× min); `--space-1`…`--space-6`; `--radius`; `--measure` 38rem; `--target` 2.75rem (44 px);
  `--focus-ring`; `--duration`.
- **Type**: Atkinson Hyperlegible Next (variable, OFL), self-hosted in `site/fonts/` with `OFL.txt`,
  copied from the `@fontsource-variable/atkinson-hyperlegible-next` dev dependency by `npm run fonts`
  (re-run after updating it). One family; hierarchy by size and weight (760 for titles).
- **Layout**: one left-aligned column, `--measure` wide, centred; header on one line, the logo and the
  language toggles, which show codes (GL ES EN) below 30rem; each keeps its full name, after the code,
  for assistive tech.
- **Shared classes** (`site/css/app.css`): `.stack` (vertical rhythm), `.button` (ink fill) and
  `.button.secondary` (outline), `.language` toggles, `.mark`, `.fill-D/I/S/C`, `.visually-hidden`.
- **Colour is never alone**: style colours always come with the letter or the name.
- **Language selector**: three buttons in a labelled group, `aria-pressed` on the current one, each
  name in its own language with its `lang` attribute; updated in place so focus stays.
- New screens follow this system and are critiqued with screenshots (light, dark, 320 px).

## Required for every frontend change

- [ ] `modern-web-guidance` searched for the UI pattern touched.
- [ ] Texts in all three languages.
- [ ] Keyboard and screen reader path works; axe clean.
- [ ] Unit tests for new logic; E2E updated if the flow changed.
- [ ] Nothing stored, nothing fetched from outside `site/`.
