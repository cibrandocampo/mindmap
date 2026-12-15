// Result screen: the result in words, the chart, the four percentages, the good and the bad day, how
// to communicate with each colour, the four colours, the notice and the actions. `shared` is a result
// opened from someone else's link: it leads with how to communicate with that person.
import { renderChart, svg } from '../chart.js';
import { t } from '../i18n.js';
import { STYLES } from '../questions.js';
import { resultFromPercentages } from '../scoring.js';

const NBSP = String.fromCharCode(0xa0);

/** A style as "Red · Dominance". */
export function styleLabel(dict, style) {
  const { colour, name } = dict.styles[style];
  return t(dict, 'ui.styleLabel', { colour, name });
}

/** The result in words: a style label, "Between A and B" or the balanced title. */
export function resultTitle(dict, result) {
  if (result.kind === 'balanced') return dict.results.balanced.title;
  if (result.kind === 'between') {
    const [a, b] = result.styles.map((style) => styleLabel(dict, style));
    return t(dict, 'results.between', { a, b });
  }
  return styleLabel(dict, result.style);
}

/** The styles a result is made of: one, two, or all four when balanced. */
function stylesOf(result) {
  if (result.kind === 'balanced') return STYLES;
  return result.kind === 'between' ? result.styles : [result.style];
}

function el(name, text, className) {
  const node = document.createElement(name);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function list(items) {
  const ul = el('ul');
  ul.append(...items.map((item) => el('li', item)));
  return ul;
}

function button(text, className, onClick) {
  const node = el('button', text, className);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

/** The four percentages as text, each with a bar drawn to scale (the bar is decoration). */
function bars(dict, percentages) {
  const ul = el('ul', undefined, 'bars');
  for (const style of STYLES) {
    const item = el('li');
    const bar = svg('svg', {
      viewBox: '0 0 100 4',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
    });
    bar.append(
      svg('rect', { width: 100, height: 4, class: 'track' }),
      svg('rect', { width: percentages[style], height: 4, class: `fill-${style}` }),
    );
    item.append(
      el('span', styleLabel(dict, style), 'bar-name'),
      el('span', `${percentages[style]}%`, 'bar-value'),
      bar,
    );
    ul.append(item);
  }
  return ul;
}

const MINUS = String.fromCharCode(0x2212);

/** A signed sum as shown in the explanation: +115, −5 or 0. */
function signed(value) {
  if (value === 0) return '0';
  return value > 0 ? `+${value}` : `${MINUS}${-value}`;
}

/**
 * "How is this worked out?": the percentages measure each style on its own, the chart combines
 * them, so the highest percentage need not be the result's colour. Shows the rule and the reader's
 * own sums on each axis, the same integers scoring.resultFromPercentages decides on.
 */
function howComputed(dict, percentages, label) {
  const { result: texts } = dict.ui;
  const { axes } = texts;
  const named = Object.fromEntries(
    STYLES.map((style) => [style, `${dict.styles[style].colour} ${percentages[style]}`]),
  );
  const { D, I, S, C } = percentages;
  const line = (key, value, positive, negative) =>
    el(
      'li',
      t(dict, key, {
        ...named,
        value: signed(value),
        side: value === 0 ? texts.onAxis : value > 0 ? positive : negative,
      }),
    );
  const details = el('details', undefined, 'how');
  const sums = el('ul', undefined, 'how-sums');
  sums.append(
    line('ui.result.howPace', D + I - S - C, axes.extraversion, axes.introversion),
    line('ui.result.howFocus', D + C - I - S, axes.task, axes.people),
  );
  details.append(
    el('summary', texts.howComputed),
    el('p', texts.howIntro),
    el('p', texts.howCentre),
    sums,
    el('p', t(dict, 'ui.result.howResult', { result: label }), 'how-result'),
  );
  return details;
}

/** What the result means, by kind: the description, then the good day and the bad day. */
function explanation(dict, result) {
  if (result.kind === 'balanced') return [];
  const { result: texts } = dict.ui;
  if (result.kind === 'style') {
    const style = dict.styles[result.style];
    return [
      el('h2', texts.yourStyle),
      el('p', style.description),
      el('h2', texts.goodDay),
      list(style.goodDay),
      el('h2', texts.badDay),
      list(style.badDay),
    ];
  }
  // Between two styles: both descriptions, then each day with one list per style.
  const day = (key) =>
    result.styles.flatMap((style) => [
      el('h3', styleLabel(dict, style)),
      list(dict.styles[style][key]),
    ]);
  return [
    ...result.styles.flatMap((style) => [
      el('h2', styleLabel(dict, style)),
      el('p', dict.styles[style].description),
    ]),
    el('h2', texts.goodDay),
    ...day('goodDay'),
    el('h2', texts.badDay),
    ...day('badDay'),
  ];
}

/** The lead under the heading: the tagline(s), or the balanced text. */
function lead(dict, result) {
  if (result.kind === 'balanced') return [el('p', dict.results.balanced.text, 'lead')];
  const styles = result.kind === 'between' ? result.styles : [result.style];
  return styles.map((style) => el('p', dict.styles[style].tagline, 'lead'));
}

function fourColours(dict) {
  const details = el('details', undefined, 'four-styles');
  details.append(el('summary', dict.ui.result.fourColours));
  for (const style of STYLES) {
    const { tagline, description } = dict.styles[style];
    details.append(
      el('h3', styleLabel(dict, style)),
      el('p', tagline, 'lead'),
      el('p', description),
    );
  }
  return details;
}

/** What `you` should know to communicate with `other`, as a disclosure titled "With Red · …". */
function pairBlock(dict, you, other, open) {
  const { result: texts } = dict.ui;
  const pair = dict.pairs[you][other];
  const details = el('details', undefined, 'pair');
  details.open = open;
  details.append(
    el('summary', t(dict, 'ui.result.withColour', { label: styleLabel(dict, other) })),
    el('h3', texts.pairCommunicate),
    list(pair.communicate),
    el('h3', texts.pairBadDay),
    el('p', pair.theirBadDay),
    el('h3', texts.pairClash),
    el('p', pair.clash),
    el('h3', texts.pairComplement),
    el('p', pair.complement),
  );
  return details;
}

/**
 * "Your colour" (four native radios: choosing only reveals content, so arrow keys moving the choice
 * is expected) and the pair blocks for it. Changing the colour replaces only the blocks, so focus
 * stays on the radio.
 */
function communication(dict, { result, shared, colour, onColour, onRestart }) {
  const { result: texts } = dict.ui;
  const section = el('section', undefined, 'communication stack');
  const heading = el('h2', shared ? texts.communicateShared : texts.communicateHeading);
  heading.id = 'communication-heading';
  section.setAttribute('aria-labelledby', heading.id);

  const fieldset = el('fieldset', undefined, 'colours');
  fieldset.append(el('legend', texts.yourColour));
  for (const style of STYLES) {
    const input = el('input');
    input.type = 'radio';
    input.name = 'colour';
    input.value = style;
    input.checked = style === colour;
    input.addEventListener('change', () => {
      onColour(style);
      showBlocks(style);
    });
    const swatch = el('span', undefined, `swatch swatch-${style}`);
    swatch.setAttribute('aria-hidden', 'true');
    const chip = el('label', undefined, 'colour');
    chip.append(input, swatch, el('span', styleLabel(dict, style)));
    fieldset.append(chip);
  }

  const blocks = el('div', undefined, 'pairs');
  function showBlocks(you) {
    if (!you) {
      blocks.replaceChildren(
        el('p', texts.pickColour),
        button(texts.takeTest, 'button', onRestart),
      );
      return;
    }
    // Own result: how you communicate with each colour, the first open. Shared: with that person.
    const others = shared ? stylesOf(result) : STYLES;
    blocks.replaceChildren(
      ...others.map((other, index) => pairBlock(dict, you, other, shared || index === 0)),
    );
  }
  showBlocks(colour);

  section.append(heading, fieldset, blocks);
  return section;
}

export function renderResult(
  root,
  dict,
  { percentages, shared, url, colour, onColour, onShare, onRestart },
) {
  const { result: texts } = dict.ui;
  const result = resultFromPercentages(percentages);
  const label = resultTitle(dict, result);
  const talk = communication(dict, { result, shared, colour, onColour, onRestart });

  const section = el('section', undefined, 'result stack');

  if (shared) {
    const banner = el('div', undefined, 'shared-banner');
    banner.append(el('p', texts.sharedBanner), button(texts.takeTest, 'button', onRestart));
    section.append(banner);
  }

  const title = el('h1', label);
  title.tabIndex = -1;
  section.append(title, ...lead(dict, result));
  if (shared) section.append(talk);
  section.append(
    renderChart({ dict, percentages, result, label }),
    el('h2', texts.scoresHeading),
    bars(dict, percentages),
    howComputed(dict, percentages, label),
    ...explanation(dict, result),
  );
  if (!shared) section.append(talk);

  // Share: the live region exists from the start, so its later text is announced.
  const status = el('p', '', 'share-status');
  status.setAttribute('role', 'status');
  const manual = el('div', undefined, 'share-manual');
  const actions = el('div', undefined, 'actions');
  actions.append(button(texts.share, shared ? 'button secondary' : 'button', share));
  if (!shared) actions.append(button(texts.takeAgain, 'button secondary', onRestart));
  section.append(actions, status, manual, fourColours(dict), el('p', dict.notice, 'notice'));

  async function share() {
    const outcome = await onShare();
    if (outcome === 'copied') {
      // A repeated message gets a no-break space so screen readers announce it again.
      status.textContent = status.textContent === texts.copied ? texts.copied + NBSP : texts.copied;
    } else if (outcome === 'manual') {
      showManualCopy();
    }
  }

  function showManualCopy() {
    const field = el('input');
    field.id = 'share-link';
    field.readOnly = true;
    field.value = url;
    const fieldLabel = el('label', texts.copyLabel);
    fieldLabel.htmlFor = field.id;
    manual.replaceChildren(fieldLabel, field);
    field.focus();
    field.select();
  }

  root.replaceChildren(section);
  return { focus: () => title.focus() };
}
