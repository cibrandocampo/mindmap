// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import gl from '../../site/i18n/gl.js';
import { renderResult, resultTitle, styleLabel } from '../../site/js/screens/result.js';

const STYLE = { D: 90, I: 60, S: 10, C: 20 }; // Dominance
const BALANCED = { D: 50, I: 50, S: 50, C: 50 };
const STYLES = ['D', 'I', 'S', 'C'];
const label = (style, dict = en) => styleLabel(dict, style);

function render(percentages, options = {}, dict = en) {
  const root = document.createElement('main');
  document.body.append(root);
  const props = {
    percentages,
    colour: 'D',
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

  it('shows the four percentages as text', () => {
    const { texts } = render(STYLE);
    expect(texts('.bars li')).toEqual([
      'Dominance90%',
      'Influence60%',
      'Conscientiousness20%',
      'Steadiness10%',
    ]);
  });

  describe('the split bar', () => {
    const bar = (percentages) => render(percentages).root.querySelector('.split-bar');
    const parts = (svg) =>
      [...svg.querySelectorAll('.part')].map((p) => [
        p.getAttribute('class'),
        Math.round(parseFloat(p.getAttribute('x'))),
        Math.round(parseFloat(p.getAttribute('width'))),
      ]);
    const labels = (svg) =>
      [...svg.querySelectorAll('text')].map((l) => [l.textContent, l.getAttribute('class')]);

    it('gives each colour its share, one after another, and is decoration', () => {
      const svg = bar({ D: 40, I: 28, S: 12, C: 20 });
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(parts(svg)).toEqual([
        ['part fill-D', 0, 40],
        ['part fill-I', 40, 28],
        ['part fill-C', 68, 20],
        ['part fill-S', 88, 12],
      ]);
    });

    it('goes from the highest share to the lowest, in D I S C order on a tie', () => {
      const classes = (p) => parts(bar(p)).map(([name]) => name.at(-1));
      expect(classes({ D: 56, I: 12, S: 20, C: 12 })).toEqual(['D', 'S', 'I', 'C']);
      expect(classes({ D: 12, I: 20, S: 28, C: 40 })).toEqual(['C', 'S', 'I', 'D']);
    });

    it('lists the styles below in the same order', () => {
      const { texts } = render({ D: 12, I: 20, S: 28, C: 40 });
      expect(texts('.bar-value')).toEqual(['40%', '28%', '20%', '12%']);
    });

    it('comes before the chart, and the list after it', () => {
      const { root } = render(STYLE);
      const order = [...root.querySelectorAll('.split-bar, figure.chart, .bars')];
      expect(order.map((n) => n.getAttribute('class'))).toEqual(['split-bar', 'chart', 'bars']);
    });

    it('writes the percentage in the middle of each part', () => {
      const svg = bar({ D: 40, I: 28, S: 12, C: 20 });
      expect(labels(svg).map(([text]) => text)).toEqual(['40%', '28%', '20%', '12%']);
      expect([...svg.querySelectorAll('text')].map((l) => l.getAttribute('x'))).toEqual([
        '20%',
        '54%',
        '78%',
        '94%',
      ]);
    });

    it('marks the percentage of a small part, hidden on narrow screens', () => {
      expect(labels(bar({ D: 80, I: 8, S: 12, C: 0 }))).toEqual([
        ['80%', 'part-label'],
        ['12%', 'part-label'],
        ['8%', 'part-label tight'],
      ]);
    });

    it('leaves out the percentage of a part too small for it on any screen', () => {
      expect(labels(bar({ D: 96, I: 4, S: 0, C: 0 }))).toEqual([['96%', 'part-label']]);
    });

    it('separates neighbouring colours only, not the ends of the bar', () => {
      const gaps = [...bar({ D: 0, I: 28, S: 0, C: 72 }).querySelectorAll('.gap')];
      expect(gaps.map((g) => Math.round(parseFloat(g.getAttribute('x1'))))).toEqual([72]);
    });

    it('leaves out a style at 0 %, which stays in the list', () => {
      const { root, texts } = render({ D: 100, I: 0, S: 0, C: 0 });
      expect(parts(root.querySelector('.split-bar'))).toEqual([['part fill-D', 0, 100]]);
      expect(texts('.bar-value')).toEqual(['100%', '0%', '0%', '0%']);
    });

    it('is filled by an old link, with the percentages the link carries', () => {
      const svg = bar({ D: 90, I: 60, S: 30, C: 20 }); // adds up to 200
      expect(parts(svg)).toEqual([
        ['part fill-D', 0, 45],
        ['part fill-I', 45, 30],
        ['part fill-S', 75, 15],
        ['part fill-C', 90, 10],
      ]);
      expect(labels(svg).map(([text]) => text)).toEqual(['90%', '60%', '30%', '20%']);
    });

    it('is an empty track when every percentage is 0', () => {
      const svg = bar({ D: 0, I: 0, S: 0, C: 0 });
      expect(parts(svg)).toEqual([]);
      expect(svg.querySelector('.track')).not.toBeNull();
    });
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

  it('ends with Share and Take it again', () => {
    const { buttonNamed, props } = render(STYLE);
    buttonNamed(en.ui.result.takeAgain).click();
    expect(props.onRestart).toHaveBeenCalledTimes(1);
    buttonNamed(en.ui.result.share).click();
    expect(props.onShare).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['copied', true, en.ui.result.copied],
    ['could not copy', false, en.ui.result.copyFailed],
  ])('announces "%s" in a live region, again on a second press', async (_, copied, message) => {
    const { root, buttonNamed } = render(STYLE, { onShare: vi.fn().mockResolvedValue(copied) });
    const status = root.querySelector('[role="status"]');
    expect(status.textContent).toBe('');
    buttonNamed(en.ui.result.share).click();
    await vi.waitFor(() => expect(status.textContent).toBe(message));
    buttonNamed(en.ui.result.share).click();
    await vi.waitFor(() => expect(status.textContent).toBe(message + String.fromCharCode(0xa0)));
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

  it('speaks from your highest colour when balanced', () => {
    const { root } = render({ D: 50, I: 50, S: 50, C: 55 }, { colour: 'S' });
    expect(root.querySelector('.pair li').textContent).toBe(en.pairs.C.S.communicate[0]);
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
    const details = how({ D: 20, I: 30, S: 50, C: 60 });
    expect(sums(details)).toEqual([
      'Across: (Red 20 + Yellow 30) − (Green 50 + Blue 60) = −60\u00a0→ Introversion',
      'Up: (Red 20 + Blue 60) − (Yellow 30 + Green 50) = 0\u00a0→ on the axis',
    ]);
    expect(details.querySelector('.how-result').textContent).toBe(`Result: ${label('C')}`);
  });

  it('speaks the reader’s language', () => {
    const details = how({ D: 10, I: 80, S: 60, C: 30 }, gl);
    expect(sums(details)).toEqual([
      'Horizontal: (Vermello 10 + Amarelo 80) − (Verde 60 + Azul 30) = 0\u00a0→ sobre o eixe',
      'Vertical: (Vermello 10 + Azul 30) − (Amarelo 80 + Verde 60) = −100\u00a0→ Orientación ás persoas',
    ]);
  });
});
