// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { renderResult, resultTitle } from '../../site/js/screens/result.js';

const URL = 'http://localhost/mindmap/#r=90-60-10-20';
const STYLE = { D: 90, I: 60, S: 10, C: 20 }; // Dominance
const BALANCED = { D: 50, I: 50, S: 50, C: 50 };
const BETWEEN = { D: 60, I: 50, S: 30, C: 20 }; // on the vertical axis: D and I

function render(percentages, options = {}, dict = en) {
  const root = document.createElement('main');
  document.body.append(root);
  const props = {
    percentages,
    shared: false,
    url: URL,
    onShare: vi.fn(),
    onRestart: vi.fn(),
    ...options,
  };
  const screen = renderResult(root, dict, props);
  const texts = (selector) => [...root.querySelectorAll(selector)].map((n) => n.textContent);
  const buttonNamed = (name) =>
    [...root.querySelectorAll('button')].find((b) => b.textContent === name);
  return { root, props, screen, texts, buttonNamed };
}

afterEach(() => document.body.replaceChildren());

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
  it('for a style: its name, tagline, description, 4 strengths and 3 watch-outs', () => {
    const { root, texts } = render(STYLE);
    const { D } = en.styles;
    expect(root.querySelector('h1').textContent).toBe(D.name);
    expect(texts('.result > .lead')).toEqual([D.tagline]);
    expect(texts('.result > p')).toContain(D.description);
    const lists = [...root.querySelectorAll('.result > ul:not(.bars)')];
    expect(lists.map((ul) => [...ul.children].map((li) => li.textContent))).toEqual([
      D.strengths,
      D.watchOuts,
    ]);
  });

  it('for a balanced result: its title and its text, and no style text', () => {
    const { root, texts } = render(BALANCED);
    expect(root.querySelector('h1').textContent).toBe(en.results.balanced.title);
    expect(texts('.result > .lead')).toEqual([en.results.balanced.text]);
    expect(texts('.result > h3')).toEqual([]);
  });

  it('for a result between two styles: both names, both taglines and both descriptions', () => {
    const { root, texts } = render(BETWEEN);
    const { D, I } = en.styles;
    expect(root.querySelector('h1').textContent).toBe(`Between ${D.name} and ${I.name}`);
    expect(texts('.result > .lead')).toEqual([D.tagline, I.tagline]);
    expect(texts('.result > h2')).toEqual([en.ui.result.scoresHeading, D.name, I.name]);
    expect(texts('.result > p')).toEqual(expect.arrayContaining([D.description, I.description]));
  });

  it('shows the four percentages as text', () => {
    const { texts } = render(STYLE);
    expect(texts('.bars li')).toEqual([
      'Dominance90%',
      'Influence60%',
      'Steadiness10%',
      'Conscientiousness20%',
    ]);
  });

  it('includes the chart', () => {
    const { root } = render(STYLE);
    expect(root.querySelector('figure.chart svg[role="img"]')).not.toBeNull();
  });

  it('explains the four styles in a disclosure', () => {
    const { root } = render(STYLE);
    const details = root.querySelector('details');
    expect(details.querySelector('summary').textContent).toBe(en.ui.result.fourStyles);
    expect([...details.querySelectorAll('h3')].map((h) => h.textContent)).toEqual(
      ['D', 'I', 'S', 'C'].map((s) => en.styles[s].name),
    );
  });

  it('shows the notice', () => {
    const { texts } = render(STYLE);
    expect(texts('.notice')).toEqual([en.notice]);
  });

  it('own result: Share and Take it again, no banner', () => {
    const { root, buttonNamed, props } = render(STYLE);
    expect(root.querySelector('.shared-banner')).toBeNull();
    expect(buttonNamed(en.ui.result.takeTest)).toBeUndefined();
    buttonNamed(en.ui.result.takeAgain).click();
    expect(props.onRestart).toHaveBeenCalledTimes(1);
    expect(buttonNamed(en.ui.result.share)).toBeDefined();
  });

  it('shared result: the banner with Take the test, and no Take it again', () => {
    const { root, buttonNamed, props } = render(STYLE, { shared: true });
    expect(root.querySelector('.shared-banner p').textContent).toBe(en.ui.result.sharedBanner);
    expect(buttonNamed(en.ui.result.takeAgain)).toBeUndefined();
    buttonNamed(en.ui.result.takeTest).click();
    expect(props.onRestart).toHaveBeenCalledTimes(1);
  });

  it('announces "Link copied" in a live region, again on a second copy', async () => {
    const { root, buttonNamed } = render(STYLE, { onShare: vi.fn().mockResolvedValue('copied') });
    const status = root.querySelector('[role="status"]');
    expect(status.textContent).toBe('');
    buttonNamed(en.ui.result.share).click();
    await vi.waitFor(() => expect(status.textContent).toBe(en.ui.result.copied));
    buttonNamed(en.ui.result.share).click();
    await vi.waitFor(() =>
      expect(status.textContent).toBe(en.ui.result.copied + String.fromCharCode(0xa0)),
    );
  });

  it('shows the link in a labelled, selected field when it cannot be shared or copied', async () => {
    const { root, buttonNamed } = render(STYLE, { onShare: vi.fn().mockResolvedValue('manual') });
    buttonNamed(en.ui.result.share).click();
    const field = await vi.waitFor(() => {
      const input = root.querySelector('input');
      if (!input) throw new Error('no field yet');
      return input;
    });
    expect(field.readOnly).toBe(true);
    expect(field.value).toBe(URL);
    expect(root.querySelector(`label[for="${field.id}"]`).textContent).toBe(en.ui.result.copyLabel);
    expect(document.activeElement).toBe(field);
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, URL.length]);
  });

  it('says nothing when the share sheet was used or closed', async () => {
    for (const outcome of ['shared', 'cancelled']) {
      const onShare = vi.fn().mockResolvedValue(outcome);
      const { root, buttonNamed } = render(STYLE, { onShare });
      buttonNamed(en.ui.result.share).click();
      // Awaiting the same promise the screen awaits lets its handler run first.
      await onShare.mock.results[0].value;
      await Promise.resolve();
      expect(root.querySelector('[role="status"]').textContent).toBe('');
      expect(root.querySelector('input')).toBeNull();
    }
  });

  it('moves focus to the result heading', () => {
    const { root, screen } = render(STYLE);
    screen.focus();
    expect(document.activeElement).toBe(root.querySelector('h1'));
  });

  it('never parses dictionary text as HTML', () => {
    const markup = '<b>x</b>';
    const dict = {
      ...en,
      styles: { ...en.styles, D: { ...en.styles.D, name: markup, description: markup } },
    };
    const { root } = render(STYLE, {}, dict);
    expect(root.querySelector('b')).toBeNull();
    expect(root.querySelector('h1').textContent).toBe(markup);
  });
});
