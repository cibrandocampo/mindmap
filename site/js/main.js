// Boot and screen routing. Nothing is stored and nothing is fetched: state lives in memory for the
// life of the page.
import { createLanguagePicker } from './language-picker.js';
import { pickLanguage, setLanguage } from './i18n.js';
import { renderWelcome } from './screens/welcome.js';

const app = document.getElementById('app');

const state = {
  lang: pickLanguage(navigator.languages ?? []),
  dict: null,
  render: null, // re-renders the current screen in the current language
};

function showWelcome() {
  state.render = () => renderWelcome(app, state.dict, { onStart: () => {} });
  state.render();
}

const picker = createLanguagePicker(document.getElementById('language'), {
  onChange(lang) {
    state.lang = lang;
    state.dict = setLanguage(lang);
    picker.update(state.dict, lang);
    state.render();
  },
});

state.dict = setLanguage(state.lang);
picker.update(state.dict, state.lang);
showWelcome();
app.dataset.ready = 'true';
