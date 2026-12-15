// The language toggles in the header: one button per language, the current one pressed. Built once;
// update() changes texts and state in place so focus stays on the button the user pressed.
import { LANGS } from './i18n.js';

export function createLanguagePicker(container, { onChange }) {
  const label = document.createElement('span');
  label.id = 'language-label';
  label.className = 'visually-hidden';

  const group = document.createElement('div');
  group.className = 'languages';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-labelledby', label.id);

  const buttons = LANGS.map((lang) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'language';
    button.lang = lang; // each name is written in its own language
    button.addEventListener('click', () => onChange(lang));
    return button;
  });
  group.append(...buttons);
  container.replaceChildren(label, group);

  return {
    update(dict, current) {
      label.textContent = dict.ui.languageLabel;
      buttons.forEach((button, i) => {
        button.textContent = dict.ui.languages[LANGS[i]];
        button.setAttribute('aria-pressed', String(LANGS[i] === current));
      });
    },
  };
}
