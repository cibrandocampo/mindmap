// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import es from '../../site/i18n/es.js';
import { createLanguagePicker } from '../../site/js/language-picker.js';

function setup() {
  const container = document.createElement('div');
  const onChange = vi.fn();
  const picker = createLanguagePicker(container, { onChange });
  const buttons = () => [...container.querySelectorAll('button')];
  return { container, onChange, picker, buttons };
}

describe('createLanguagePicker', () => {
  it('offers the three languages, each named and tagged in its own language', () => {
    const { picker, buttons } = setup();
    picker.update(en, 'en');
    expect(buttons().map((b) => [b.lastChild.textContent, b.lang])).toEqual([
      ['Galego', 'gl'],
      ['Español', 'es'],
      ['English', 'en'],
    ]);
  });

  it('shows each code first, for narrow screens, so the name starts with what is shown', () => {
    const { picker, buttons } = setup();
    picker.update(en, 'en');
    expect(buttons().map((b) => b.textContent)).toEqual(['GLGalego', 'ESEspañol', 'ENEnglish']);
  });

  it('marks only the current language as pressed', () => {
    const { picker, buttons } = setup();
    picker.update(es, 'es');
    expect(buttons().map((b) => b.getAttribute('aria-pressed'))).toEqual([
      'false',
      'true',
      'false',
    ]);
  });

  it('labels the group in the current language', () => {
    const { container, picker } = setup();
    picker.update(es, 'es');
    const group = container.querySelector('[role="group"]');
    const label = container.querySelector(`#${group.getAttribute('aria-labelledby')}`);
    expect(label.textContent).toBe(es.ui.languageLabel);
  });

  it('reports the chosen language', () => {
    const { picker, buttons, onChange } = setup();
    picker.update(en, 'en');
    buttons()[0].click();
    expect(onChange).toHaveBeenCalledWith('gl');
  });

  it('keeps the same button elements across updates, so focus is not lost', () => {
    const { picker, buttons } = setup();
    picker.update(en, 'en');
    const before = buttons();
    picker.update(es, 'es');
    expect(buttons()).toEqual(before);
  });
});
