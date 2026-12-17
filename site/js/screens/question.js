// One situation with its four answers, in the order the bank gives. Choosing one (click, tap, Enter,
// Space, or keys 1–4 anywhere) marks it and, after `delay` ms, calls onAnswer with its style; until then
// further choices and Back are ignored.
import { t } from '../i18n.js';

const KEYS = ['1', '2', '3', '4'];

export function renderQuestion(
  root,
  dict,
  { question, index, total, value, delay, onAnswer, onBack },
) {
  const texts = dict.questions[question.id];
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

  const situation = document.createElement('h1');
  situation.id = 'situation';
  situation.className = 'situation';
  situation.tabIndex = -1;
  situation.textContent = texts.situation;

  const group = document.createElement('div');
  group.className = 'answers';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-labelledby', situation.id);

  const buttons = question.order.map((style, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.setAttribute('aria-pressed', String(value === style));
    const number = document.createElement('span');
    number.className = 'answer-value';
    number.textContent = String(i + 1);
    const text = document.createElement('span');
    text.textContent = texts[style];
    button.append(number, text);
    button.addEventListener('click', () => choose(style));
    return button;
  });
  group.append(...buttons);

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'button secondary';
  back.textContent = dict.ui.question.back;
  back.disabled = index === 0; // nothing before the first situation; the answers are never dropped
  back.addEventListener('click', () => {
    if (!locked) onBack();
  });

  function choose(chosen) {
    if (locked) return;
    locked = true;
    buttons.forEach((button, i) =>
      button.setAttribute('aria-pressed', String(question.order[i] === chosen)),
    );
    if (delay > 0) timer = setTimeout(() => onAnswer(chosen), delay);
    else onAnswer(chosen);
  }

  root.ownerDocument.addEventListener(
    'keydown',
    (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      const chosen = question.order[KEYS.indexOf(event.key)];
      if (chosen) choose(chosen);
    },
    { signal: events.signal },
  );

  section.append(progressText, progress, situation, group, back);
  root.replaceChildren(section);

  return {
    focus: () => situation.focus(),
    dispose() {
      events.abort();
      clearTimeout(timer);
    },
  };
}
