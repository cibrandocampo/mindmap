// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CHART, toSvgPoint, walkStops, welcomeMark } from '../../site/js/chart.js';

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

describe('walkStops', () => {
  it('starts and ends at the centre and stops once in each quadrant, inside the plot', () => {
    const stops = walkStops();
    expect(stops).toHaveLength(6);
    expect(stops[0]).toEqual({ x: 0, y: 0 });
    expect(stops.at(-1)).toEqual({ x: 0, y: 0 });
    const quadrants = stops.slice(1, -1).map(({ x, y }) => `${Math.sign(x)},${Math.sign(y)}`);
    expect(new Set(quadrants)).toEqual(new Set(['1,1', '1,-1', '-1,-1', '-1,1']));
    for (const { x, y } of stops) expect(Math.max(Math.abs(x), Math.abs(y))).toBeLessThan(1);
  });

  it('visits the quadrants in an order that depends on the random source', () => {
    const order = (random) =>
      walkStops(random)
        .slice(1, -1)
        .map(({ x, y }) => `${Math.sign(x)},${Math.sign(y)}`)
        .join(' ');
    expect(order(() => 0)).not.toBe(order(() => 0.99));
  });
});

describe('welcomeMark', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete SVGElement.prototype.animate; // jsdom has no Web Animations
  });

  const stubMotion = (noPreference) =>
    vi.stubGlobal('matchMedia', (query) => ({
      matches: query === '(prefers-reduced-motion: no-preference)' && noPreference,
    }));

  it('is a decorative copy of the plot, its point in the centre', () => {
    stubMotion(false);
    const mark = welcomeMark();
    expect(mark.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(mark.getAttribute('aria-hidden')).toBe('true');
    expect([...mark.querySelectorAll('.quadrant-letter')].map((t) => t.textContent)).toEqual([
      'D',
      'I',
      'S',
      'C',
    ]);
    const point = mark.querySelector('.point');
    expect([+point.getAttribute('cx'), +point.getAttribute('cy')]).toEqual([size / 2, size / 2]);
  });

  it('walks the point for under five seconds, back to the centre, when motion is welcome', () => {
    stubMotion(true);
    const animate = vi.fn();
    SVGElement.prototype.animate = animate;
    welcomeMark();
    expect(animate).toHaveBeenCalledTimes(1);
    const [keyframes, options] = animate.mock.calls[0];
    expect(keyframes[0]).toEqual({ transform: 'translate(0px, 0px)' });
    expect(keyframes.at(-1)).toEqual({ transform: 'translate(0px, 0px)' });
    expect(options.delay + options.duration).toBeLessThan(5000);
  });

  it('stays still when the reader prefers reduced motion', () => {
    stubMotion(false);
    const animate = vi.fn();
    SVGElement.prototype.animate = animate;
    welcomeMark();
    expect(animate).not.toHaveBeenCalled();
  });
});
