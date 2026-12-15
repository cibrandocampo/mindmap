// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { CHART, quadrantMark, toSvgPoint } from '../../site/js/chart.js';

const { size, padding } = CHART;

describe('toSvgPoint', () => {
  it('puts the centre of score space at the centre of the plot', () => {
    expect(toSvgPoint({ x: 0, y: 0 })).toEqual({ cx: size / 2, cy: size / 2 });
  });

  it('puts (−1, 1) — task, introversion — at the top-left corner of the plot', () => {
    expect(toSvgPoint({ x: -1, y: 1 })).toEqual({ cx: padding, cy: padding });
  });

  it('puts (1, −1) — people, extraversion — at the bottom-right corner of the plot', () => {
    expect(toSvgPoint({ x: 1, y: -1 })).toEqual({ cx: size - padding, cy: size - padding });
  });

  it('clamps values outside −1…1 to the edge of the plot', () => {
    expect(toSvgPoint({ x: 1.5, y: -3 })).toEqual({ cx: size - padding, cy: size - padding });
  });
});

describe('quadrantMark', () => {
  it('is a decorative SVG with the four styles in D, I, S, C order', () => {
    const mark = quadrantMark();
    expect(mark.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(mark.getAttribute('aria-hidden')).toBe('true');
    expect([...mark.querySelectorAll('text')].map((t) => t.textContent)).toEqual([
      'D',
      'I',
      'S',
      'C',
    ]);
    expect([...mark.querySelectorAll('path')].map((p) => p.getAttribute('class'))).toEqual([
      'quadrant fill-D',
      'quadrant fill-I',
      'quadrant fill-S',
      'quadrant fill-C',
    ]);
  });

  it.each([
    ['D', 'top-right'],
    ['I', 'bottom-right'],
    ['S', 'bottom-left'],
    ['C', 'top-left'],
  ])('puts %s %s, as on the result chart', (style, corner) => {
    const letter = [...quadrantMark().querySelectorAll('text')].find(
      (l) => l.textContent === style,
    );
    const [x, y] = ['x', 'y'].map((a) => +letter.getAttribute(a));
    expect(`${y < 100 ? 'top' : 'bottom'}-${x < 100 ? 'left' : 'right'}`).toBe(corner);
  });
});
