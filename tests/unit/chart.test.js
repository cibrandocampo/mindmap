import { describe, expect, it } from 'vitest';
import { CHART, toSvgPoint } from '../../site/js/chart.js';

const { size, padding } = CHART;

describe('toSvgPoint', () => {
  it('puts the centre of score space at the centre of the plot', () => {
    expect(toSvgPoint({ x: 0, y: 0 })).toEqual({ cx: size / 2, cy: size / 2 });
  });

  it('puts (−1, 1) — task, active — at the top-left corner of the plot', () => {
    expect(toSvgPoint({ x: -1, y: 1 })).toEqual({ cx: padding, cy: padding });
  });

  it('puts (1, −1) — people, measured — at the bottom-right corner of the plot', () => {
    expect(toSvgPoint({ x: 1, y: -1 })).toEqual({ cx: size - padding, cy: size - padding });
  });

  it('clamps values outside −1…1 to the edge of the plot', () => {
    expect(toSvgPoint({ x: 1.5, y: -3 })).toEqual({ cx: size - padding, cy: size - padding });
  });
});
