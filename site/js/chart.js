// The quadrant chart. Geometry: score space (x, y in −1…1, from scoring.resultFromPercentages)
// → SVG coordinates inside a square viewBox; the drawing (renderChart) and the welcome mark.
import { t } from './i18n.js';
import { BALANCED_RADIUS } from './scoring.js';

export const CHART = Object.freeze({ size: 400, padding: 48 });

const PLOT = CHART.size - 2 * CHART.padding;
const clamp = (v) => Math.min(1, Math.max(-1, v));

/** x −1…1 → left…right; y −1…1 → bottom…top (SVG y grows downward). Out-of-range values clamp. */
export function toSvgPoint({ x, y }) {
  return {
    cx: CHART.padding + ((clamp(x) + 1) / 2) * PLOT,
    cy: CHART.padding + ((1 - clamp(y)) / 2) * PLOT,
  };
}

const SVG_NS = 'http://www.w3.org/2000/svg'; // namespace identifier, not a request

/** An SVG element with attributes. */
export function svg(name, attributes = {}) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

// Quadrants of the plot, in STYLES order (D top-right, I bottom-right, S bottom-left, C top-left),
// and where each letter sits: `inset` from its outer corner; `cap`, the letter's height, moves the
// top letters' baseline down.
const LEFT = CHART.padding;
const MID = CHART.size / 2;
const HALF = PLOT / 2;
const RIGHT = LEFT + PLOT;
const quadrants = ({ inset, cap }) => [
  ['D', MID, LEFT, 'end', RIGHT - inset, LEFT + inset + cap],
  ['I', MID, MID, 'end', RIGHT - inset, RIGHT - inset],
  ['S', LEFT, MID, 'start', LEFT + inset, RIGHT - inset],
  ['C', LEFT, LEFT, 'start', LEFT + inset, LEFT + inset + cap],
];
const CHART_LETTERS = { inset: 16, cap: 18 }; // 28px letters (app.css)
const MARK_LETTERS = { inset: 34, cap: 28 }; // 40px letters, further in: the mark is small
const MARK_OPACITY = { D: 0.7, I: 0.7, S: 0.7, C: 0.7 };
// The image is exactly the plot, clipped by its rounded corners; the result's point sits on a layer of
// its own, so one on the edge is drawn whole (`overflow: visible` in app.css).
const VIEW_BOX = `${LEFT} ${LEFT} ${PLOT} ${PLOT}`;

function text(content, attributes) {
  const node = svg('text', attributes);
  node.textContent = content;
  return node;
}

function paragraph(content, className) {
  const p = document.createElement('p');
  p.className = className;
  p.textContent = content;
  return p;
}

// The more a style weighs in the result, the stronger its quadrant: opacity from FAINT (0 %) to FULL
// (the highest of the four, whatever it is, so an even profile is strong all over).
const FAINT = 0.15;
const FULL = 0.85;
const STRONG = 0.6; // from here on the letter is dark in both themes, to stay readable (app.css)

/** `{ D, I, S, C }` percentages → the opacity of each quadrant. */
export function quadrantOpacity(percentages) {
  const highest = Math.max(...Object.values(percentages)) || 1;
  return Object.fromEntries(
    Object.entries(percentages).map(([style, p]) => [
      style,
      FAINT + (FULL - FAINT) * (p / highest),
    ]),
  );
}

/** The plot both charts share: the four lettered quadrants, the axes, the balanced zone. */
function plot(attributes, letters, opacity) {
  const image = svg('svg', { viewBox: VIEW_BOX, ...attributes });
  for (const [style, x, y, anchor, lx, ly] of quadrants(letters)) {
    const strength = opacity[style];
    const letter = strength >= STRONG ? 'quadrant-letter strong' : 'quadrant-letter';
    image.append(
      svg('rect', {
        x,
        y,
        width: HALF,
        height: HALF,
        class: `quadrant fill-${style}`,
        'fill-opacity': strength,
      }),
      text(style, { x: lx, y: ly, 'text-anchor': anchor, class: letter }),
    );
  }
  image.append(
    svg('line', { x1: LEFT, y1: MID, x2: LEFT + PLOT, y2: MID, class: 'axis-line' }),
    svg('line', { x1: MID, y1: LEFT, x2: MID, y2: LEFT + PLOT, class: 'axis-line' }),
    svg('circle', { cx: MID, cy: MID, r: BALANCED_RADIUS * HALF, class: 'balanced-gap' }),
    svg('circle', { cx: MID, cy: MID, r: BALANCED_RADIUS * HALF, class: 'balanced-zone' }),
  );
  return image;
}

const point = ({ cx, cy }, r = 10) => svg('circle', { cx, cy, r, class: 'point' });

// The welcome mark's walk: one stop in each quadrant, in random order, then back to the centre.
const WALK_MS = 4400; // with the 400 ms delay, under five seconds, so it needs no pause control (WCAG 2.2.2)
const WALK_REACH = 0.6;

/** Score-space stops of the walk, starting and ending at the centre. `random` is 0…1. */
export function walkStops(random = Math.random) {
  const corners = [
    [1, 1],
    [1, -1],
    [-1, -1],
    [-1, 1],
  ];
  for (let i = corners.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [corners[i], corners[j]] = [corners[j], corners[i]];
  }
  const near = () => WALK_REACH * (0.5 + random() / 2);
  return [
    { x: 0, y: 0 },
    ...corners.map(([sx, sy]) => ({ x: sx * near(), y: sy * near() })),
    { x: 0, y: 0 },
  ];
}

/**
 * The welcome mark: the result chart in small, its point taking a short walk through the four
 * quadrants before it settles in the centre. Decorative; still when the reader prefers reduced motion.
 */
export function welcomeMark() {
  const image = plot(
    { class: 'chart-plot mark', 'aria-hidden': 'true' },
    MARK_LETTERS,
    MARK_OPACITY,
  );
  const dot = point(toSvgPoint({ x: 0, y: 0 }), 14);
  image.append(dot);
  if (globalThis.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) {
    const centre = toSvgPoint({ x: 0, y: 0 });
    const keyframes = walkStops().map((stop) => {
      const { cx, cy } = toSvgPoint(stop);
      return { transform: `translate(${cx - centre.cx}px, ${cy - centre.cy}px)` };
    });
    dot.animate(keyframes, { duration: WALK_MS, delay: 400, easing: 'ease-in-out' });
  }
  return image;
}

/**
 * The result chart: a figure with the axis labels inside the edges of an SVG image of the four
 * quadrants and the balanced zone, and the point on a layer above the labels. `label` is the result
 * in words, for the text alternative.
 */
export function renderChart({ dict, percentages, result, label }) {
  const { axes } = dict.ui.result;
  const image = plot(
    {
      class: 'chart-plot',
      role: 'img',
      'aria-labelledby': 'chart-title',
      'aria-describedby': 'chart-desc',
    },
    CHART_LETTERS,
    quadrantOpacity(percentages),
  );
  const title = svg('title', { id: 'chart-title' });
  title.textContent = dict.ui.result.chartTitle;
  const desc = svg('desc', { id: 'chart-desc' });
  desc.textContent = t(dict, 'ui.result.chartDesc', { ...percentages, result: label });
  image.prepend(title, desc);

  const layer = svg('svg', { viewBox: VIEW_BOX, class: 'chart-plot', 'aria-hidden': 'true' });
  layer.append(point(toSvgPoint(result.position)));

  const figure = document.createElement('figure');
  figure.className = 'chart';
  figure.append(
    image,
    paragraph(axes.task, 'axis axis-top'),
    paragraph(axes.introversion, 'axis axis-left'),
    paragraph(axes.extraversion, 'axis axis-right'),
    paragraph(axes.people, 'axis axis-bottom'),
    layer,
  );
  return figure;
}
