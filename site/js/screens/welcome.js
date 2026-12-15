// Welcome screen: what the test is, how long it takes, the privacy promise, Start.
import { quadrantMark } from '../chart.js';

function paragraph(text, className) {
  const p = document.createElement('p');
  p.textContent = text;
  if (className) p.className = className;
  return p;
}

export function renderWelcome(root, dict, { onStart }) {
  const { welcome } = dict.ui;

  const section = document.createElement('section');
  section.className = 'welcome stack';

  const title = document.createElement('h1');
  title.textContent = welcome.title;
  title.tabIndex = -1;

  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'button';
  start.textContent = welcome.start;
  start.addEventListener('click', onStart);

  section.append(
    quadrantMark(),
    title,
    paragraph(welcome.intro),
    paragraph(welcome.length, 'muted'),
    paragraph(welcome.privacy, 'muted'),
    start,
  );
  root.replaceChildren(section);
  return { focus: () => title.focus() };
}
