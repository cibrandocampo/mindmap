# Mindmap — a result about communicating with the other colours

> **Implemented** (2026-12-15) on `feat/communication-result`, tasks T010–T014. Deviations: the own
> result keeps "Your style" with the description before the good/bad day; the shared empty state
> repeats "Take the test" beside the prompt; the shared view still addresses the reader as if the
> result were theirs (pre-existing, issue #3). Added after the PR opened, at the maintainer's request:
> the "How is this worked out?" disclosure under the scores (T015).

## Context

The first version (`docs/plans/first-version.md`, live at `https://cibrandocampo.github.io/mindmap/`)
tells people which DISC style they lean to, with strengths and watch-outs. The maintainer wants the
point of the test to be **learning to communicate with others**: how I am on a good and on a bad
day, and how to talk to each of the other styles. They want this both for your own result and for a
result someone shares with you. They also want the chart laid out with C and D on top and S and I
below, and the styles named by the colours people already use for DISC (red, yellow, green, blue).

## Decisions confirmed with the user

| Topic | Decision | Why |
|-------|----------|-----|
| Chart layout | C top-left, D top-right, S bottom-left, I bottom-right | The maintainer's preferred map: task on top, people below, introversion left, extraversion right (the axis was "measured / active pace" until T015) |
| Style names | Colour and DISC name together: "Rojo · Dominancia", "Vermello · Dominancia", "Red · Dominance" | "Talk to a red like this" reads naturally; the DISC term is kept for context |
| Colours | D red, I yellow, S green, C blue | The usual DISC colour convention; the palette already follows it |
| Good day / bad day | Each style gets "on a good day" and "on a bad day" texts, which **replace** strengths and watch-outs | Says the same thing in terms of behaviour, without repeating it |
| Communication advice | Per **pair** (my colour × the other's colour), 16 pairs including the same colour | Advice from the point of view of the reader; two reds or two greens have their own friction |
| Pair content | Four parts: how to communicate with them, how they are with you on a bad day (and what to do), where you clash, what you bring each other | Chosen by the user (all four) |
| Whose colour | A "Your colour" selector with the four colours; on your own result it starts on your style, on a shared result it starts empty ("pick your colour or take the test") | The page cannot know the reader's colour on a shared link, or a single colour for balanced and between profiles |
| Shared result | Leads with "how to communicate with this person", then the rest | Gives a shared link a practical use |
| Privacy | The selected colour lives in memory only: not in the URL, not stored | `CLAUDE.md` §7 |
| Default colour | Your own result starts on the result's style; between and balanced start on the highest percentage | Consistent with the heading ("you are red" never defaults to yellow); confirmed on approval |
| Horizontal axis name | "Introversión / Extroversión" (gl, es), "Introversion / Extraversion" (en), replacing "measured / active pace" | Clearer, and the name the four-colour convention uses; nouns keep it gender-neutral (T015) |
| Chart width | The chart spans the column, like the bars | A narrower chart above full-width bars looked off (T015) |
| How it is worked out | A "How is this worked out?" disclosure under the scores: the rule in words, then the reader's own numbers on each axis ("Across: (Red 60 + Yellow 65) − (Green 0 + Blue 10) = +115 → Extraversion") and the result | The percentages measure each style on its own while the chart combines all four, so the highest percentage need not be the result's colour; asked after the PR opened (T015) |

## Design

### Chart: a quarter turn

The result kinds do not change. The new position is the old one turned 90°: `x_new = y_old` and
`y_new = −x_old`. A rotation keeps both the distance from the centre and which styles are
neighbours, so:

- every percentage combination keeps its kind: the same style, the same "between" pair or balanced;
- shared links already out there (`#r=D-I-S-C`, percentages only) open the same result, in the new
  layout;
- the balanced radius (0.15) and the "exactly on an axis → between" rule stay as they are.

```
                 task-focused (+y)
                        │
         C              │              D
  introversion ─────────┼───────── extraversion
  (−x)                  │                 (+x)
         S              │              I
                        │
                people-focused (−y)
```

- `scoring.resultFromPercentages` decides on the integers `xn = D + I − S − C` (extraversion +) and
  `yn = D + C − I − S` (task +). Quadrants: `(+,+)` D, `(−,+)` C, `(−,−)` S, `(+,−)` I.
- On an axis: `xn = 0` gives C–D when `yn > 0`, else S–I; `yn = 0` gives D–I when `xn > 0`, else C–S.
  Pairs are listed in reading order of the chart: left before right, top before bottom.
- Chart (`chart.js`): quadrant rectangles and letters move; the axis labels become task (top),
  people (bottom), introversion (left), extraversion (right). The welcome mark turns the same way.
- `toSvgPoint` and the share codec do not change.

### Texts (`site/i18n/{gl,es,en}.js`)

- `styles.X` = `{ colour, name, tagline, description, goodDay[3], badDay[3] }`. `strengths` and
  `watchOuts` go. `goodDay` and `badDay` are three short behaviours each ("Decides quickly and gets
  things moving").
- `ui.styleLabel: '{colour} · {name}'` is used wherever a style is named (headings, bars, the four
  styles, the selector, pair headings), so each language orders it naturally.
- `pairs.X.Y` for every X, Y in D, I, S, C (16), where X is **you** and Y is **the other**:
  `{ communicate[3], theirBadDay, clash, complement }`. `communicate` holds three short tips
  ("Get to the point", "Bring options, not problems").
- New UI strings: section headings (good day, bad day, communicating with the others, with this
  person), the selector's label and its empty-state prompt, the pair part headings.
- The welcome intro is reworded to name the colours and the communication goal.
- Volume: about 16 × 6 + 4 × 7 new texts per language. All three languages are written in this plan's
  run, and **the user reviews them on the running site before the PR is ready**, as in the first
  version.

### Result screen

Own result:

```
h1  Rojo · Dominancia                 (or "Entre …", or the balanced title)
    tagline(s) / balanced text
    chart
h2  Tus puntuaciones                  bars with colour · name
h2  En un día bueno / En un día malo  (your style; both styles when between; none when balanced)
h2  Cómo comunicarte con los demás
    Tu color: (●Rojo) (Amarillo) (Verde) (Azul)
    ▸ Con un rojo      communicate · their bad day · clash · complement
    ▸ Con un amarillo  …
    ▸ Con un verde     …
    ▸ Con un azul      …
    actions (Compartir, Hacer de nuevo)
    ▸ Los cuatro colores
    notice
```

Shared result: the banner with "Take the test", h1, tagline, then **"How to communicate with this
person"**: the selector (empty until chosen) and, once a colour is picked, the blocks for that colour
with the shared person's style (two blocks for a between result, all four for balanced). Then the
chart, the scores, their good and bad day, the four colours and the notice.

- **Selector**: a `<fieldset>` + `<legend>` ("Your colour") with four native radio inputs styled as
  chips. Native radios fit here: choosing only reveals content and nothing advances, so arrow keys
  moving the selection is the expected behaviour. This does not contradict the answer buttons rule
  in `frontend-patterns`, which only applies where choosing advances.
- **Default colour**: your own result starts on your style. For a between result it starts on the
  higher of the two percentages, the first in reading order on a tie. For a balanced result it
  starts on the highest percentage, in STYLES order on a tie. A shared result starts empty.
- The choice lives in `main.js` state for the page's life, so a language switch keeps it. It is not
  in the URL and not stored.
- Pair blocks are `<details>` ("With a red"). The first one is open on your own result, and the
  selected block is open on a shared one. Their content stays findable with the browser's
  find-in-page.
- Changing the colour updates the blocks in place, and focus stays on the radio.

### Unchanged

The question bank, the scoring of answers into percentages, the share link format, the
privacy and CSP rules, and the language detection.

## Scope

### Included

- Rotated chart, axis labels and welcome mark; `resultFromPercentages` on the new axes.
- Colour names; good day and bad day per style; 16 pair blocks in gl, es and en.
- The "Your colour" selector; the shared view leading with communication.
- Tests, `disc-model` (chart and result content), `frontend-patterns` (selector, pair blocks),
  MEMORY.md, README (screenshot and the "how the result is computed" lines).

### Not included

- Changing the statements, their scoring or the share link format.
- Saving the chosen colour anywhere or putting it in the link.
- A comparison of two people's results side by side (a link carries one result).
- Printing or exporting the result.

## Affected areas

| Area | Impact |
|------|--------|
| site/js (modules) | `scoring.js` (axes, quadrants, between pairs), `chart.js` (quadrants, letters, axis labels, mark), `screens/result.js` (new sections, selector, pair blocks, shared order), `main.js` (selected colour in state), `screens/welcome.js` unchanged |
| site/css | chips for the selector, pair blocks, good and bad day; nothing new in the tokens |
| site/i18n (gl, es, en) | `styles` reshaped, `pairs` added, new UI strings, welcome intro reworded |
| questions / scoring (`disc-model`) | Chart section rewritten; result content documented; questions untouched |
| tests/unit | scoring positions and between pairs, mark and chart order, i18n shape (16 pairs × parts, non-empty, same keys), result screen sections, selector behaviour |
| tests/e2e | point side for `#r=90-60-10-20` (D is now top-right), selector on own and shared results, language switch keeps the colour, axe and 320 px with blocks open |
| dev/ Docker, CI, Pages | none |

## Implementation order

1. **Rotation**: `scoring.js` axes and between pairs, chart quadrants and labels, the welcome mark,
   their tests, the `disc-model` chart section.
2. **Content**: reshape `styles` (colour, goodDay, badDay; remove strengths and watchOuts), add
   `pairs` and the new UI strings in gl, es and en, plus the i18n shape tests. Written to the
   `disc-model` rules (neutral in value, nothing invasive, informal register, gender-neutral).
3. **Result screen**: colour labels, good and bad day, the selector and pair blocks, the shared
   order, state in `main.js`, CSS, unit tests, screenshot critique.
4. **E2E and docs**: update the result and matrix specs, README screenshot and text, MEMORY.md,
   skills.

## Testing strategy

- **Unit**:
  - geometry: the quadrant of each pure style; each half-axis gives the right between pair; the
    balanced radius is unchanged; a property check over many percentage sets that the kind matches
    the first version's rule and the position is the old one turned;
  - mark and chart: the quadrant order;
  - i18n: 16 pairs × 4 parts, non-empty and in the same shape in the three languages;
  - result screen: each kind's sections; the selector's default; a shared result starts empty and
    shows the right blocks once a colour is picked; dictionary text never parsed as HTML.
- **E2E**:
  - the full test in the three languages still gives the expected headings;
  - the point for `#r=90-60-10-20` is top-right;
  - the selector works by keyboard;
  - a language switch keeps the chosen colour;
  - a shared link leads with communication;
  - axe in light and dark with the blocks open; no sideways scroll at 320 and 640 px;
  - the privacy guards.
- **Manual (NEEDS USER)**: the wording of every new text in gl, es and en (about 120 per language)
  on the running site; a look on a phone, where the page is now longer.

## Refuting

- **Rotation keeps the results.** `resultFromPercentages` (`site/js/scoring.js:41-53`) uses
  `xn = I+S−D−C` and `yn = D+I−S−C`. The new `xn = D+I−S−C` is the old `yn`, and the new
  `yn = D+C−I−S` is minus the old `xn`. That is a 90° turn, so `xn² + yn²` is the same (balanced is
  unchanged) and the signs map one-to-one onto the quadrants (the same style). People's earlier
  results and shared links stay valid. A unit property test pins this.
- **Simpler alternative rejected: rotate only in the drawing** (`toSvgPoint`, `site/js/chart.js`),
  keeping scoring as it is. It saves little and leaves `position` describing axes the user never
  sees. The `disc-model` skill documents the axes, so they should mean what the chart shows.
- **Where styles are named today**:
  - the result heading (`result.js`, `resultTitle`);
  - the bars and the four styles (`result.js`);
  - the chart description (`chartDesc`, `{result}`);
  - the E2E specs, by `dict.styles.X.name`.

  All of them move to `ui.styleLabel` or keep `name` deliberately. The headings change, so the
  matrix spec's expected headings change with them.
- **Tests that pin the old layout**:
  - `tests/e2e/result.spec.js:57-58` (the point is top-left for D);
  - `tests/unit/chart.test.js` and `chart-render.test.js` (quadrant order);
  - `tests/unit/i18n.test.js:45-50` (strengths and watch-outs);
  - `tests/unit/scoring.test.js` (positions and between pairs).

  All are in this plan's scope.
- **Radios vs buttons**: the first version chose buttons for the answers because choosing advances.
  For the colour selector nothing advances, so native radios are the simpler and more correct control.
  The `frontend-patterns` rule is reworded to say when each applies.
- **Default colour**: "the highest percentage" was proposed in the brainstorm. For a style result
  the quadrant style can differ from the highest percentage (for example D 60, I 65, S 0, C 10: on the new axes
  xn = 115 and yn = 5, so D's quadrant, with I the highest). Then the page would say "you are red"
  and default the advice to yellow. So the default is **your result's style**, and the highest
  percentage is used only for between and balanced results. Confirmed with the user on approval.
- **Privacy**: no new API; the selection stays in memory; nothing new is fetched (the dictionaries
  are already static modules).
- **Length on a phone**: four pair blocks of about six lines each would make the page very long, so
  they are `<details>`, with only the first one open.

## Risks

- **Content volume and tone**: the pair texts are where "advice" can slide into stereotypes or value
  judgements ("reds are rude"). Each text describes behaviour and a practical response, never a
  verdict, and the user reviews all of it.
- **Colour words**: "red" and "yellow" carry other meanings in some contexts. Pairing each with its
  DISC name and keeping colour paired with text (never colour alone) limits confusion.
- **Contrast**: the selector chips must reach 3:1 against the page in light and dark, and the
  selected state must not rely on colour alone (a check mark or bold text plus a border).

## After review (2026-12-16)

Changed on the maintainer's review in the browser, on `feat/how-computed`:

- "Your colour" gave way to **"How to communicate with…"**: on your own result you pick the other
  person's colour (it starts on yours) and see that one pair, spoken from your own colour
  (`defaultColour`). The selector was unclear, and the four open blocks made the page long.
- The **shared view drops the communication section**: it cannot know the reader's colour, and
  leading with it made a shared link look different from the result its sender saw.
- The **chart's frame spans the column** like the bars; the axis labels sit inside the plot's edges
  and the point is drawn on a layer above them.
- The **welcome mark** is the result chart in small, its point walking through the four quadrants for
  under five seconds before it rests in the centre (still under reduced motion).
