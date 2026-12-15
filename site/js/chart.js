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
