// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import en from '../../site/i18n/en.js';
import es from '../../site/i18n/es.js';
import gl from '../../site/i18n/gl.js';
import { LANGS, pickLanguage, setLanguage, t } from '../../site/js/i18n.js';
import { QUESTIONS, STYLES } from '../../site/js/questions.js';

const DICTS = { gl, es, en };

/** Every leaf path of a dictionary, arrays included by index, in order. */
function paths(node, prefix = '') {
  if (typeof node !== 'object') return [prefix];
  return Object.entries(node).flatMap(([key, value]) =>
    paths(value, prefix ? `${prefix}.${key}` : key),
  );
}

function leaves(node) {
  return typeof node === 'object' ? Object.values(node).flatMap(leaves) : [node];
}

describe('the language files', () => {
  it('cover the three languages', () => {
    expect(LANGS).toEqual(['gl', 'es', 'en']);
  });

  it.each(['es', 'en'])('%s has exactly the same keys, in the same order, as gl', (lang) => {
    expect(paths(DICTS[lang])).toEqual(paths(gl));
  });

  it.each(LANGS)('%s has no empty or non-string text', (lang) => {
    const bad = leaves(DICTS[lang]).filter((v) => typeof v !== 'string' || v.trim() === '');
    expect(bad).toEqual([]);
  });

  it.each(LANGS)('%s has a situation and one answer per style for every question id', (lang) => {
    const { questions } = DICTS[lang];
    expect(Object.keys(questions)).toEqual(QUESTIONS.map((q) => q.id));
    for (const q of Object.values(questions)) {
      expect(Object.keys(q)).toEqual(['situation', ...STYLES]);
      expect(q.situation).toMatch(/\?$/);
    }
  });

  const answersIn = (lang) =>
    Object.values(DICTS[lang].questions).flatMap((q) => STYLES.map((s) => q[s]));

  it.each(LANGS)('%s never repeats an answer', (lang) => {
    const answers = answersIn(lang);
    expect(new Set(answers).size).toBe(answers.length);
  });

  it.each(LANGS)('%s never ends an answer with a period', (lang) => {
    const answers = answersIn(lang);
    expect(answers.filter((a) => a.endsWith('.'))).toEqual([]);
  });

  it.each(LANGS)('%s describes every style: colour, name, texts, a good and a bad day', (lang) => {
    for (const style of STYLES) {
      const s = DICTS[lang].styles[style];
      expect(Object.keys(s)).toEqual([
        'colour',
        'name',
        'tagline',
        'description',
        'goodDay',
        'badDay',
      ]);
      expect(s.goodDay).toHaveLength(3);
      expect(s.badDay).toHaveLength(3);
    }
  });

  it.each(LANGS)('%s has a pair text for each colour with each colour, itself included', (lang) => {
    const { pairs } = DICTS[lang];
    expect(Object.keys(pairs)).toEqual(STYLES);
    for (const you of STYLES) {
      expect(Object.keys(pairs[you])).toEqual(STYLES);
      for (const other of STYLES) {
        const pair = pairs[you][other];
        expect(Object.keys(pair)).toEqual(['communicate', 'theirBadDay', 'clash', 'complement']);
        expect(pair.communicate).toHaveLength(3);
      }
    }
  });

  it.each(LANGS)('%s gives the four styles four different colours', (lang) => {
    const colours = STYLES.map((style) => DICTS[lang].styles[style].colour);
    expect(new Set(colours).size).toBe(4);
  });

  it.each(LANGS)('%s fills every placeholder the screens use', (lang) => {
    const dict = DICTS[lang];
    expect(t(dict, 'ui.question.progressLabel', { n: 1, total: 25 })).not.toMatch(/[{}]/);
    const vars = { D: 1, I: 2, S: 3, C: 4, result: 'R' };
    expect(t(dict, 'ui.result.chartDesc', vars)).not.toMatch(/[{}]/);
    expect(t(dict, 'ui.styleLabel', { colour: 'C', name: 'N' })).not.toMatch(/[{}]/);
    const sums = { D: 'd', I: 'i', S: 's', C: 'c', value: '+1', side: 'x' };
    expect(t(dict, 'ui.result.howPace', sums)).not.toMatch(/[{}]/);
    expect(t(dict, 'ui.result.howFocus', sums)).not.toMatch(/[{}]/);
    expect(t(dict, 'ui.result.howResult', { result: 'r' })).not.toMatch(/[{}]/);
  });
});

describe('pickLanguage', () => {
  it.each([
    [['gl-ES'], 'gl'],
    [['es-AR', 'gl'], 'es'],
    [['fr', 'en-GB'], 'en'],
    [['fr'], 'en'],
    [[], 'en'],
    [['GL'], 'gl'],
  ])('%j → %s', (languages, expected) => {
    expect(pickLanguage(languages)).toBe(expected);
  });
});

describe('t', () => {
  const dict = { a: { b: 'Hello {name}, {name}!' }, list: ['x'] };

  it('looks up a dotted key and fills placeholders', () => {
    expect(t(dict, 'a.b', { name: 'Ana' })).toBe('Hello Ana, Ana!');
  });

  it('throws on a missing key', () => {
    expect(() => t(dict, 'a.c')).toThrow('Missing text: a.c');
  });

  it('throws when the key is not a string', () => {
    expect(() => t(dict, 'list')).toThrow('Missing text: list');
  });

  it('throws on a placeholder without a value', () => {
    expect(() => t(dict, 'a.b')).toThrow('Missing value for {name} in a.b');
  });
});

describe('setLanguage', () => {
  it('sets the document language and title, and returns the dictionary', () => {
    const dict = setLanguage('gl');
    expect(document.documentElement.lang).toBe('gl');
    expect(document.title).toBe(gl.ui.documentTitle);
    expect(dict).toBe(gl);
  });

  it('returns deeply frozen dictionaries', () => {
    const dict = setLanguage('es');
    expect(Object.isFrozen(dict.styles.D.goodDay)).toBe(true);
  });

  it('throws on an unknown language', () => {
    expect(() => setLanguage('fr')).toThrow('Unknown language: fr');
  });
});
