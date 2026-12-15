// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { renderWelcome } from '../../site/js/screens/welcome.js';

function render(dict = en, onStart = () => {}) {
  const root = document.createElement('main');
  const screen = renderWelcome(root, dict, { onStart });
  return { root, screen };
}

describe('renderWelcome', () => {
  // The mark's walk is covered in chart.test.js; here it stays still.
  beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
  afterEach(() => vi.unstubAllGlobals());

  it('shows the title as the only heading', () => {
    const { root } = render();
    const headings = root.querySelectorAll('h1, h2, h3');
    expect([...headings].map((h) => h.textContent)).toEqual([en.ui.welcome.title]);
  });

  it('shows the intro, the length and the privacy promise', () => {
    const { root } = render(gl);
    const texts = [...root.querySelectorAll('p')].map((p) => p.textContent);
    expect(texts).toEqual([gl.ui.welcome.intro, gl.ui.welcome.length, gl.ui.welcome.privacy]);
  });

  it('calls onStart when Start is pressed', () => {
    const onStart = vi.fn();
    const { root } = render(en, onStart);
    const start = [...root.querySelectorAll('button')].find(
      (b) => b.textContent === en.ui.welcome.start,
    );
    start.click();
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('never parses dictionary text as HTML', () => {
    const markup = '<b>bold</b><img src=x>';
    const dict = {
      ui: {
        welcome: { title: markup, intro: markup, length: markup, privacy: markup, start: markup },
      },
    };
    const { root } = render(dict);
    const textual = [...root.querySelectorAll('h1, p, button')];
    expect(textual).toHaveLength(5);
    for (const element of textual) {
      expect(element.children).toHaveLength(0);
      expect([...element.childNodes].map((n) => [n.nodeType, n.nodeValue])).toEqual([
        [Node.TEXT_NODE, markup],
      ]);
    }
    expect(root.querySelector('b, img')).toBeNull();
  });

  it('replaces whatever the root held before', () => {
    const root = document.createElement('main');
    root.append(document.createElement('table'));
    renderWelcome(root, en, { onStart() {} });
    expect(root.querySelector('table')).toBeNull();
  });

  it('can move focus to the title', () => {
    const { root, screen } = render();
    document.body.append(root);
    screen.focus();
    expect(document.activeElement).toBe(root.querySelector('h1'));
    root.remove();
  });
});
