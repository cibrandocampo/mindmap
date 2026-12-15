// The quadrant chart. Geometry: score space (x, y in −1…1, from scoring.resultFromPercentages)
// → SVG coordinates inside a square viewBox, leaving room around the plot for the axis labels.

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

// Quarter discs of the mark, in STYLES order: D top-left, I top-right, S bottom-right, C bottom-left.
const MARK_QUADRANTS = [
  ['D', 'M100 100 V8 A92 92 0 0 0 8 100 Z', 56, 56],
  ['I', 'M100 100 H192 A92 92 0 0 0 100 8 Z', 144, 56],
  ['S', 'M100 100 V192 A92 92 0 0 0 192 100 Z', 144, 144],
  ['C', 'M100 100 H8 A92 92 0 0 0 100 192 Z', 56, 144],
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
