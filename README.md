# Mindmap

A DISC personality test that runs entirely in your browser. Go through 25 work situations, one at a
time, choose what you would naturally do out of four answers, and see where your style falls on a
two-axis chart: task- or people-focused, introverted or extraverted. The result is about
**communicating with others**: how you act on a good and on a bad
day, and how to talk to each of the four colours.

**Try it: <https://cibrandocampo.github.io/mindmap/>**

![Part of a result: a good and a bad day, then how a red communicates with a yellow](docs/screenshot.png)

- **Four colours**: red (Dominance), yellow (Influence), green (Steadiness) and blue
  (Conscientiousness). For each pair of colours, yours and the other person's: how to communicate,
  their bad day with you, where you clash and what you bring each other.
- **Galician, Spanish and English**, picked from your browser and switchable at any time.
- **Private by design**: no backend, no cookies, no storage, no analytics, no third-party requests.
  Your answers never leave the page, and reloading forgets them.
- **Shareable**: the result link carries only the four percentages (`#r=40-28-12-20`), in the part of
  the address that is never sent to a server. Opening it shows that result, exactly as on finishing
  the test, in the reader's own language. Share copies it to the clipboard.

## How the result is computed

Each situation has one answer per style (Dominance, Influence, Steadiness, Conscientiousness), shown in
varying order. Each style's score is its share of your 25 answers, so the four percentages add up to
100. The point on the chart is (Dominance + Influence − Steadiness − Conscientiousness) across, towards
extraversion, and (Dominance + Conscientiousness − Influence − Steadiness) up, towards task: C and D on
top, S and I below. Its quadrant names your style, and a point near the centre is a balanced profile.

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
