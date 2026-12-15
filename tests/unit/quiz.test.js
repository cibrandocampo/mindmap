import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../../site/js/questions.js';
import { createQuiz } from '../../site/js/quiz.js';

describe('createQuiz', () => {
  it('starts on the first of the 32 statements with no answers', () => {
    const quiz = createQuiz();
    expect([quiz.index, quiz.total, quiz.question.id, quiz.answered]).toEqual([0, 32, 'q01', 0]);
    expect(quiz.answers).toEqual({});
  });

  it('records an answer and moves to the next statement', () => {
    const quiz = createQuiz();
    expect(quiz.answer(4)).toBe(false);
    expect([quiz.index, quiz.question.id]).toEqual([1, 'q02']);
    expect(quiz.answers).toEqual({ q01: 4 });
  });

  it('goes back without forgetting, and changing an answer keeps the later ones', () => {
    const quiz = createQuiz();
    quiz.answer(1);
    quiz.answer(2);
    quiz.answer(3);
    quiz.back();
    quiz.back();
    expect(quiz.question.id).toBe('q02');
    expect(quiz.answers.q02).toBe(2);
    quiz.answer(5);
    expect(quiz.question.id).toBe('q03');
    expect(quiz.answers).toEqual({ q01: 1, q02: 5, q03: 3 });
  });

  it('does not go back past the first statement', () => {
    const quiz = createQuiz();
    quiz.back();
    expect(quiz.index).toBe(0);
  });

  it('reports completion on the last answer and stays on it', () => {
    const quiz = createQuiz();
    const done = QUESTIONS.map(() => quiz.answer(3));
    expect(done.filter(Boolean)).toHaveLength(1);
    expect(done.at(-1)).toBe(true);
    expect([quiz.index, quiz.answered]).toEqual([31, 32]);
  });

  it('hands out copies of the answers', () => {
    const quiz = createQuiz();
    quiz.answers.q01 = 5;
    expect(quiz.answers).toEqual({});
  });
});
