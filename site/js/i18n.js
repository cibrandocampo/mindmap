// Language choice and text lookup. Every visible string comes from site/i18n/<lang>.js; nothing
// about the language is stored: it is guessed from the browser and changed with the selector.
import en from '../i18n/en.js';
import es from '../i18n/es.js';
import gl from '../i18n/gl.js';

export const LANGS = Object.freeze(['gl', 'es', 'en']);

function deepFreeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

const DICTIONARIES = Object.freeze({ gl: deepFreeze(gl), es: deepFreeze(es), en: deepFreeze(en) });

/** First of `navigator.languages` whose primary subtag is one of LANGS; English otherwise. */
export function pickLanguage(languages) {
  for (const tag of languages) {
    const primary = tag.split('-')[0].toLowerCase();
    if (LANGS.includes(primary)) return primary;
  }
  return 'en';
}

/**
 * Text at a dotted `key` of `dict`, with `{name}` placeholders filled from `vars`. A missing key or
 * placeholder value throws: it is a bug, and the tests catch it.
 */
export function t(dict, key, vars = {}) {
  const text = key.split('.').reduce((node, part) => node?.[part], dict);
  if (typeof text !== 'string') throw new Error(`Missing text: ${key}`);
  return text.replace(/\{(\w+)\}/g, (_, name) => {
    if (!(name in vars)) throw new Error(`Missing value for {${name}} in ${key}`);
    return String(vars[name]);
  });
}

/** Switches the document to `lang` (html lang, title) and returns its dictionary. */
export function setLanguage(lang) {
  const dict = DICTIONARIES[lang];
  if (!dict) throw new Error(`Unknown language: ${lang}`);
  document.documentElement.lang = lang;
  document.title = dict.ui.documentTitle;
  return dict;
}
