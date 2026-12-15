// Result screen: the result in words, the chart, the four percentages, what the style means, the four
// styles, the notice and the actions. `shared` is a result opened from someone else's link.
import { renderChart, svg } from '../chart.js';
import { t } from '../i18n.js';
import { STYLES } from '../questions.js';
import { resultFromPercentages } from '../scoring.js';

const NBSP = String.fromCharCode(0xa0);

/** The result in words: a style name, "Between A and B" or the balanced title. */
export function resultTitle(dict, result) {
  if (result.kind === 'balanced') return dict.results.balanced.title;
  if (result.kind === 'between') {
    const [a, b] = result.styles.map((style) => dict.styles[style].name);
    return t(dict, 'results.between', { a, b });
  }
  return dict.styles[result.style].name;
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
      el('span', dict.styles[style].name, 'bar-name'),
      el('span', `${percentages[style]}%`, 'bar-value'),
      bar,
    );
    ul.append(item);
  }
  return ul;
}

/** What the result means, by kind. */
function explanation(dict, result) {
  if (result.kind === 'balanced') return [];
  if (result.kind === 'between') {
    return result.styles.flatMap((style) => [
      el('h2', dict.styles[style].name),
      el('p', dict.styles[style].description),
    ]);
  }
  const style = dict.styles[result.style];
  return [
    el('h2', dict.ui.result.yourStyle),
    el('p', style.description),
    el('h3', dict.ui.result.strengths),
    list(style.strengths),
    el('h3', dict.ui.result.watchOuts),
    list(style.watchOuts),
  ];
}

/** The lead under the heading: the tagline(s), or the balanced text. */
function lead(dict, result) {
  if (result.kind === 'balanced') return [el('p', dict.results.balanced.text, 'lead')];
  const styles = result.kind === 'between' ? result.styles : [result.style];
  return styles.map((style) => el('p', dict.styles[style].tagline, 'lead'));
}

function fourStyles(dict) {
  const details = el('details', undefined, 'four-styles');
  details.append(el('summary', dict.ui.result.fourStyles));
  for (const style of STYLES) {
    const { name, tagline, description } = dict.styles[style];
    details.append(el('h3', name), el('p', tagline, 'lead'), el('p', description));
  }
  return details;
}

export function renderResult(root, dict, { percentages, shared, url, onShare, onRestart }) {
  const { result: texts } = dict.ui;
  const result = resultFromPercentages(percentages);
  const label = resultTitle(dict, result);

  const section = el('section', undefined, 'result stack');

  if (shared) {
    const banner = el('div', undefined, 'shared-banner');
    banner.append(el('p', texts.sharedBanner), button(texts.takeTest, 'button', onRestart));
    section.append(banner);
  }

  const title = el('h1', label);
  title.tabIndex = -1;
  section.append(title, ...lead(dict, result), renderChart({ dict, percentages, result, label }));
  section.append(
    el('h2', texts.scoresHeading),
    bars(dict, percentages),
    ...explanation(dict, result),
  );

  // Share: the live region exists from the start, so its later text is announced.
  const status = el('p', '', 'share-status');
  status.setAttribute('role', 'status');
  const manual = el('div', undefined, 'share-manual');
  const actions = el('div', undefined, 'actions');
  actions.append(button(texts.share, shared ? 'button secondary' : 'button', share));
  if (!shared) actions.append(button(texts.takeAgain, 'button secondary', onRestart));
  section.append(actions, status, manual, fourStyles(dict), el('p', dict.notice, 'notice'));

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
