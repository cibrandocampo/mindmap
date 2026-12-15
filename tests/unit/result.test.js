// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { renderResult, resultTitle } from '../../site/js/screens/result.js';

describe('resultTitle', () => {
  it('names a single style', () => {
    expect(resultTitle(en, { kind: 'style', style: 'S' })).toBe(en.styles.S.name);
  });

  it('names the two styles of a result between quadrants', () => {
    const title = resultTitle(gl, { kind: 'between', styles: ['D', 'I'] });
    expect(title).toBe(`Entre ${gl.styles.D.name} e ${gl.styles.I.name}`);
  });

  it('uses the balanced title', () => {
    expect(resultTitle(en, { kind: 'balanced' })).toBe(en.results.balanced.title);
  });
});

describe('renderResult', () => {
  it('shows the result as the heading and the four percentages', () => {
    const root = document.createElement('main');
    document.body.append(root);
    const screen = renderResult(root, en, { D: 75, I: 25, S: 25, C: 25 });
    expect(root.querySelector('h1').textContent).toBe(en.styles.D.name);
    expect([...root.querySelectorAll('li')].map((li) => li.textContent)).toEqual([
      'Dominance: 75%',
      'Influence: 25%',
      'Steadiness: 25%',
      'Conscientiousness: 25%',
    ]);
    screen.focus();
    expect(document.activeElement).toBe(root.querySelector('h1'));
    root.remove();
  });
});
