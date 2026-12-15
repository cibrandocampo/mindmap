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

// Quarter discs of the mark, in STYLES order: D top-right, I bottom-right, S bottom-left, C top-left.
const MARK_QUADRANTS = [
  ['D', 'M100 100 H192 A92 92 0 0 0 100 8 Z', 144, 56],
  ['I', 'M100 100 V192 A92 92 0 0 0 192 100 Z', 144, 144],
  ['S', 'M100 100 H8 A92 92 0 0 0 100 192 Z', 56, 144],
  ['C', 'M100 100 V8 A92 92 0 0 0 8 100 Z', 56, 56],
];

/** The decorative four-colour mark: a disc split in the four style quadrants, lettered. */
export function quadrantMark() {
  const root = svg('svg', { viewBox: '0 0 200 200', class: 'mark', 'aria-hidden': 'true' });
  for (const [style, d, x, y] of MARK_QUADRANTS) {
    root.append(svg('path', { d, class: `quadrant fill-${style}` }));
    const letter = svg('text', { x, y });
    letter.textContent = style;
    root.append(letter);
  }
  return root;
}

// Quadrants of the plot, in STYLES order (D top-right, I bottom-right, S bottom-left, C top-left),
// and where each letter sits (its outer corner).
const LEFT = CHART.padding;
const MID = CHART.size / 2;
const HALF = PLOT / 2;
const QUADRANTS = [
  ['D', MID, LEFT, 'end', LEFT + PLOT - 16, LEFT + 34],
  ['I', MID, MID, 'end', LEFT + PLOT - 16, LEFT + PLOT - 16],
  ['S', LEFT, MID, 'start', LEFT + 16, LEFT + PLOT - 16],
  ['C', LEFT, LEFT, 'start', LEFT + 16, LEFT + 34],
];
const VIEW_MARGIN = 14; // room for the point at the plot's edge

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

/**
 * The result chart: a figure with the axis labels around an SVG image of the four quadrants, the
 * balanced zone and the point. `label` is the result in words, for the text alternative.
 */
export function renderChart({ dict, percentages, result, label }) {
  const { axes } = dict.ui.result;
  const view = CHART.padding - VIEW_MARGIN;
  const image = svg('svg', {
    viewBox: `${view} ${view} ${PLOT + 2 * VIEW_MARGIN} ${PLOT + 2 * VIEW_MARGIN}`,
    role: 'img',
    'aria-labelledby': 'chart-title',
    'aria-describedby': 'chart-desc',
  });
  const title = svg('title', { id: 'chart-title' });
  title.textContent = dict.ui.result.chartTitle;
  const desc = svg('desc', { id: 'chart-desc' });
  desc.textContent = t(dict, 'ui.result.chartDesc', { ...percentages, result: label });
  image.append(title, desc);

  for (const [style, x, y, anchor, lx, ly] of QUADRANTS) {
    image.append(svg('rect', { x, y, width: HALF, height: HALF, class: `quadrant fill-${style}` }));
    image.append(text(style, { x: lx, y: ly, 'text-anchor': anchor, class: 'quadrant-letter' }));
  }
  image.append(
    svg('rect', { x: LEFT, y: LEFT, width: PLOT, height: PLOT, class: 'frame' }),
    svg('line', { x1: LEFT, y1: MID, x2: LEFT + PLOT, y2: MID, class: 'axis-line' }),
    svg('line', { x1: MID, y1: LEFT, x2: MID, y2: LEFT + PLOT, class: 'axis-line' }),
    svg('circle', { cx: MID, cy: MID, r: BALANCED_RADIUS * HALF, class: 'balanced-zone' }),
  );
  const { cx, cy } = toSvgPoint(result.position);
  image.append(svg('circle', { cx, cy, r: 10, class: 'point' }));

  const figure = document.createElement('figure');
  figure.className = 'chart';
  figure.append(
    paragraph(axes.task, 'axis axis-top'),
    paragraph(axes.introversion, 'axis axis-left'),
    image,
    paragraph(axes.extraversion, 'axis axis-right'),
    paragraph(axes.people, 'axis axis-bottom'),
  );
  return figure;
}
