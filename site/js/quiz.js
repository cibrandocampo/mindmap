// The test in progress: which situation is showing and the answers so far. Memory only: never
// written to storage or to the URL.
import { QUESTIONS } from './questions.js';

export function createQuiz(questions = QUESTIONS) {
  let index = 0;
  const answers = {};
  return {
    get index() {
      return index;
    },
    get total() {
      return questions.length;
    },
    get question() {
      return questions[index];
    },
    get answers() {
      return { ...answers };
    },
    get answered() {
      return Object.keys(answers).length;
    },
    /** Records the answer to the current situation (the style of the chosen one) and moves on; true once the last is answered. */
    answer(style) {
      answers[questions[index].id] = style;
      if (index === questions.length - 1) return true;
      index += 1;
      return false;
    },
    back() {
      if (index > 0) index -= 1;
    },
  };
}
