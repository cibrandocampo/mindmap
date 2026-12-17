---
name: disc-model
description: The DISC model as Mindmap uses it — the four styles, the chart's axes, how questions are written and translated (Galician, Spanish, English), how answers are scored and placed on the X/Y chart, and the limits of what the result claims. Use whenever questions, translations, scoring, the chart or the result texts change.
---

# DISC model

## The model

DISC comes from William Marston's *Emotions of Normal People* (1928): four behavioural styles on two
axes. The theory is public; commercial instruments built on it (Everything DiSC®, which is a Wiley
trademark, and others) are not. **Mindmap's situations, answers and result texts are its own.** Never copy
items or texts from a commercial test, or from a project without a licence that allows it, and never use
the "DiSC" spelling or brand names. Ideas and topics may inspire; the wording is ours.

| Style | Gl / Es / En | Energy | Focus |
|---|---|---|---|
| **D** | Dominancia / Dominancia / Dominance | extraversion: fast, assertive | task |
| **I** | Influencia / Influencia / Influence | extraversion: fast, outgoing | people |
| **S** | Estabilidade / Estabilidad / Steadiness | introversion: calm, reserved | people |
| **C** | Conciencia / Conciencia / Conscientiousness | introversion: careful, reserved | task |

## The chart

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

- **X**: introversion (−) ↔ extraversion (+) (named "pace" until 2026-12). **Y**: people-focused (−) ↔ task-focused (+).
- The point's quadrant is the dominant style; its distance from the centre is how marked it is. A
  point near the centre is a balanced profile, and the result says so instead of forcing a label.
- Mapping: `x = D + I − S − C` and `y = D + C − I − S` in percentage points, −100…100 from edge to edge
  (a style chosen every time reaches its corner).
- **Layout history**: the first version had D top-left, I top-right, S bottom-right, C bottom-left.
  In 2026-12 the chart turned a quarter to the layout above. A rotation keeps both the distance from
  the centre and which styles are neighbours, so every percentage set kept its kind and style.
  Later that month the scale doubled, because the percentages came to add up to 100. Shared links still
  open, and two things read differently: one exactly on an axis (once "between two styles") now shows one
  of the two, and one 15 to 30 points from the centre (balanced while the radius was 30) now shows a
  style. A unit test checks this against the old rule.

## Questions

- **Format**: a work situation ending in a short question, and four answers, one per style; you choose one.
  One situation per screen.
- **Bank** (`site/js/questions.js`): 25 situations `q01`–`q25`, each `{ id, order }`. `order` is the order
  its answers are shown in: each style takes each position 6 or 7 times. Texts live in the language files
  as `questions.qNN = { situation, D, I, S, C }`: keyed by style, so a translation cannot move a score.
- **Keep the number odd**: both sums on the axes are then never 0, so the point always falls in a quadrant.
  25 also makes each answer worth exactly 4 %.
- **Writing rules**:
  - Each answer shows what is most typical of its style on both axes: D fast and task, I fast and people,
    S calm and people, C calm and task. The pairs that blur most are S/C (both calm) and D/I (both fast).
  - Concrete behaviour at work, one idea per answer, 55 characters or so at most, similar lengths.
  - No answer is the "right" one: beware of S sounding kinder and D harsher than the rest.
  - The four answers fit the question with the same grammatical form: first person after "What do you do?",
    a noun or "En…" phrase after "What do you focus on?". No final period: they are buttons.
  - No gender for the reader or anyone else ("alguien del equipo", not "un compañero").
- **Translation**: the three versions say the same thing, not word-for-word copies. Galician follows
  the RAG norm and is written as Galician, never as Spanish with changed spelling. The user reviews
  every new or reworded text in the three languages before it is merged.

## Scoring

Pure functions in `site/js/scoring.js`:

- `percentagesOf(answers)`: `{ q01: 'D', … }` → each style's share of the answers, integers that add
  up to 100. A missing or unknown answer throws. **Percentages are the source of truth** for the result: a fresh
  result and its link (which carries only percentages) go through the same function.
- `resultFromPercentages(p)` → `{ kind, position }`, from `xn = D + I − S − C` and `yn = D + C − I − S`:
  - `balanced` when the point is closer than 15 points to the centre (`BALANCED_RADIUS` 0.15);
  - otherwise `style`, by quadrant. A sum of exactly 0, only possible in a link from the first version
    (whose percentages did not add up to 100), counts as positive.
  `position` is `{ x: xn / 100, y: yn / 100 }`, for the chart, which clamps old links that go beyond.
- The highest percentage need not be the result's colour (32-36-0-32 is D): "How is this worked out?" says why.
- Every kind has its own result text (balanced, each style): the i18n completeness test and
  the result screen tests cover them (`test-discipline`).

## What the result claims

Mindmap is a self-reflection tool, not a validated psychometric instrument. The result page says so
in plain words in every language, presents styles as tendencies (not types or abilities), and never
suggests using it for hiring or diagnosis.
