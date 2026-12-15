// One statement with the 1–5 scale. Choosing a value (click, tap, Enter, Space, or keys 1–5 anywhere)
// marks it and, after `delay` ms, calls onAnswer; until then further choices and Back are ignored.
import { t } from '../i18n.js';

const KEYS = ['1', '2', '3', '4', '5'];

export function renderQuestion(root, dict, { id, index, total, value, delay, onAnswer, onBack }) {
  const n = index + 1;
  const events = new AbortController();
  let timer = null;
  let locked = false;

  const section = document.createElement('section');
  section.className = 'question';

  const progressText = document.createElement('p');
  progressText.className = 'progress-text';
  progressText.textContent = t(dict, 'ui.question.progress', { n, total });
  progressText.setAttribute('aria-hidden', 'true');

  const progress = document.createElement('progress');
  progress.max = total;
  progress.value = n;
  progress.setAttribute('aria-label', t(dict, 'ui.question.progressLabel', { n, total }));

  const statement = document.createElement('h1');
  statement.id = 'statement';
  statement.className = 'statement';
  statement.tabIndex = -1;
  statement.textContent = dict.questions[id];

  const group = document.createElement('div');
  group.className = 'scale';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-labelledby', statement.id);

  const buttons = dict.scale.map((label, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.setAttribute('aria-pressed', String(value === i + 1));
    const number = document.createElement('span');
    number.className = 'answer-value';
    number.textContent = String(i + 1);
    const text = document.createElement('span');
    text.textContent = label;
    button.append(number, text);
    button.addEventListener('click', () => choose(i + 1));
    return button;
  });
  group.append(...buttons);

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'button secondary';
  back.textContent = dict.ui.question.back;
  back.disabled = index === 0; // nothing before the first statement; the answers are never dropped
  back.addEventListener('click', () => {
    if (!locked) onBack();
  });

  function choose(chosen) {
    if (locked) return;
    locked = true;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i + 1 === chosen)));
    if (delay > 0) timer = setTimeout(() => onAnswer(chosen), delay);
    else onAnswer(chosen);
  }

  root.ownerDocument.addEventListener(
    'keydown',
    (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      const chosen = KEYS.indexOf(event.key) + 1;
      if (chosen > 0) choose(chosen);
    },
    { signal: events.signal },
  );

  section.append(progressText, progress, statement, group, back);
  root.replaceChildren(section);

  return {
    focus: () => statement.focus(),
    dispose() {
      events.abort();
      clearTimeout(timer);
    },
  };
}
