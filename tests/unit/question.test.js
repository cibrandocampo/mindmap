// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import { QUESTIONS } from '../../site/js/questions.js';
import { renderQuestion } from '../../site/js/screens/question.js';

const QUESTION = QUESTIONS[6]; // q07, shown as C, I, S, D
let screen;

function render(options = {}) {
  const root = document.createElement('main');
  document.body.append(root);
  const props = {
    question: QUESTION,
    index: 6,
    total: 25,
    value: undefined,
    delay: 0,
    onAnswer: vi.fn(),
    onBack: vi.fn(),
    ...options,
  };
  screen = renderQuestion(root, en, props);
  const answers = () => [...root.querySelectorAll('.answers button')];
  const back = () =>
    [...root.querySelectorAll('button')].find((b) => b.textContent === en.ui.question.back);
  return { root, props, answers, back };
}

function press(key, init = {}) {
  document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...init }));
}

afterEach(() => {
  screen?.dispose();
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe('renderQuestion', () => {
  it('shows the situation as the heading, labelling the group of four answers', () => {
    const { root, answers } = render();
    const heading = root.querySelector('h1');
    expect(heading.textContent).toBe(en.questions.q07.situation);
    const group = root.querySelector('[role="group"]');
    expect(group.getAttribute('aria-labelledby')).toBe(heading.id);
    expect(answers().map((b) => b.textContent)).toEqual(
      ['C', 'I', 'S', 'D'].map((style, i) => `${i + 1}${en.questions.q07[style]}`),
    );
  });

  it('shows progress as "7 / 25" and names the bar "Situation 7 of 25"', () => {
    const { root } = render();
    expect(root.querySelector('.progress-text').textContent).toBe('7 / 25');
    const progress = root.querySelector('progress');
    expect([progress.value, progress.max]).toEqual([7, 25]);
    expect(progress.getAttribute('aria-label')).toBe('Situation 7 of 25');
  });

  it('marks the current answer as pressed', () => {
    const { answers } = render({ value: 'D' });
    expect(answers().map((b) => b.getAttribute('aria-pressed'))).toEqual([
      'false',
      'false',
      'false',
      'true',
    ]);
  });

  it('answers with the style of the clicked button, marking it', () => {
    const { answers, props } = render({ value: 'C' });
    answers()[2].click();
    expect(props.onAnswer).toHaveBeenCalledWith('S');
    expect(answers().map((b) => b.getAttribute('aria-pressed'))).toEqual([
      'false',
      'false',
      'true',
      'false',
    ]);
  });

  it('answers with the keys 1 to 4, in the order shown, anywhere on the page', () => {
    const { props } = render();
    press('3');
    expect(props.onAnswer).toHaveBeenCalledWith('S');
  });

  it('ignores other keys, modified keys and held keys', () => {
    const { props } = render();
    press('0');
    press('5');
    press('a');
    press('2', { ctrlKey: true });
    press('2', { metaKey: true });
    press('2', { altKey: true });
    press('2', { repeat: true });
    expect(props.onAnswer).not.toHaveBeenCalled();
  });

  it('waits for the delay before answering, and ignores choices and Back meanwhile', () => {
    vi.useFakeTimers();
    const { answers, back, props } = render({ delay: 300 });
    answers()[3].click();
    press('1');
    back().click();
    vi.advanceTimersByTime(299);
    expect(props.onAnswer).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(props.onAnswer).toHaveBeenCalledTimes(1);
    expect(props.onAnswer).toHaveBeenCalledWith('D');
    expect(props.onBack).not.toHaveBeenCalled();
  });

  it('Back calls onBack', () => {
    const { back, props } = render();
    back().click();
    expect(props.onBack).toHaveBeenCalledTimes(1);
  });

  it('Back is disabled on the first situation', () => {
    expect(render({ index: 0, question: QUESTIONS[0] }).back().disabled).toBe(true);
  });

  it('moves focus to the situation', () => {
    const { root } = render();
    screen.focus();
    expect(document.activeElement).toBe(root.querySelector('h1'));
  });

  it('stops listening and cancels a pending answer once disposed', () => {
    vi.useFakeTimers();
    const { answers, props } = render({ delay: 300 });
    answers()[0].click();
    screen.dispose();
    vi.advanceTimersByTime(300);
    press('2');
    expect(props.onAnswer).not.toHaveBeenCalled();
  });

  it('never parses dictionary text as HTML', () => {
    const markup = '<b>x</b>';
    const dict = {
      ...en,
      ui: { ...en.ui, question: { ...en.ui.question, back: markup } },
      questions: { q07: { situation: markup, D: markup, I: markup, S: markup, C: markup } },
    };
    const root = document.createElement('main');
    screen = renderQuestion(root, dict, {
      question: QUESTION,
      index: 6,
      total: 25,
      delay: 0,
      onAnswer() {},
      onBack() {},
    });
    expect(root.querySelector('b')).toBeNull();
    expect(root.querySelector('h1').textContent).toBe(markup);
  });
});
