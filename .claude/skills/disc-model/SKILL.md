---
name: disc-model
description: The DISC model as Mindmap uses it — the four styles, the chart's axes, how questions are written and translated (Galician, Spanish, English), how answers are scored and placed on the X/Y chart, and the limits of what the result claims. Use whenever questions, translations, scoring, the chart or the result texts change.
---

# DISC model

## The model

DISC comes from William Marston's *Emotions of Normal People* (1928): four behavioural styles on two
axes. The theory is public; commercial instruments built on it (Everything DiSC®, which is a Wiley
trademark, and others) are not. **Mindmap's questions and texts are original**: never copy items or
result texts from a commercial test or from another repository, and never use the "DiSC" spelling or
brand names.

| Style | Gl / Es / En | Pace | Focus |
|---|---|---|---|
| **D** | Dominancia / Dominancia / Dominance | active, fast, assertive | task |
| **I** | Influencia / Influencia / Influence | active, fast, outgoing | people |
| **S** | Estabilidade / Estabilidad / Steadiness | measured, calm, reserved | people |
| **C** | Conciencia / Conciencia / Conscientiousness | measured, careful, reserved | task |

## The chart

```
                active / assertive (+y)
                        │
         D              │              I
   task ────────────────┼──────────────── people
  (−x)                  │                 (+x)
         C              │              S
                        │
              measured / reserved (−y)
```

- **X**: task-oriented (−) ↔ people-oriented (+). **Y**: measured (−) ↔ active (+).
- The point's quadrant is the dominant style; its distance from the centre is how marked it is. A
  point near the centre is a balanced profile, and the result says so instead of forcing a label.
- Starting proposal for the mapping, to be confirmed by the scoring plan: with each style's score
  normalised to 0…1, `x = (I + S − D − C) / 2` and `y = (D + I − S − C) / 2`, both in −1…1.

## Questions

- **Format**: a first-person statement about behaviour, answered on a 1–5 agreement scale
  (1 strongly disagree … 5 strongly agree). One question per screen.
- **Bank**: the same number of items per style; total length decided in the plan (aim: 5–8 minutes).
  Order is fixed or shuffled as the plan decides — never grouped by style.
- **Writing rules**:
  - One idea per statement; no "and"/"or" joining two behaviours.
  - Concrete, everyday behaviour (work, studies, friends, home), not adjectives about oneself.
  - No double negatives; no absolute words ("always", "never") that push everyone to the middle.
  - Neutral in value: no style is the "good" one; every statement must be easy to agree with honestly.
  - Reversed items (agreement lowers the style) only if the plan decides to use them, marked
    explicitly in the bank and handled in scoring.
- **Translation**: the three versions say the same thing, not word-for-word copies. Galician follows
  the RAG norm and is written as Galician, never as Spanish with changed spelling. The user reviews
  every new or reworded item in the three languages before it is merged.

## Scoring

- Each answer gives 1…5 to its style (reversed items: `6 − answer`). A style's score is the mean of
  its items, normalised to 0…1 (`(mean − 1) / 4`).
- Ties and near-centre results have defined texts: tests cover them (`test-discipline`).
- Scoring is a pure module: answers in, scores and coordinates out.

## What the result claims

Mindmap is a self-reflection tool, not a validated psychometric instrument. The result page says so
in plain words in every language, presents styles as tendencies (not types or abilities), and never
suggests using it for hiring or diagnosis.
