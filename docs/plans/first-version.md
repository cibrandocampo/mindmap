# Mindmap — first version

> **Implemented** (2026-12, branch `feat/first-version`, tasks T001–T009). Deviations from the design
> below:
> - Every request runs against `http://localhost/mindmap/` with `tools` sharing `web`'s network:
>   Chromium upgrades the bare host `web` to HTTPS.
> - Item bank: 17 statements adapted from the IPIP (public domain), 15 written for Mindmap.
> - Chart: axis labels are HTML around the SVG and the quadrants carry letters, with the names in
>   the bars below; at 320 px, labels inside the SVG would be about 10 px.
> - Back is disabled on the first statement; it does not return to the welcome screen.
> - `renderResult` takes one `onRestart` for both "Take it again" and "Take the test".

## Context

Mindmap is a DISC personality test that runs entirely in the browser (see `CLAUDE.md`). The
repository holds only the Claude workflow so far: no site, no toolchain, no CI. This plan delivers
the first usable version: the toolchain, a bank of statements (adapted from the IPIP or written
for Mindmap) in Galician, Spanish and English, the scoring, the X/Y quadrant chart, the result page with a shareable link, and the
deploy to GitHub Pages.

## Decisions confirmed with the user

| Topic | Decision | Why |
|-------|----------|-----|
| Stack | Vanilla HTML, CSS and native ES modules; no framework, no build; all tooling in Docker | A one-page test needs no framework; nothing to build or update in production |
| Answer format | One statement per screen, agreement 1–5 | Easier to translate faithfully and to score than "most / least" word groups |
| Length | 32 statements, 8 per style (D, I, S, C) | ~5–6 minutes: reliable enough without tiring |
| Domain and tone | Everyday life (work, studies, friends, home) but professional: no invasive personal questions | Valid for anyone, comfortable to answer |
| Register | Informal: tú / ti / you; statements in first person | Fits the warm tone |
| Advance | Choosing a value advances automatically after a short pause; Back always available | Fastest flow |
| Result page | Chart, D/I/S/C percentages as bars, dominant style text (description, strengths, watch-outs), a "balanced profile" text near the centre, a short explanation of the four styles, the "not a validated test" notice | Full but readable |
| Welcome page | Short intro: what DISC is, how long it takes, nothing is stored, Start | Sets expectations and the privacy promise |
| Share | The result's URL carries the four percentages in the fragment (`#r=72-45-30-61`, order D-I-S-C); a Share button (native share sheet when available, copy link otherwise); whoever opens the link sees the full result in their own language, marked as shared, with a "Take the test" button | Shareable without storing anything; the fragment never reaches the server, so "nothing sent" holds; scores don't reveal individual answers |
| Visual tone | Warm and approachable, light and dark; refined with screenshots before it is accepted | User preference |
| Item source | Statements adapted from the IPIP (International Personality Item Pool, public domain, English), completed with Mindmap's own to reach 8 per style; Galician and Spanish translations are Mindmap's own. Never copied from a commercial test or a third party's selection or translation | The user left it to Claude: IPIP gives some research grounding and is free to use; own items fill the gaps and keep the professional tone |
| Content review | Claude drafts statements, translations and result texts; the user reviews them in the running site before the PR is ready | User preference |
| Licence | MIT | User choice |

Defaults decided by Claude (stated to the user, not objected to):

- **Fixed question order**, interleaving the styles (D, I, S, C, D, …) with a fixed permutation so the
  pattern is not obvious; reproducible and testable.
- **Reversed items: 2 of the 8 per style** (agreeing lowers the style; scored `6 − answer`). The axis
  formulas already cancel a tendency to agree with everything, but the per-style percentages would
  not: without reversed items, answering everything high inflates all four bars. (The user left this
  to Claude after seeing a reference test that uses them.)
- **Language**: the first of `navigator.languages` whose primary subtag is `gl`, `es` or `en`;
  English if none matches. A selector is always visible; changing language mid-test keeps the answers. No `?lang=` parameter.
- **Leaving mid-test** asks for confirmation (`beforeunload`), since progress cannot be recovered.

## Design

### Screens

```
 Welcome ──Start──► Question 1 … 32 ──last answer──► Result (#r=…)
    ▲                  │ Back / change answer            │ Share · Take it again
    └──────────────────┴─────────────────────────────────┘
 Opening a #r=… link ──► Result (shared mode) ──"Take the test"──► Welcome
```

- **Welcome**: title, two or three sentences about DISC, "32 statements, about 5 minutes", "your
  answers never leave this page", Start.
- **Question**: progress ("7 / 32" and a bar), the statement, five answer buttons labelled with the
  number and its meaning (1 Strongly disagree … 5 Strongly agree), Back. Choosing a value marks it
  and moves on after ~300 ms (instant with `prefers-reduced-motion`). Keys 1–5 answer too. Going back
  shows the previous choice marked; changing it does not discard later answers. Focus moves to the
  new statement.
- **Result**: the chart, the four percentages as bars, the dominant style (name, tagline,
  description, 4 strengths, 3 watch-outs) — or the balanced text, or the "between two styles" text —
  a `<details>` "The four styles" with each style's tagline and description, the notice, Share and
  Take it again. In shared mode a banner says it is a shared result and the main action is "Take the
  test".
- **Header** on every screen: name and language selector (Galego · Español · English).

### Modules (`site/js/`)

| Module | Role | Pure? |
|---|---|---|
| `main.js` | Boot: language, routing between screens from in-memory state and the fragment | no |
| `i18n.js` | Language choice and lookup; sets `<html lang>`, document title | lookup pure |
| `questions.js` | The bank: 32 entries `{ id, style, reversed }` in display order (8 per style, 2 reversed each); texts live in the language files | yes |
| `scoring.js` | answers → per-style 0…1 → percentages → `(x, y)` → result kind (style, between two, balanced) | yes |
| `share.js` | percentages ⇄ fragment (encode, strict parse); Share action (Web Share API, clipboard, manual fallback) | codec pure |
| `chart.js` | geometry (score space → SVG coordinates) and the SVG node with its text alternative | geometry pure |
| `screens/*.js` | welcome, question, result: build DOM with `textContent`, wire events | no |

Language files are ES modules, `site/i18n/{gl,es,en}.js`, each `export default { ui, questions,
styles, results }` with identical keys. ES modules rather than JSON because JSON module imports
are Baseline 2025 (newly available, not widely available until late 2027) and `fetch` would need
`connect-src`.

### Scoring

- Reversed items count `6 − answer`. Each style's score: mean of its 8 answers, normalised `(mean − 1) / 4` → 0…1; shown as a rounded
  percentage.
- `x = (I + S − D − C) / 2` (negative: task-oriented, positive: people-oriented) and
  `y = (D + I − S − C) / 2` (negative: measured, positive: active), both in −1…1.
- **Balanced** when `√(x² + y²) < 0.15`. Otherwise the quadrant gives the style (D: x<0, y>0; I:
  x>0, y>0; S: x>0, y<0; C: x<0, y<0). Exactly on an axis outside the balanced zone → "between"
  the two neighbouring styles (both names, both taglines).
- A shared link is decoded into percentages and goes through the same mapping, so a shared result
  always reads exactly as the original.

### Fragment format

`#r=D-I-S-C`, four integers 0–100 separated by `-`. Anything else (missing parts, out of range, extra
characters) is ignored and the welcome screen shows. When a result is reached, `history.replaceState`
puts the fragment in the address bar, so the result URL itself is shareable and survives a reload;
the answers themselves are never in the URL.

### Visual system

Built with the `frontend-design` process: palette, typography (self-hosted WOFF2 with an OFL licence
in `site/fonts/`, or a system stack if that reads better), spacing, light/dark via
`prefers-color-scheme`, one colour per quadrant used together with its text label. Tokens in
`site/css/tokens.css`; the "Visual system" section of `frontend-patterns` is filled in with them.
Critiqued with screenshots at 320 px and desktop, light and dark, before it is accepted.

### Privacy and security

- CSP as a meta tag: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:;
  font-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'`, plus
  `<meta name="referrer" content="no-referrer">`.
- No storage APIs, no network requests besides the site's own files. E2E guards check it.
- Clipboard only on the user's Share press; Web Share API sends only the URL and a title.

### Development and deploy

- `dev/docker-compose.yml`: `web` (nginx:alpine) serves `site/` read-only **under `/mindmap/`** on
  :18080, the same sub-path GitHub Pages uses, so relative URLs are tested as deployed; `tools`
  (Playwright image) runs npm, ESLint, Prettier, Vitest and Playwright with the repo at `/app`.
- `package.json`: dev dependencies only (ESLint, Prettier, Vitest + jsdom + coverage, Playwright,
  axe-core for Playwright). Coverage thresholds for `site/js/`: 95 % lines, functions, statements;
  90 % branches.
- `.github/workflows/ci.yml` (lint, unit, e2e, audit) and `pages.yml` (deploy `site/` on push to
  `main`). Enabling Pages ("GitHub Actions" source) and branch protection are repository settings
  the user does separately.

## Scope

### Included

Toolchain and dev environment; the site (welcome, 32 questions, result, shared view); the item bank
and every text in gl, es, en; scoring; chart; share; visual system; unit and E2E tests (flow in each
language, accessibility, privacy and CSP guards, shared links); CI and Pages workflows; README with a
screenshot; updates to `frontend-patterns`, `disc-model`, `security`, `dev-workflow`, `ci` and
`MEMORY.md` where this plan changes them.

### Not included

Print / PDF styles, `?lang=` links, secondary style, more than one test length, saving or resuming
progress, analytics of any kind, a custom domain, repository settings (Pages source, branch
protection).

## Affected areas

| Area | Impact |
|------|--------|
| site/js (modules) | All new: the modules above |
| site/css (tokens, styles) | New: `tokens.css`, `app.css`, fonts if chosen |
| site/i18n (gl, es, en) | New: UI strings, 32 statements, style and result texts |
| questions / scoring (`disc-model`) | Bank and formulas as above; the skill is updated (thresholds, "between", fragment) |
| tests/unit, tests/e2e | New suites |
| dev/ Docker, CI, Pages | New compose, configs, two workflows |

## Implementation order

1. **Toolchain**: `package.json`, ESLint, Prettier, Vitest, Playwright configs, `dev/docker-compose.yml`
   (with `/mindmap/`), a minimal `site/index.html` with the CSP, and the E2E privacy and CSP guards
   running against it. The pre-commit hook works.
2. **CI and Pages workflows**.
3. **Scoring** (pure) with its tests.
4. **Share codec** (pure) and **chart geometry** (pure) with tests.
5. **Content**: language files with UI strings, the 32 statements and every result text; the
   completeness test.
6. **Visual system**: tokens, typography, layout, light/dark; `frontend-patterns` updated.
7. **Welcome and question screens**, language selector, leave confirmation.
8. **Result screen**: chart SVG, bars, texts, four-styles explainer, Share, shared mode.
9. **End-to-end and docs**: full flow in each language, accessibility, shared links, 320 px; README,
   skills and `MEMORY.md`.

## Testing strategy

- **Unit (Vitest)**: scoring (all 1s, all 5s, all 3s, each pure style, reversed items, balanced, on
  an axis, rounding); the bank (8 per style, 2 reversed each, no two consecutive of the same style); fragment codec (round trip, every invalid shape rejected); chart geometry (corners,
  centre, clamping); i18n completeness (same keys, no empty string, 32 statements per language,
  every style text present); DOM screens under jsdom where logic lives in them (answer marking, Back
  keeps answers, keyboard 1–5).
- **E2E (Playwright, against `web` at `/mindmap/`)**: the full test in gl, es and en reaching the
  expected style for a known answer set; Back and change an answer; language switch mid-test; shared
  link opens the shared view; invalid fragment shows the welcome; axe with no violations on welcome,
  question and result in each language; no storage written and no request outside the site after a
  full run; no `securitypolicyviolation`; no horizontal scroll at 320 px.
- **Manual (user)**: reading the statements and result texts in the three languages on the running
  site; a look on a real phone; the share sheet on a phone.

## Refuting

- **Code claims**: the repository has no site or toolchain yet (`git ls-files`: only `.claude/`,
  docs, scripts), so every module is new; nothing to contradict.
- **Skills contradicted by this plan, to update in the tasks**: `frontend-patterns` said the answer
  is a `<fieldset>` with radios — radios change selection with the arrow keys, which would trigger
  the auto-advance on every arrow press, so the answers become a labelled group of five buttons
  (`aria-pressed` on the chosen one). It also said `site/i18n/*.json` → now ES modules (JSON module
  imports not Baseline widely available; `fetch` would widen the CSP). `security` lacked `font-src`
  and had `connect-src 'self'` → `'none'`. `architecture` mentioned an optional `?lang=` → dropped. `disc-model` and `MEMORY.md` say the items are all original
  and reversed items optional → IPIP-based plus own, 2 reversed per style.
- **Exact axis test** (found while dividing into tasks): deciding "on an axis" with floats fails
  (percentages 60-50-30-20 give x = 2.8e-17, not 0), so the result kind is decided with integer
  arithmetic on the percentages and only the chart divides.
- **Sub-path**: GitHub Pages serves the site at `/mindmap/`; a root-relative URL (`/js/…`) would
  work locally at `/` and break deployed. The dev server serves under `/mindmap/` so E2E catches it.
- **Clipboard in E2E**: `navigator.clipboard` needs a secure context, and `http://web` inside the
  compose network is not one. The share fallback (a read-only field with the link, selected) covers
  it in the product. For the tests, `tools` shares `web`'s network namespace and reaches the site at
  `http://localhost/mindmap/`, which is a secure context. (Found in T001: Chromium ignores
  `--unsafely-treat-insecure-origin-as-secure` and forces HTTPS for the bare host `web`.)
- **Query string vs fragment**: the user first asked for the query string; it would put results in
  GitHub's server logs, so the fragment was proposed and accepted.
- **Reference test (user-supplied PDF, xpersonalitytest)**: 28 short IPIP statements on a 1–5 scale,
  2 reversed per style, result by highest score with combinations. It changed two defaults: reversed
  items adopted (the bars would otherwise inflate), and IPIP adopted as a public-domain source. Its
  highest-score/combination rule was not adopted: the result follows the chart's quadrant, and a
  secondary style was already out of scope. Its Spanish wording is not reused.
- **Rejected alternatives**: forced choice among four options (the reference repository's format;
  user chose 1–5); per-axis questions (breaks the four-style model and its texts); a framework or
  Vite (no need, adds a build); storing progress to resume (breaks the product invariant); encoding
  the 32 answers in the link (exposes answers, breaks when questions change).
- **Cost**: the smallest design meeting the decisions; the only optional-looking piece is the leave
  confirmation, kept because losing 20 answers to a swipe-back is the likeliest real complaint.

## Risks

- **IPIP licence**: to be confirmed on the IPIP site in the content task before any item is used;
  if it is not public domain as understood, all items are written from scratch.
- **Statement quality**: the item set is not validated as a DISC instrument; results are indicative. Mitigated by the
  notice on the result page and the user's review. Changing items later does not break shared links
  (they hold scores, not answers).
- **Galician quality**: drafted by Claude; the user reviews it as a native speaker.
- **Swipe-back on phones** leaves the page; the `beforeunload` prompt is not shown by every mobile
  browser. Accepted for v1.
- **The result fragment stays in the browser's history** (the browser's own, not the site's
  storage). Accepted: it is what makes the link shareable.
- **Balanced threshold (0.15)** may feel too wide or too narrow once real answers come in; it is a
  single constant, adjusted with its tests.
