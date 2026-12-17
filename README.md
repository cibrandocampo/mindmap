# Mindmap

A DISC personality test that runs entirely in your browser. Go through 25 work situations, choose what
you would naturally do, and see where your style falls on a two-axis chart: task- or people-focused,
introverted or extraverted. The result is about **communicating with others**: how you act on a good
and on a bad day, and how to talk to each of the four colours.

**Try it: <https://cibrandocampo.github.io/mindmap/>**

![A result: Red · Dominance, the four scores in one bar, and the point on the chart](docs/screenshots/result.png)

<p align="center">
  <img src="docs/screenshots/phone-welcome.png" width="250" alt="The welcome screen on a phone, in dark mode">
  <img src="docs/screenshots/phone-question.png" width="250" alt="A work situation with its four answers, on a phone">
  <img src="docs/screenshots/phone-result.png" width="250" alt="A result on a phone, in dark mode">
</p>

## What you get

- **25 real work situations**, not abstract statements: a project running late, a disagreement in the
  team, a new team, work handed in with mistakes. Each has four answers, one per style, shuffled so that the order gives nothing away. One tap
  or one key (1–4) per situation, about seven minutes in all.
- **Your result at a glance**:
  - one bar with your four percentages, from highest to lowest;
  - a chart where your point lands in one of four quadrants, each lit up as strongly as that style
    shows in your answers;
  - a balanced profile when the point falls in the circle at the centre.
- **Four colours**: red (Dominance), yellow (Influence), green (Steadiness) and blue
  (Conscientiousness). For your colour, how you act on a good and on a bad day.
- **How to communicate with each colour**, from your side: what works, their bad day with you, where
  you clash and what you bring each other.

  <img src="docs/screenshots/communication.png" width="600" alt="How a red communicates with a yellow: what works, their bad day with you, where you clash, what you bring each other">

- **Galician, Spanish and English**, picked from your browser and switchable at any time, even in the
  middle of the test.
- **Made for any screen**: phone to desktop, light and dark mode, keyboard and screen readers
  (WCAG 2.2 AA, checked on every change).
- **Private by design**: no backend, no cookies, no storage, no analytics, no third-party requests.
  Your answers never leave the page, and reloading forgets them.
- **Shareable**: the result link carries only the four percentages (`#r=56-12-20-12`), in the part of
  the address that is never sent to a server. Opening it shows that result, exactly as on finishing
  the test, in the reader's own language. Share copies it to the clipboard.

## How the result is computed

Each situation has one answer per style (Dominance, Influence, Steadiness, Conscientiousness), shown in
varying order. Each style's score is its share of your 25 answers, so the four percentages add up to
100. The point on the chart is (Dominance + Influence − Steadiness − Conscientiousness) across, towards
extraversion, and (Dominance + Conscientiousness − Influence − Steadiness) up, towards task: C and D on
top, S and I below. Its quadrant names your style, and a point less than 15 points from the centre is a balanced
profile.

## About the situations

The 25 situations and their answers were written for Mindmap to fit the DISC model, in Galician, Spanish
and English. Mindmap is a tool for self-reflection, **not a validated psychometric test**: styles
describe tendencies, not abilities or types, and should not be used for hiring or diagnosis.

## Run it locally

Everything runs in Docker; nothing is installed on the host.

```sh
docker compose -f dev/docker-compose.yml up -d web        # the site at http://localhost:18080/mindmap/
docker compose -f dev/docker-compose.yml run --rm tools npm ci
docker compose -f dev/docker-compose.yml run --rm tools npm test            # unit tests
docker compose -f dev/docker-compose.yml run --rm tools npx playwright test # end-to-end tests
```

## Development

This project is developed hand in hand with [Claude](https://claude.com/claude-code) (Anthropic's AI,
through Claude Code). Claude writes most of the code, tests and documentation; the maintainer sets the
direction, takes the decisions, reviews the questions and their translations, and reviews and merges
every pull request. Commits do not carry per-commit co-author lines: this section is the attribution
for the whole repository.

Every feature goes through the same process (the workflow is in [CLAUDE.md](CLAUDE.md)):

1. **Brainstorming**: the idea is discussed with the maintainer; open questions are asked, not
   assumed.
2. **Planning**: a plan in `docs/plans/` (design, decisions, scope), split into self-contained tasks
   (local working files, not versioned).
3. **Refuting**: the plan and each task are challenged before any code: assumptions checked against
   the code, alternatives weighed, risks named.
4. **Build**: one task at a time, one commit per task, on one branch per feature.
5. **QA**: an independent QA agent re-runs every check from scratch and returns the task until it
   passes.
6. **CI and deploy**: the pull request goes green in CI, the maintainer merges, and GitHub Pages
   publishes the site.

Everything runs in Docker; nothing is installed on the host. Bugs and improvements found along the
way are tracked as GitHub issues.
