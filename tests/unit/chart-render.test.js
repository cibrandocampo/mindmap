// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import en from '../../site/i18n/en.js';
import { CHART, renderChart, toSvgPoint, quadrantOpacity } from '../../site/js/chart.js';
import { BALANCED_RADIUS, resultFromPercentages } from '../../site/js/scoring.js';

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

  it('places the point at the geometry of the result, on a hidden layer above the labels', () => {
    const { figure, image, result } = render();
    expect(image.querySelector('.point')).toBeNull();
    const layer = figure.lastElementChild;
    expect(layer.getAttribute('aria-hidden')).toBe('true');
    expect(layer.getAttribute('viewBox')).toBe(image.getAttribute('viewBox'));
    const point = layer.querySelector('.point');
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
    const edge = toSvgPoint({ x: BALANCED_RADIUS, y: 0 });
    expect(+zone.getAttribute('cx')).toBe(centre.cx);
    expect(+zone.getAttribute('cy')).toBe(centre.cy);
    expect(+zone.getAttribute('r')).toBeCloseTo(edge.cx - centre.cx, 9);
  });

  it('labels the four ends of the axes: task on top, introversion left, extraversion right, people below', () => {
    const { figure } = render();
    const { axes } = en.ui.result;
    const label = (side) => figure.querySelector(`.axis-${side}`).textContent;
    expect(['top', 'left', 'right', 'bottom'].map(label)).toEqual([
      axes.task,
      axes.introversion,
      axes.extraversion,
      axes.people,
    ]);
  });

  it.each([
    ['D', 'top-right', { D: 100, I: 0, S: 0, C: 0 }],
    ['I', 'bottom-right', { D: 0, I: 100, S: 0, C: 0 }],
    ['S', 'bottom-left', { D: 0, I: 0, S: 100, C: 0 }],
    ['C', 'top-left', { D: 0, I: 0, S: 0, C: 100 }],
  ])('draws %s %s, where a pure %s profile lands, with its letter inside', (style, corner, p) => {
    const { image } = render(p);
    const rect = image.querySelector(`.quadrant.fill-${style}`);
    const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((a) => +rect.getAttribute(a));
    const mid = CHART.size / 2;
    expect([x < mid ? 'left' : 'right', y < mid ? 'top' : 'bottom'].reverse().join('-')).toBe(
      corner,
    );
    const inside = ({ cx, cy }) => cx > x && cx < x + w && cy > y && cy < y + h;
    const point = toSvgPoint(resultFromPercentages(p).position); // on the quadrant's outer corner
    expect([point.cx, point.cy]).toEqual([x < mid ? x : x + w, y < mid ? y : y + h]);
    const letter = [...image.querySelectorAll('.quadrant-letter')].find(
      (l) => l.textContent === style,
    );
    expect(inside({ cx: +letter.getAttribute('x'), cy: +letter.getAttribute('y') })).toBe(true);
  });

  it('sets positions as attributes, never as inline style', () => {
    const { figure } = render();
    expect(figure.querySelector('[style]')).toBeNull();
  });
});

describe('quadrant strength', () => {
  it('is full for the highest percentage and faint for 0, in proportion between them', () => {
    const { D, I, S, C } = quadrantOpacity({ D: 60, I: 30, S: 0, C: 10 });
    expect(D).toBeCloseTo(0.85);
    expect(I).toBeCloseTo(0.5);
    expect(S).toBeCloseTo(0.15);
    expect(C).toBeCloseTo(0.267, 3);
  });

  it('is full all over for an even profile', () => {
    expect(Object.values(quadrantOpacity({ D: 50, I: 50, S: 50, C: 50 }))).toEqual(
      Array(4).fill(expect.closeTo(0.85)),
    );
  });

  it('is faint all over when every percentage is 0', () => {
    expect(Object.values(quadrantOpacity({ D: 0, I: 0, S: 0, C: 0 }))).toEqual(Array(4).fill(0.15));
  });

  it('draws each quadrant with its strength, and a dark letter on the strong ones', () => {
    const percentages = { D: 56, I: 12, S: 20, C: 12 };
    const result = resultFromPercentages(percentages);
    const image = renderChart({ dict: en, percentages, result, label: '' }).querySelector('svg');
    const opacity = (style) =>
      Number(image.querySelector(`.quadrant.fill-${style}`).getAttribute('fill-opacity'));
    expect(opacity('D')).toBeCloseTo(0.85);
    expect(opacity('S')).toBeCloseTo(0.4);
    expect([...image.querySelectorAll('.strong')].map((l) => l.textContent)).toEqual(['D']);
  });
});
