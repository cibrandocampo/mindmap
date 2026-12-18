# MEMORY — Mindmap

Project knowledge that the code does not say by itself: traps, decisions, environment quirks and
recurring patterns. Conventions in the `memory-conventions` skill; read this file at the start of
every plan, run, QA, fix and audit. Task ids (T001…) are provenance: the task files in `docs/tasks/`
are local (git-ignored), so a fresh clone does not have them.

## Decisions

- **Answer format** (2026-12-17, replaced 32 statements on a 1–5 scale): 25 work situations, four answers
  each (one per style), choose one. **Why**: the maintainer wanted concrete answers, not a scale; the
  scale had been chosen over a reference test that Claude had described wrongly.
- **25 situations, an odd number** (2026-12-17): the sums on the axes are never 0, so no result falls
  exactly on an axis (with 32, about 10 % would in a simulation), and each answer is worth exactly 4 %.
  That is why the "between two styles" result was removed.
- **Item source** (2026-12-17): the maintainer's own draft of 32 situations, cut and reworded with them to
  fit DISC. Two unlicensed GitHub tests inspired the format; nothing was copied. The IPIP items are gone.
- **Vanilla JS, no build** (2026-12): plain HTML, CSS and ES modules served as is by GitHub Pages;
  tooling only for lint and tests, all in Docker. **Why**: a one-page test does not need a framework
  or a bundler, and no runtime dependency means nothing to update or audit in production.
- **Nothing stored, nothing sent** (2026-12): no storage APIs, no third-party origins, no analytics.
  **Why**: a product requirement from the start; reloading forgets everything.
- **Result geometry** (2026-12-17): `x = D+I−S−C` (extraversion +), `y = D+C−I−S` (task +), in points,
  −100…100; balanced when x² + y² < 15².
- **Balanced radius 15** (2026-12-17, was 30): the maintainer found the circle too large; 10 was also
  considered, but the point would cover it. In a simulation with invented people, 2 to 6 % come out
  balanced instead of 7 to 20 %. **Consequence**: an old link 15 to 30 points from the centre was
  balanced and now shows a style.
  **Old links** (percentages not adding up to 100) still open: a sum of 0 counts as positive, the chart
  clamps and the split bar divides by the sum.
- **Quadrant strength** (2026-12-17): each quadrant's opacity follows its percentage relative to the
  highest, not to 100: an even profile is strong all over instead of dull. The strongest quadrant need
  not be the point's (32-36-0-32: yellow is strongest, the point is in red), same as in the bar.
- **Chart quarter turn** (2026-12, T010): C D on top, S I below (the first version had D I on top).
  A rotation keeps every result's kind and styles, so old share links read the same (except on an axis or 15 to 30 points from the centre); a unit test
  checks the whole 0…100 step-10 grid against the first rule.
- **Colour names** (2026-12): styles are shown as "Red · Dominance" (`ui.styleLabel`), the colours
  people already use for DISC. Strengths/watch-outs gave way to good day / bad day.
- **Pairs from your side** (2026-12): `pairs[you][other]`, 16 including same colour, not symmetric.
  The other person never gets a gendered word in gl/es ("esa persona", verbs).
- **How to communicate with…** (2026-12-16, replaced "Your colour"): you speak from
  your style (balanced: highest %, D I S C order) and pick
  the *other* colour, starting on yours; one pair shown. **Why**: the maintainer found "Your colour"
  unclear. `state.colour` in memory only, kept across a language switch.
- **Welcome walk** (2026-12-16): the mark's point walks for 4.4 s + 0.4 s delay, then rests in the
  centre. **Why**: WCAG 2.2.2 needs a pause control for motion over five seconds.
- **Result link** (2026-12): `#r=D-I-S-C`, the four integer percentages only, one canonical spelling
  (no leading zeros, nothing extra). A fragment, not a query string: browsers never send it to the
  server, so sharing keeps "nothing sent".
- **One result URL** (2026-12-16): opening `#r=…` shows the result exactly as on finishing: whoever
  opens it is that person (no "shared with you" mode). Share only copies the address; on failure it
  says to copy it from the browser bar. **Why**: the maintainer found the shared mode overbuilt; it
  made a reloaded result look different and spoke about someone else as "you" (issue #3).
- **Answers as buttons, not radios** (2026-12): a `role="group"` of four `aria-pressed` buttons.
  **Why**: choosing advances to the next situation; on a radio group, arrow keys change the selection
  and would advance on every press. "How to communicate with…" *is* native radios: choosing only reveals content.
- **Texts as ES modules** (2026-12): `site/i18n/*.js` export objects, not JSON files. **Why**: JSON
  module imports are only newly Baseline (2025) and `fetch` would be a request to keep track of.
- **Back on the first situation** (2026-12): `disabled`, not a way back to the welcome screen: the
  welcome has nothing the test needs, and nothing can be lost by navigating.

## Gotchas

- **Chromium and the bare host `web`**: Chromium upgrades `http://web` to HTTPS (and ignores
  `--unsafely-treat-insecure-origin-as-secure` for storage APIs), so E2E tests failed to connect. The
  `tools` container shares the `web` container's network (`network_mode: service:web`) and tests run
  against `http://localhost/mindmap/`, which is also a secure context (clipboard, caches).
- **`vi.waitFor` returning a value**: it only retries while the callback throws; returning `null`
  resolves at once. Throw until the element exists.
- **Focus on headings**: screens move focus to their `<h1>` (`tabindex="-1"`); after keyboard use
  Chromium draws `:focus-visible` on it, so `h1[tabindex='-1']:focus` has no outline.
- **Stale `web` bind mount**: a checkout that deletes and recreates `site/` (switching branches after
  a merge) leaves nginx serving an empty directory (403/404; every E2E times out). Run
  `docker compose -f dev/docker-compose.yml up -d --force-recreate web`.
- **Pre-commit checks the whole tree**: the hook runs format/lint over unstaged files too; to commit
  one task while another is in progress, `git stash push --keep-index` first.

## Environment

- **Local URL is `/mindmap/`**: the `web` service serves `site/` under `/mindmap/` (host port 18080)
  so relative paths are tested under a sub-path; production is served at the domain root
  (`mindmap.cibran.es`), and only relative URLs work in both places.
- **`HOST_UID` / `HOST_GID`**: the `tools` container runs as the host user (default 1000:1000; CI
  exports the runner's ids) so `node_modules`, reports and screenshots are not root-owned.

- **Repository**: `cibrandocampo/mindmap`, public (GitHub Pages needs it on the free plan). Site at
  `https://mindmap.cibran.es/` (Pages source "GitHub Actions"; custom domain set in Settings → Pages,
  DNS CNAME `mindmap` → `cibrandocampo.github.io`, like `nudge.cibran.es`). `site/CNAME` records it;
  with an Actions deploy the setting is what counts. The old `github.io/mindmap/` URL redirects.

## Recurring patterns

## Current context

- **First version** (2026-12): plan `docs/plans/first-version.md` implemented on
  `feat/first-version` (welcome, 32 statements, result with chart and sharing, three languages, CI
  and the Pages workflow). Pending with the maintainer: wording review in gl/es/en, a look on a real
  phone, enabling Pages ("GitHub Actions" source) and branch protection.
- **Communication result** (2026-12): plan `docs/plans/communication-result.md` on
  `feat/communication-result` (quarter turn, colours, good/bad day, 16 pairs, Your colour; merged as PR #4). Follow-up on `feat/how-computed` (PR #5): How is this
  worked out, axis renamed, chart as wide as the bars (until T020), How to communicate with…, welcome walk. Pending:
  wording review of the new texts in gl/es/en.
- **Work situations** (2026-12): plan `docs/plans/work-situations.md` on `feat/work-situations`: the 25
  situations, percentages that add up to 100, the chart on its whole scale, one split bar. Pending: wording
  review in gl and en, and whether S answers attract too many people.
