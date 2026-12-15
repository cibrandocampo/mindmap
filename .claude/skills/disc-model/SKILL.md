---
name: disc-model
description: The DISC model as Mindmap uses it — the four styles, the chart's axes, how questions are written and translated (Galician, Spanish, English), how answers are scored and placed on the X/Y chart, and the limits of what the result claims. Use whenever questions, translations, scoring, the chart or the result texts change.
---

# DISC model

## The model

DISC comes from William Marston's *Emotions of Normal People* (1928): four behavioural styles on two
axes. The theory is public; commercial instruments built on it (Everything DiSC®, which is a Wiley
trademark, and others) are not. **Mindmap's statements are adapted from the International Personality
Item Pool (IPIP) or written for Mindmap**, and its result texts are its own. The IPIP is in the public
domain: items may be copied, edited and translated for any purpose (https://ipip.ori.org/,
https://ipip.ori.org/newPermission.htm). Translations into Galician and Spanish are Mindmap's own;
translations listed on the IPIP site are not used. Never copy items or texts from a commercial test,
or a third party's selection or translation, and never use the "DiSC" spelling or brand names.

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
- Mapping: `x = (D + I − S − C) / 2` and `y = (D + C − I − S) / 2` with each style in 0…1, both
  axes in −1…1. Agreeing with everything raises all four styles equally and cancels out on the axes.
- **Layout history**: the first version had D top-left, I top-right, S bottom-right, C bottom-left.
  In 2026-12 the chart turned a quarter to the layout above. A rotation keeps both the distance from
  the centre and which styles are neighbours, so every percentage set kept its kind and style(s).
  Shared links stayed valid. A unit test checks this against the old rule.

## Questions

- **Format**: a first-person statement about behaviour, answered on a 1–5 agreement scale
  (1 strongly disagree … 5 strongly agree). One question per screen.
- **Bank** (`site/js/questions.js`): 32 items `q01`–`q32`, 8 per style, 2 of them reversed per style.
  Fixed order in blocks of four, each a different permutation of D-I-S-C: never two consecutive items
  of the same style, never two reversed in a row. Texts live in the language files under the ids.
- **Writing rules**:
  - One idea per statement; no "and"/"or" joining two behaviours.
  - Concrete, everyday behaviour (work, studies, friends, home), not adjectives about oneself.
  - No double negatives; no absolute words ("always", "never") that push everyone to the middle.
  - Neutral in value: no style is the "good" one; every statement must be easy to agree with honestly.
  - Reversed items (agreement lowers the style): 2 per style, marked `reversed: true` in the bank.
    Without them, answering everything high would inflate all four percentages.
- **Translation**: the three versions say the same thing, not word-for-word copies. Galician follows
  the RAG norm and is written as Galician, never as Spanish with changed spelling. The user reviews
  every new or reworded item in the three languages before it is merged.

## Scoring

Pure functions in `site/js/scoring.js`:

- `styleScores(answers)`: each answer gives 1…5 to its style (reversed: `6 − answer`); a style's score
  is the mean of its 8 items normalised to 0…1 (`(mean − 1) / 4`). A missing or invalid answer throws.
- `toPercentages(scores)`: integers 0–100. **Percentages are the source of truth** for the result:
  a fresh result and a shared link (which carries only percentages) go through the same function.
- `resultFromPercentages(p)` → `{ kind, position }`, deciding on integers `xn = D + I − S − C` and
  `yn = D + C − I − S` (floats would miss an exact 0: 60-50-30-20 gives 2.8e-17):
  - `balanced` when `√(x² + y²) < BALANCED_RADIUS` (0.15, exclusive);
  - otherwise `style` by quadrant (D: x<0 y>0, I: x>0 y>0, S: x>0 y<0, C: x<0 y<0);
  - exactly on an axis outside the radius: `between` the two neighbouring styles, in the chart's
    reading order (left before right, top before bottom): C-D, D-I, S-I, C-S.
  `position` is `{ x: xn / 200, y: yn / 200 }`, for the chart.
- Every kind has its own result text (balanced, between, each style): the i18n completeness test and
  the result screen tests cover them (`test-discipline`).

## What the result claims

Mindmap is a self-reflection tool, not a validated psychometric instrument. The result page says so
in plain words in every language, presents styles as tendencies (not types or abilities), and never
suggests using it for hiring or diagnosis.
