// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { renderResult, resultTitle, styleLabel } from '../../site/js/screens/result.js';

const URL = 'http://localhost/mindmap/#r=90-60-10-20';
const STYLE = { D: 90, I: 60, S: 10, C: 20 }; // Dominance
const BALANCED = { D: 50, I: 50, S: 50, C: 50 };
const BETWEEN = { D: 60, I: 50, S: 30, C: 20 }; // on the horizontal axis: D and I
const STYLES = ['D', 'I', 'S', 'C'];
const label = (style, dict = en) => styleLabel(dict, style);

function render(percentages, options = {}, dict = en) {
  const root = document.createElement('main');
  document.body.append(root);
  const props = {
    percentages,
    shared: false,
    url: URL,
    colour: options.shared ? null : 'D',
    onColour: vi.fn(),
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
  it('names a single style by colour and name', () => {
    expect(resultTitle(en, { kind: 'style', style: 'S' })).toBe('Green · Steadiness');
  });

  it('names the two styles of a result between quadrants', () => {
    const title = resultTitle(gl, { kind: 'between', styles: ['D', 'I'] });
    expect(title).toBe('Entre Vermello · Dominancia e Amarelo · Influencia');
  });

  it('uses the balanced title', () => {
    expect(resultTitle(en, { kind: 'balanced' })).toBe(en.results.balanced.title);
  });
});

describe('renderResult', () => {
  it('for a style: its label, tagline, description, its good day and its bad day', () => {
    const { root, texts } = render(STYLE);
    const { D } = en.styles;
    const { result: ui } = en.ui;
    expect(root.querySelector('h1').textContent).toBe(label('D'));
    expect(texts('.result > .lead')).toEqual([D.tagline]);
    expect(texts('.result > p')).toContain(D.description);
    expect(texts('.result > h2, .communication > h2')).toEqual([
      ui.scoresHeading,
      ui.yourStyle,
      ui.goodDay,
      ui.badDay,
      ui.communicateHeading,
    ]);
    const lists = [...root.querySelectorAll('.result > ul:not(.bars)')];
    expect(lists.map((ul) => [...ul.children].map((li) => li.textContent))).toEqual([
      D.goodDay,
      D.badDay,
    ]);
  });

  it('for a balanced result: its title and its text, and no style text', () => {
    const { root, texts } = render(BALANCED);
    expect(root.querySelector('h1').textContent).toBe(en.results.balanced.title);
    expect(texts('.result > .lead')).toEqual([en.results.balanced.text]);
    expect(texts('.result > h2, .communication > h2')).toEqual([
      en.ui.result.scoresHeading,
      en.ui.result.communicateHeading,
    ]);
    expect(root.querySelectorAll('.result > ul:not(.bars)')).toHaveLength(0);
  });

  it('for a result between two styles: both labels, taglines, descriptions and days', () => {
    const { root, texts } = render(BETWEEN);
    const { D, I } = en.styles;
    const { result: ui } = en.ui;
    expect(root.querySelector('h1').textContent).toBe(`Between ${label('D')} and ${label('I')}`);
    expect(texts('.result > .lead')).toEqual([D.tagline, I.tagline]);
    expect(texts('.result > h2, .communication > h2')).toEqual([
      ui.scoresHeading,
      label('D'),
      label('I'),
      ui.goodDay,
      ui.badDay,
      ui.communicateHeading,
    ]);
    expect(texts('.result > h3')).toEqual([label('D'), label('I'), label('D'), label('I')]);
    expect(texts('.result > p')).toEqual(expect.arrayContaining([D.description, I.description]));
    const lists = [...root.querySelectorAll('.result > ul:not(.bars)')];
    expect(lists.map((ul) => [...ul.children].map((li) => li.textContent))).toEqual([
      D.goodDay,
      I.goodDay,
      D.badDay,
      I.badDay,
    ]);
  });

  it('shows the four percentages as text', () => {
    const { texts } = render(STYLE);
    expect(texts('.bars li')).toEqual([
      'Red · Dominance90%',
      'Yellow · Influence60%',
      'Green · Steadiness10%',
      'Blue · Conscientiousness20%',
    ]);
  });

  it('includes the chart', () => {
    const { root } = render(STYLE);
    expect(root.querySelector('figure.chart svg[role="img"]')).not.toBeNull();
  });

  it('explains the four colours in a disclosure', () => {
    const { root } = render(STYLE);
    const details = root.querySelector('details.four-styles');
    expect(details.querySelector('summary').textContent).toBe(en.ui.result.fourColours);
    expect([...details.querySelectorAll('h3')].map((h) => h.textContent)).toEqual(
      STYLES.map((s) => label(s)),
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
      const input = root.querySelector('#share-link');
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
      expect(root.querySelector('#share-link')).toBeNull();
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
    dict.pairs = { ...en.pairs, D: { ...en.pairs.D, D: { ...en.pairs.D.D, clash: markup } } };
    const { root } = render(STYLE, {}, dict);
    expect(root.querySelector('b')).toBeNull();
    expect(root.querySelector('h1').textContent).toBe(`Red · ${markup}`);
    expect(root.querySelectorAll('.pair p')[1].textContent).toBe(markup);
  });
});

describe('communication', () => {
  const radios = (root) => [...root.querySelectorAll('input[type="radio"]')];
  const checked = (root) => radios(root).find((r) => r.checked)?.value ?? null;
  const pairs = (root) => root.querySelectorAll('.pair');

  it('"How to communicate with…" names a group of four labelled radios, one per colour', () => {
    const { root } = render(STYLE);
    const section = root.querySelector('.communication');
    const heading = section.querySelector('h2');
    expect(heading.textContent).toBe(en.ui.result.communicateHeading);
    expect(section.getAttribute('aria-labelledby')).toBe(heading.id);
    expect(section.querySelector('fieldset').getAttribute('aria-labelledby')).toBe(heading.id);
    expect(radios(root).map((r) => [r.value, r.name, r.closest('label').textContent])).toEqual(
      STYLES.map((s) => [s, 'colour', label(s)]),
    );
  });

  it('starts on the given colour and shows one pair, from your colour to that one', () => {
    const { root } = render(STYLE, { colour: 'I' });
    expect(checked(root)).toBe('I');
    expect(pairs(root)).toHaveLength(1);
    expect(root.querySelector('.pair li').textContent).toBe(en.pairs.D.I.communicate[0]);
  });

  it('speaks from your colour: the higher of the two between styles', () => {
    const { root } = render(BETWEEN, { colour: 'S' }); // D 60 > I 50
    expect(root.querySelector('.pair li').textContent).toBe(en.pairs.D.S.communicate[0]);
  });

  it('the pair holds its four parts, each under its heading', () => {
    const { root } = render(STYLE, { colour: 'C' });
    const pair = en.pairs.D.C;
    const block = root.querySelector('.pair');
    const { result: ui } = en.ui;
    expect([...block.querySelectorAll('h3')].map((h) => h.textContent)).toEqual([
      ui.pairCommunicate,
      ui.pairBadDay,
      ui.pairClash,
      ui.pairComplement,
    ]);
    expect([...block.querySelectorAll('li')].map((li) => li.textContent)).toEqual(pair.communicate);
    expect([...block.querySelectorAll('p')].map((p) => p.textContent)).toEqual([
      pair.theirBadDay,
      pair.clash,
      pair.complement,
    ]);
  });

  it('picking a colour reports it and replaces only the pair, keeping focus on the radio', () => {
    const { root, props } = render(STYLE, { colour: 'D' });
    const fieldset = root.querySelector('fieldset');
    const green = radios(root)[2];
    green.focus();
    green.click();
    expect(props.onColour).toHaveBeenCalledWith('S');
    expect(root.querySelector('fieldset')).toBe(fieldset);
    expect(document.activeElement).toBe(green);
    expect(pairs(root)).toHaveLength(1);
    expect(root.querySelector('.pair li').textContent).toBe(en.pairs.D.S.communicate[0]);
  });

  it('comes after the good and bad day', () => {
    const { root } = render(STYLE);
    const section = root.querySelector('.communication');
    expect(section.previousElementSibling.textContent).toBe(en.styles.D.badDay.join(''));
  });

  it('is left out of a shared result: it speaks from the reader’s colour, which is unknown', () => {
    const { root, buttonNamed } = render(STYLE, { shared: true });
    expect(root.querySelector('.communication')).toBeNull();
    expect(radios(root)).toEqual([]);
    expect(buttonNamed(en.ui.result.takeAgain)).toBeUndefined();
  });

  it('speaks the reader’s language', () => {
    const { root } = render(STYLE, { colour: 'D' }, gl);
    expect(root.querySelector('.communication h2').textContent).toBe(
      gl.ui.result.communicateHeading,
    );
    expect(root.querySelector('.pair h3').textContent).toBe(gl.ui.result.pairCommunicate);
  });
});

describe('how it is worked out', () => {
  const how = (percentages, dict = en) => render(percentages, {}, dict).root.querySelector('.how');
  const sums = (details) => [...details.querySelectorAll('li')].map((li) => li.textContent);

  it('is a closed disclosure right after the bars', () => {
    const { root } = render(STYLE);
    const details = root.querySelector('.how');
    expect(details.previousElementSibling.classList.contains('bars')).toBe(true);
    expect(details.open).toBe(false);
    expect(details.querySelector('summary').textContent).toBe(en.ui.result.howComputed);
    expect([...details.querySelectorAll('p')].slice(0, 2).map((p) => p.textContent)).toEqual([
      en.ui.result.howIntro,
      en.ui.result.howCentre,
    ]);
  });

  it('shows why the highest percentage need not be the colour, with the reader’s numbers', () => {
    const details = how({ D: 60, I: 65, S: 0, C: 10 });
    expect(sums(details)).toEqual([
      'Across: (Red 60 + Yellow 65) − (Green 0 + Blue 10) = +115\u00a0→ Extraversion',
      'Up: (Red 60 + Blue 10) − (Yellow 65 + Green 0) = +5\u00a0→ Task-focused',
    ]);
    expect(details.querySelector('.how-result').textContent).toBe('Result: Red · Dominance');
  });

  it('writes a negative sum with a minus sign and a zero as on the axis', () => {
    const details = how({ D: 20, I: 30, S: 50, C: 60 }); // between C and S
    expect(sums(details)).toEqual([
      'Across: (Red 20 + Yellow 30) − (Green 50 + Blue 60) = −60\u00a0→ Introversion',
      'Up: (Red 20 + Blue 60) − (Yellow 30 + Green 50) = 0\u00a0→ on the axis',
    ]);
    expect(details.querySelector('.how-result').textContent).toBe(
      `Result: Between ${label('C')} and ${label('S')}`,
    );
  });

  it('speaks the reader’s language', () => {
    const details = how({ D: 10, I: 80, S: 60, C: 30 }, gl);
    expect(sums(details)).toEqual([
      'Horizontal: (Vermello 10 + Amarelo 80) − (Verde 60 + Azul 30) = 0\u00a0→ sobre o eixe',
      'Vertical: (Vermello 10 + Azul 30) − (Amarelo 80 + Verde 60) = −100\u00a0→ Orientación ás persoas',
    ]);
  });
});
