// Result screen. Minimal for now: the result in words and the four percentages.
import { STYLES } from '../questions.js';
import { t } from '../i18n.js';
import { resultFromPercentages } from '../scoring.js';

/** The result in words: a style name, "Between A and B" or the balanced title. */
export function resultTitle(dict, result) {
  if (result.kind === 'balanced') return dict.results.balanced.title;
  if (result.kind === 'between') {
    const [a, b] = result.styles.map((style) => dict.styles[style].name);
    return t(dict, 'results.between', { a, b });
  }
  return dict.styles[result.style].name;
}

export function renderResult(root, dict, percentages) {
  const section = document.createElement('section');
  section.className = 'result stack';

  const title = document.createElement('h1');
  title.tabIndex = -1;
  title.textContent = resultTitle(dict, resultFromPercentages(percentages));

  const list = document.createElement('ul');
  for (const style of STYLES) {
    const item = document.createElement('li');
    item.textContent = `${dict.styles[style].name}: ${percentages[style]}%`;
    list.append(item);
  }

  section.append(title, list);
  root.replaceChildren(section);
  return { focus: () => title.focus() };
}
