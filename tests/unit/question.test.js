// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import en from '../../site/i18n/en.js';
import { renderQuestion } from '../../site/js/screens/question.js';

let screen;

function render(options = {}) {
  const root = document.createElement('main');
  document.body.append(root);
  const props = {
    id: 'q07',
    index: 6,
    total: 32,
    value: undefined,
    delay: 0,
    onAnswer: vi.fn(),
    onBack: vi.fn(),
    ...options,
  };
  screen = renderQuestion(root, en, props);
  const answers = () => [...root.querySelectorAll('.scale button')];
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
  it('shows the statement as the heading, labelling the group of five answers', () => {
    const { root, answers } = render();
    const heading = root.querySelector('h1');
    expect(heading.textContent).toBe(en.questions.q07);
    const group = root.querySelector('[role="group"]');
    expect(group.getAttribute('aria-labelledby')).toBe(heading.id);
    expect(answers().map((b) => b.textContent)).toEqual(
      en.scale.map((label, i) => `${i + 1}${label}`),
    );
  });

  it('shows progress as "7 / 32" and names the bar "Statement 7 of 32"', () => {
    const { root } = render();
    expect(root.querySelector('.progress-text').textContent).toBe('7 / 32');
    const progress = root.querySelector('progress');
    expect([progress.value, progress.max]).toEqual([7, 32]);
    expect(progress.getAttribute('aria-label')).toBe('Statement 7 of 32');
  });

  it('marks the current answer as pressed', () => {
    const { answers } = render({ value: 4 });
    expect(answers().map((b) => b.getAttribute('aria-pressed'))).toEqual([
      'false',
      'false',
      'false',
      'true',
      'false',
    ]);
  });

  it('answers on click, marking the chosen button', () => {
    const { answers, props } = render({ value: 1 });
    answers()[2].click();
    expect(props.onAnswer).toHaveBeenCalledWith(3);
    expect(answers().map((b) => b.getAttribute('aria-pressed'))).toEqual([
      'false',
      'false',
      'true',
      'false',
      'false',
    ]);
  });

  it('answers with the keys 1 to 5 anywhere on the page', () => {
    const { props } = render();
    press('3');
    expect(props.onAnswer).toHaveBeenCalledWith(3);
  });

  it('ignores other keys, modified keys and held keys', () => {
    const { props } = render();
    press('6');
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
    answers()[4].click();
    press('1');
    back().click();
    vi.advanceTimersByTime(299);
    expect(props.onAnswer).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(props.onAnswer).toHaveBeenCalledTimes(1);
    expect(props.onAnswer).toHaveBeenCalledWith(5);
    expect(props.onBack).not.toHaveBeenCalled();
  });

  it('Back calls onBack', () => {
    const { back, props } = render();
    back().click();
    expect(props.onBack).toHaveBeenCalledTimes(1);
  });

  it('Back is disabled on the first statement', () => {
    expect(render({ index: 0, id: 'q01' }).back().disabled).toBe(true);
  });

  it('moves focus to the statement', () => {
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
      scale: Array(5).fill(markup),
      questions: { q07: markup },
    };
    const root = document.createElement('main');
    screen = renderQuestion(root, dict, {
      id: 'q07',
      index: 6,
      total: 32,
      delay: 0,
      onAnswer() {},
      onBack() {},
    });
    expect(root.querySelector('b')).toBeNull();
    expect(root.querySelector('h1').textContent).toBe(markup);
  });
});
