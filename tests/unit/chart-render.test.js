// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import en from '../../site/i18n/en.js';
import { renderChart, toSvgPoint } from '../../site/js/chart.js';
import { resultFromPercentages } from '../../site/js/scoring.js';

const PERCENTAGES = { D: 90, I: 60, S: 10, C: 20 };

function render(percentages = PERCENTAGES) {
  const result = resultFromPercentages(percentages);
  const figure = renderChart({ dict: en, percentages, result, label: 'Dominance' });
  return { figure, image: figure.querySelector('svg'), result };
}

describe('renderChart', () => {
  it('is an image named by its title and described by its desc', () => {
    const { image } = render();
    expect(image.getAttribute('role')).toBe('img');
    const title = image.querySelector(`#${image.getAttribute('aria-labelledby')}`);
    const desc = image.querySelector(`#${image.getAttribute('aria-describedby')}`);
    expect(title.tagName).toBe('title');
    expect(title.textContent).toBe(en.ui.result.chartTitle);
    expect(desc.tagName).toBe('desc');
    expect(desc.textContent).toBe(
      'Dominance 90%, Influence 60%, Steadiness 10%, Conscientiousness 20%. Result: Dominance.',
    );
  });

  it('places the point at the geometry of the result', () => {
    const { image, result } = render();
    const point = image.querySelector('.point');
    const { cx, cy } = toSvgPoint(result.position);
    expect([+point.getAttribute('cx'), +point.getAttribute('cy')]).toEqual([cx, cy]);
  });

  it('draws the four quadrants, lettered D, I, S, C', () => {
    const { image } = render();
    expect([...image.querySelectorAll('.quadrant')].map((q) => q.getAttribute('class'))).toEqual([
      'quadrant fill-D',
      'quadrant fill-I',
      'quadrant fill-S',
      'quadrant fill-C',
    ]);
    expect([...image.querySelectorAll('.quadrant-letter')].map((l) => l.textContent)).toEqual([
      'D',
      'I',
      'S',
      'C',
    ]);
  });

  it('draws the balanced zone at the centre with the balanced radius', () => {
    const { image } = render();
    const zone = image.querySelector('.balanced-zone');
    const centre = toSvgPoint({ x: 0, y: 0 });
    const edge = toSvgPoint({ x: 0.15, y: 0 });
    expect(+zone.getAttribute('cx')).toBe(centre.cx);
    expect(+zone.getAttribute('cy')).toBe(centre.cy);
    expect(+zone.getAttribute('r')).toBeCloseTo(edge.cx - centre.cx, 9);
  });

  it('labels the four ends of the axes', () => {
    const { figure } = render();
    const { axes } = en.ui.result;
    expect([...figure.querySelectorAll('.axis')].map((a) => a.textContent)).toEqual([
      axes.active,
      axes.task,
      axes.people,
      axes.measured,
    ]);
  });

  it('sets positions as attributes, never as inline style', () => {
    const { figure } = render();
    expect(figure.querySelector('[style]')).toBeNull();
  });
});
