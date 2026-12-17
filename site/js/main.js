// Boot and screen routing. Nothing is stored and nothing is fetched: state lives in memory for the
// life of the page.
import { createLanguagePicker } from './language-picker.js';
import { pickLanguage, setLanguage } from './i18n.js';
import { createQuiz } from './quiz.js';
import { renderQuestion } from './screens/question.js';
import { renderResult } from './screens/result.js';
import { renderWelcome } from './screens/welcome.js';
import { defaultColour, percentagesOf, resultFromPercentages } from './scoring.js';
import { copyLink, encodeFragment, parseFragment } from './share.js';

const ADVANCE_DELAY = 300; // ms between choosing an answer and the next situation
const app = document.getElementById('app');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  lang: pickLanguage(navigator.languages ?? []),
  dict: null,
  quiz: null,
  colour: null, // the colour picked in "How to communicate with…"; kept across a language switch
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

/** Leaving for another screen of the page, which `beforeunload` does not see: asks the same. */
function mayLeaveTest() {
  return !(state.quiz?.answered > 0) || confirm(state.dict.ui.leaveTest);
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
        question: quiz.question,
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

function onAnswer(style) {
  const done = state.quiz.answer(style);
  if (done) finish();
  else showQuestion();
  updateLeaveGuard();
}

function onBack() {
  state.quiz.back();
  showQuestion();
}

function finish() {
  const percentages = percentagesOf(state.quiz.answers);
  history.replaceState(null, '', `#${encodeFragment(percentages)}`);
  showResult(percentages, { focus: true });
}

/** The result, the same whether just finished or opened from its link. */
function showResult(percentages, { focus }) {
  state.quiz = null;
  state.colour = defaultColour(resultFromPercentages(percentages), percentages);
  updateLeaveGuard();
  show(
    () =>
      renderResult(app, state.dict, {
        percentages,
        colour: state.colour,
        onColour: (colour) => {
          state.colour = colour;
        },
        onShare: () => copyLink(location.href),
        onRestart: restart,
      }),
    { focus },
  );
}

function clearFragment() {
  history.replaceState(null, '', location.pathname + location.search);
}

/** Take it again: no result in the address, no answers, the welcome screen. */
function restart() {
  clearFragment();
  state.quiz = null;
  updateLeaveGuard();
  showWelcome({ focus: true });
}

/**
 * The logo: the welcome screen without a reload, which would forget the language. From a result, Back
 * returns to it; a half-answered test asks first. Opening it in a new tab stays the browser's business.
 */
function goHome(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  if (!mayLeaveTest()) return;
  if (location.hash) history.pushState(null, '', location.pathname + location.search);
  state.quiz = null;
  updateLeaveGuard();
  showWelcome({ focus: true });
}

/**
 * A valid #r=… shows that result as your own, asking first if a test is half answered (Back can
 * lead here); anything else in the fragment is dropped.
 */
function route({ focus }) {
  const percentages = parseFragment(location.hash);
  if (percentages && mayLeaveTest()) {
    showResult(percentages, { focus });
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
document.getElementById('home').addEventListener('click', goHome);
addEventListener('hashchange', () => route({ focus: true }));
app.dataset.ready = 'true';
