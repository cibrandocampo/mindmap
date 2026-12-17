import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../../site/js/questions.js';
import { createQuiz } from '../../site/js/quiz.js';

describe('createQuiz', () => {
  it('starts on the first of the 25 situations with no answers', () => {
    const quiz = createQuiz();
    expect([quiz.index, quiz.total, quiz.question.id, quiz.answered]).toEqual([0, 25, 'q01', 0]);
    expect(quiz.answers).toEqual({});
  });

  it('records an answer and moves to the next situation', () => {
    const quiz = createQuiz();
    expect(quiz.answer('S')).toBe(false);
    expect([quiz.index, quiz.question.id]).toEqual([1, 'q02']);
    expect(quiz.answers).toEqual({ q01: 'S' });
  });

  it('goes back without forgetting, and changing an answer keeps the later ones', () => {
    const quiz = createQuiz();
    quiz.answer('D');
    quiz.answer('I');
    quiz.answer('S');
    quiz.back();
    quiz.back();
    expect(quiz.question.id).toBe('q02');
    expect(quiz.answers.q02).toBe('I');
    quiz.answer('C');
    expect(quiz.question.id).toBe('q03');
    expect(quiz.answers).toEqual({ q01: 'D', q02: 'C', q03: 'S' });
  });

  it('does not go back past the first situation', () => {
    const quiz = createQuiz();
    quiz.back();
    expect(quiz.index).toBe(0);
  });

  it('reports completion on the last answer and stays on it', () => {
    const quiz = createQuiz();
    const done = QUESTIONS.map(() => quiz.answer('D'));
    expect(done.filter(Boolean)).toHaveLength(1);
    expect(done.at(-1)).toBe(true);
    expect([quiz.index, quiz.answered]).toEqual([24, 25]);
  });

  it('hands out copies of the answers', () => {
    const quiz = createQuiz();
    quiz.answers.q01 = 'C';
    expect(quiz.answers).toEqual({});
  });
});
