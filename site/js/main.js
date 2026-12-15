// Boot and screen routing. Nothing is stored and nothing is fetched: state lives in memory for the
// life of the page.
import { createLanguagePicker } from './language-picker.js';
import { pickLanguage, setLanguage } from './i18n.js';
import { createQuiz } from './quiz.js';
import { renderQuestion } from './screens/question.js';
import { renderResult } from './screens/result.js';
import { renderWelcome } from './screens/welcome.js';
import { defaultColour, resultFromPercentages, styleScores, toPercentages } from './scoring.js';
import { encodeFragment, parseFragment, shareLink } from './share.js';

const ADVANCE_DELAY = 300; // ms between choosing an answer and the next statement
const app = document.getElementById('app');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  lang: pickLanguage(navigator.languages ?? []),
  dict: null,
  quiz: null,
  colour: null, // "Your colour" on the result screen; kept across a language switch
  screen: null, // what the current render returned: { focus, dispose? }
  render: null, // re-renders the current screen in the current language
};

/** Shows a screen; `focus` moves focus into it (on navigation, not on first load or language change). */
function show(render, { focus }) {
  state.render = () => {
    state.screen?.dispose?.();
    state.screen = render();
  };
  state.render();
  if (focus) state.screen.focus();
}

// Asks before leaving while a test is half answered.
function confirmLeave(event) {
  event.preventDefault();
}

function updateLeaveGuard() {
  if (state.quiz?.answered > 0) addEventListener('beforeunload', confirmLeave);
  else removeEventListener('beforeunload', confirmLeave);
}

function showWelcome({ focus }) {
  show(() => renderWelcome(app, state.dict, { onStart: startQuiz }), { focus });
}

function startQuiz() {
  state.quiz = createQuiz();
  showQuestion();
}

function showQuestion() {
  const { quiz } = state;
  show(
    () =>
      renderQuestion(app, state.dict, {
        id: quiz.question.id,
        index: quiz.index,
        total: quiz.total,
        value: quiz.answers[quiz.question.id],
        delay: reducedMotion.matches ? 0 : ADVANCE_DELAY,
        onAnswer,
        onBack,
      }),
    { focus: true },
  );
}

function onAnswer(value) {
  const done = state.quiz.answer(value);
  if (done) finish();
  else showQuestion();
  updateLeaveGuard();
}

function onBack() {
  state.quiz.back();
  showQuestion();
}

function finish() {
  const percentages = toPercentages(styleScores(state.quiz.answers));
  state.quiz = null;
  state.colour = defaultColour(resultFromPercentages(percentages), percentages);
  history.replaceState(null, '', `#${encodeFragment(percentages)}`);
  showResult(percentages, { shared: false, focus: true });
}

function showResult(percentages, { shared, focus }) {
  show(
    () =>
      renderResult(app, state.dict, {
        percentages,
        shared,
        url: location.href,
        colour: state.colour,
        onColour: (colour) => {
          state.colour = colour;
        },
        onShare: () => shareLink(location.href, state.dict.ui.result.shareTitle),
        onRestart: restart,
      }),
    { focus },
  );
}

function clearFragment() {
  history.replaceState(null, '', location.pathname + location.search);
}

/** Take it again / Take the test: no result in the address, no answers, the welcome screen. */
function restart() {
  clearFragment();
  state.quiz = null;
  state.colour = null;
  updateLeaveGuard();
  showWelcome({ focus: true });
}

/** A valid #r=… shows that result as shared; anything else in the fragment is dropped. */
function route({ focus }) {
  const percentages = parseFragment(location.hash);
  if (percentages) {
    state.quiz = null;
    state.colour = null;
    updateLeaveGuard();
    showResult(percentages, { shared: true, focus });
    return;
  }
  if (location.hash) clearFragment();
  if (!state.quiz) showWelcome({ focus });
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
route({ focus: false });
addEventListener('hashchange', () => route({ focus: true }));
app.dataset.ready = 'true';
