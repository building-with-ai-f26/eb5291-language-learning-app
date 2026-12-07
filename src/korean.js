import { koreanLevels } from './korean-content.js';
import { createHangulGuide } from './hangul.js';
import { createCourseProgress } from './course-progress.js';
import { lessonQuestions, lessonPassPercent, lessonTestLength, practiceLength } from './korean-practice.js';
import { shuffle } from './shuffle.js';
import { createTileBuilder, matchesAnswer } from './tiles.js';

const progressKey = 'word-of-mouth.korean-progress';
const feed = document.querySelector('#korean-feed');
const sidebar = document.querySelector('#korean-level-nav');
const dashboardProgress = document.querySelector('#korean-progress');
const dashboardButton = document.querySelector('#continue-korean');

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

const completed = new Set(readProgress());
// Level 1's chart is new. Keep the previous IDs for practices people already did.
const lessonId = (level, lesson) => level === 0 ? (lesson === 0 ? 'chart' : lesson - 1) : lesson;
const lessonKey = (level, lesson) => `lesson-${level}-${lessonId(level, lesson)}`;
const lessonTestKey = (level, lesson) => `lesson-test-${level}-${lessonId(level, lesson)}`;
const reviewKey = (level) => `review-${level}`;

function saveCompletion(key) {
  completed.add(key);
  try {
    // Merge completions from other tabs before saving.
    for (const item of readProgress()) completed.add(item);
    localStorage.setItem(progressKey, JSON.stringify([...completed]));
  } catch {
    // Progress remains available for the current visit.
  }
}

export function updateKoreanDashboard() {
  const reviewed = koreanLevels.filter((_, index) => completed.has(reviewKey(index))).length;
  dashboardProgress.textContent = `${reviewed} of ${koreanLevels.length} level quizzes passed`;
  dashboardButton.textContent = completed.size ? 'Continue Korean' : 'Start Korean';
}

function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, action, className = 'vocabulary-button') {
  const control = element('button', text, className);
  control.type = 'button';
  if (action) control.addEventListener('click', action);
  return control;
}

function heading(tag, text, className) {
  const title = element(tag, text, className);
  title.tabIndex = -1;
  return title;
}

function koreanText(tag, text, className) {
  const node = element(tag, text, className);
  node.lang = 'ko';
  return node;
}

function showPage(title, ...content) {
  stopSpeech();
  feed.replaceChildren(title, ...content);
  title.focus();
}

function levelRow(level, index) {
  const row = element('li');
  const open = button('', () => openLevel(index), 'level level-button course-row');
  const label = element('span', `Level ${index + 1}`, 'level-label');
  const name = element('span', level.title, 'level-title');
  const description = element('span', level.description, 'level-description');
  const text = element('span');
  text.append(label, name, description);
  const passed = completed.has(reviewKey(index));
  const status = element('span', '', 'course-row-end');
  const action = element('span', passed ? 'Revisit' : 'Open', 'course-action');
  status.append(element('span', passed ? 'Quiz passed' : `${level.lessons.length} lessons`), action);
  open.append(text, status);
  row.append(open);
  return row;
}

export function openKoreanPath() {
  for (const item of readProgress()) completed.add(item);
  selectCoursePage();
  const title = heading('h1', 'Korean ', 'course-title');
  title.append(koreanText('span', '한국어', 'korean-title-script'));
  const intro = element('p', 'Start with Hangul or jump to a level that matches what you already know.');
  const levels = element('ol', '', 'levels course-rows');
  levels.append(...koreanLevels.map(levelRow));
  showPage(title, intro, levels);
}

function setLevelExpanded(group, expanded) {
  group.querySelector('.korean-level-toggle').setAttribute('aria-expanded', String(expanded));
  group.querySelector('.korean-level-items').hidden = !expanded;
}

function selectCoursePage(levelIndex, selector = '#korean-learning-path', lessonIndex) {
  document.querySelector('#korean-course [aria-current="page"]')?.removeAttribute('aria-current');
  for (const [index, group] of Array.from(sidebar.children).entries()) {
    setLevelExpanded(group, index === levelIndex);
  }
  const parent = levelIndex === undefined ? document : sidebar.children[levelIndex];
  parent.querySelector(selector).setAttribute('aria-current', 'page');
  updateCourseProgress(levelIndex, lessonIndex, selector === '.korean-sidebar-quiz');
}

function openLevel(levelIndex) {
  selectCoursePage(levelIndex, '.korean-level-overview');
  const level = koreanLevels[levelIndex];
  const title = heading('h1', level.title, 'course-title');
  const guide = levelIndex === 0 ? null : patternGuide(level);
  const lessons = element('ol', '', 'korean-lesson-list');
  for (const [lessonIndex, lesson] of level.lessons.entries()) {
    const item = element('li');
    const row = element('div', '', 'korean-lesson-row');
    const open = button(lesson.title, () => openLesson(levelIndex, lessonIndex), 'level-button course-resource');
    const done = completed.has(lessonKey(levelIndex, lessonIndex));
    const practice = lessonPracticeButton(levelIndex, lessonIndex);
    const passed = completed.has(lessonTestKey(levelIndex, lessonIndex));
    if (done || passed) open.append(element('span', passed ? 'Test passed' : 'Practiced', 'course-action'));
    row.append(open, practice, lessonTestButton(levelIndex, lessonIndex));
    item.append(row);
    lessons.append(item);
  }
  const passed = completed.has(reviewKey(levelIndex));
  const quiz = element('section', '', 'korean-quiz-entry');
  quiz.append(element('h2', 'Level quiz'), element('p', `${level.review.length} questions with feedback after each answer.`),
    button(passed ? 'Retake level quiz' : 'Take level quiz', () => openExercise(levelIndex)));
  const instructions = element('p', `Each lesson has ${practiceLength} randomized practice questions and a ${lessonTestLength}-question test. Score at least ${lessonPassPercent}% to pass.`);
  showPage(title, element('p', level.description), element('h2', 'Lessons and practice'), instructions,
    lessons, ...(guide ? [guide] : []), quiz);
}

function patternGuide(level) {
  const guide = element('section', '', 'korean-pattern-guide');
  guide.append(element('h2', 'Patterns in this level'),
    element('p', 'Open a pattern for its formation rule and a spoken example.'));
  for (const lesson of level.lessons) {
    const item = element('details', '', 'korean-pattern');
    const summary = element('summary');
    summary.append(koreanText('strong', lesson.pattern), element('span', lesson.title));
    const [phrase, translation] = lesson.examples[0];
    const sample = element('div', '', 'korean-pattern-sample');
    sample.append(koreanText('strong', phrase), element('span', translation),
      ...speechControls(phrase, `Listen to the Korean for “${translation}”`));
    item.append(summary, element('p', lesson.rule), sample);
    guide.append(item);
  }
  const vocabulary = element('details', '', 'korean-pattern');
  const terms = element('dl', '', 'korean-level-vocabulary');
  for (const [word, meaning] of level.vocabulary) {
    const entry = element('div');
    const definition = element('dd', meaning);
    entry.append(koreanText('dt', word), definition,
      ...speechControls(word, `Listen to the Korean for “${meaning}”`));
    terms.append(entry);
  }
  vocabulary.append(element('summary', 'Vocabulary in this level'), terms);
  guide.append(vocabulary);
  return guide;
}

function stopSpeech() {
  window.speechSynthesis?.cancel();
}

function speechControls(phrase, label, buttonLabel = 'Listen') {
  const status = element('p', '', 'korean-audio-status');
  status.setAttribute('role', 'status');
  const audio = button(buttonLabel, () => {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find(({ lang }) => /^ko(?:[-_]|$)/i.test(lang));
    if (!voice) {
      status.textContent = 'Korean audio needs a Korean voice on this device.';
      return;
    }
    stopSpeech();
    status.textContent = '';
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.85;
    utterance.onerror = ({ error }) => {
      if (error !== 'canceled' && error !== 'interrupted') {
        status.textContent = 'Audio couldn’t play. Try again.';
      }
    };
    speech.speak(utterance);
  });
  audio.setAttribute('aria-label', label);
  return [audio, status];
}

function workedExample([phrase, translation, explanation]) {
  const example = element('article', '', 'korean-example');
  const text = koreanText('p', phrase, 'korean-example-phrase');
  const meaning = element('p', translation);
  const detail = element('details');
  detail.append(element('summary', 'How it works'), element('p', explanation));
  example.append(text, meaning, ...speechControls(phrase, `Listen to the Korean for “${translation}”`), detail);
  return example;
}

function openLesson(levelIndex, lessonIndex) {
  selectCoursePage(levelIndex, `[data-korean-lesson="${lessonIndex}"]`, lessonIndex);
  const level = koreanLevels[levelIndex];
  const lesson = level.lessons[lessonIndex];
  const title = heading('h1', lesson.title, 'course-title');
  const back = button(`← ${level.title}`, () => openLevel(levelIndex));
  const actions = element('div', '', 'korean-actions');
  actions.append(button('Practice this lesson', () => openExercise(levelIndex, lessonIndex)), lessonTestButton(levelIndex, lessonIndex));
  if (lesson.chart) {
    showPage(title, back, createHangulGuide(speechControls), actions);
    return;
  }
  const examples = element('section', '', 'korean-examples');
  examples.setAttribute('aria-label', 'Worked examples');
  examples.append(...lesson.examples.map(workedExample));
  if (lessonIndex + 1 < level.lessons.length) {
    actions.append(button('Next lesson', () => openLesson(levelIndex, lessonIndex + 1)));
  } else {
    actions.append(button('Take level quiz', () => openExercise(levelIndex)));
  }
  showPage(title, back, element('h2', levelIndex === 0 ? 'How to read it' : 'How to form it'),
    element('p', lesson.rule, 'korean-rule'), element('h2', 'Worked examples'), examples, actions);
}

function openExercise(levelIndex, lessonIndex, isTest = false) {
  const isLevelQuiz = lessonIndex === undefined;
  const activity = isTest ? 'test' : 'practice';
  const selector = isLevelQuiz ? '.korean-sidebar-quiz' : `[data-korean-${activity}="${lessonIndex}"]`;
  selectCoursePage(levelIndex, selector, lessonIndex);
  const level = koreanLevels[levelIndex];
  const lesson = level.lessons[lessonIndex];
  const questions = isLevelQuiz ? level.review : lessonQuestions(levelIndex, lessonIndex, isTest);
  const title = isLevelQuiz ? `${level.title} quiz` : `${isTest ? 'Test' : 'Practice'}: ${lesson.title}`;
  const back = () => isLevelQuiz ? openLevel(levelIndex) : openLesson(levelIndex, lessonIndex);
  let correct = 0;

  function finish() {
    const passed = correct * 100 >= questions.length * (isTest ? lessonPassPercent : 100);
    if (isLevelQuiz && passed) saveCompletion(reviewKey(levelIndex));
    if (isTest && passed) saveCompletion(lessonTestKey(levelIndex, lessonIndex));
    if (!isLevelQuiz && !isTest) saveCompletion(lessonKey(levelIndex, lessonIndex));
    updateCourseProgress(levelIndex, lessonIndex, isLevelQuiz);
    const message = isLevelQuiz ? (passed ? 'Level quiz passed.' : 'Review the examples and try again.')
      : isTest ? (passed ? 'Lesson test passed.' : `You need ${lessonPassPercent}% to pass. Practice and try again.`)
      : 'Practice complete. Take the lesson test when you’re ready.';
    const actions = element('div', '', 'korean-actions');
    actions.append(button('Try again', () => openExercise(levelIndex, lessonIndex, isTest)));
    if (!isLevelQuiz && !isTest) {
      actions.append(lessonTestButton(levelIndex, lessonIndex));
    } else if (isTest && !passed) {
      actions.append(lessonPracticeButton(levelIndex, lessonIndex));
    } else if (isTest && lessonIndex + 1 < level.lessons.length) {
      actions.append(button('Next lesson', () => openLesson(levelIndex, lessonIndex + 1)));
    } else if (isTest) {
      actions.append(button('Take level quiz', () => openExercise(levelIndex)));
    } else if (passed && levelIndex + 1 < koreanLevels.length) {
      actions.append(button('Next level', () => openLevel(levelIndex + 1)));
    }
    actions.append(button(isLevelQuiz ? 'Back to level' : 'Back to lesson', back));
    showPage(heading('h1', `${correct} of ${questions.length} correct`, 'course-title'),
      element('p', message), actions);
  }

  function showQuestion(index) {
    const question = questions[index];
    const card = element('section', '', 'korean-question');
    card.setAttribute('aria-labelledby', 'korean-question-title');
    const prompt = element('h2', question.prompt);
    prompt.id = 'korean-question-title';
    const feedback = element('p', '', 'korean-feedback');
    feedback.setAttribute('role', 'status');
    const advance = button(index + 1 === questions.length ? 'See results' : 'Next question',
      () => index + 1 === questions.length ? finish() : showQuestion(index + 1));
    advance.hidden = true;

    function evaluate(isCorrect, answer) {
      if (isCorrect) correct += 1;
      feedback.dataset.result = isCorrect ? 'correct' : 'incorrect';
      feedback.append(isCorrect ? 'Correct. ' : 'Correct answer: ');
      if (!isCorrect) {
        feedback.append(/^[가-힣ㄱ-ㅣ]/u.test(answer) ? koreanText('strong', answer) : element('strong', answer), ' ');
      }
      feedback.append(question.explanation);
      advance.hidden = false;
      advance.focus();
    }

    card.append(element('p', `Question ${index + 1} of ${questions.length}`, 'korean-question-count'), prompt);
    if (isTest && index === 0) card.append(element('p', `${lessonPassPercent}% to pass.`));
    if (question.tiles) {
      const selected = element('div', '', 'korean-tile-selection');
      selected.setAttribute('aria-label', 'Selected tiles');
      const available = element('div', '', 'korean-actions');
      available.setAttribute('aria-label', 'Available tiles');
      const check = button('Check sentence', () => {
        builder.lock();
        check.disabled = true;
        evaluate(matchesAnswer(question.tiles, builder.answer()), question.tiles.join(' ') + question.punctuation);
      });
      const builder = createTileBuilder(available, selected, check, feedback);
      builder.reset(question.tiles);
      for (const tile of available.children) tile.lang = 'ko';
      card.append(element('p', 'Choose tiles in order. Select a placed tile to remove it.'), selected, available, check);
    } else {
      const choices = element('div', '', 'korean-actions');
      for (const value of shuffle([question.answer, ...question.alternatives])) {
        const option = button(value, () => {
          for (const control of choices.children) control.disabled = true;
          evaluate(value === question.answer, question.answer);
        });
        if (/^[가-힣ㄱ-ㅣ]/u.test(value)) option.lang = 'ko';
        choices.append(option);
      }
      card.append(choices);
    }

    card.append(feedback, advance);
    showPage(heading('h1', title, 'course-title'), button('← Back', back), card);
  }

  showQuestion(0);
}

document.querySelector('#korean-learning-path').addEventListener('click', openKoreanPath);
document.querySelector('#back-from-korean').addEventListener('click', stopSpeech);

function lessonPracticeButton(levelIndex, lessonIndex, className) {
  const { title } = koreanLevels[levelIndex].lessons[lessonIndex];
  const practice = button('Practice', () => openExercise(levelIndex, lessonIndex), className);
  practice.setAttribute('aria-label', `Practice: ${title}`);
  practice.title = `${practiceLength} randomized questions`;
  return practice;
}

function lessonTestButton(levelIndex, lessonIndex, className) {
  const { title } = koreanLevels[levelIndex].lessons[lessonIndex];
  const test = button('Test', () => openExercise(levelIndex, lessonIndex, true), className);
  test.setAttribute('aria-label', `Test: ${title}`);
  test.title = `${lessonTestLength} questions, ${lessonPassPercent}% to pass`;
  return test;
}

sidebar.append(...koreanLevels.map((level, levelIndex) => {
  const label = `Level ${levelIndex + 1} · ${level.title}`;
  const group = element('div', '', 'korean-nav-level');
  const header = element('div', '', 'korean-nav-level-heading');
  const items = element('ul', '', 'korean-level-items');
  items.id = `korean-level-items-${levelIndex + 1}`;
  const overview = button(label, () => openLevel(levelIndex), 'korean-level-overview');
  const toggle = button('', () => setLevelExpanded(group, items.hidden), 'korean-level-toggle');
  toggle.setAttribute('aria-label', `${label} lessons`);
  toggle.setAttribute('aria-controls', items.id);
  header.append(overview, toggle);

  for (const [lessonIndex, lesson] of level.lessons.entries()) {
    const row = element('li', '', 'korean-nav-lesson');
    const open = button(lesson.title, () => openLesson(levelIndex, lessonIndex), 'korean-sidebar-lesson');
    open.dataset.koreanLesson = lessonIndex;
    const practice = lessonPracticeButton(levelIndex, lessonIndex, 'korean-sidebar-practice');
    practice.dataset.koreanPractice = lessonIndex;
    const test = lessonTestButton(levelIndex, lessonIndex, 'korean-sidebar-test');
    test.dataset.koreanTest = lessonIndex;
    row.append(open, practice, test);
    items.append(row);
  }
  const quiz = element('li');
  quiz.append(button('Level quiz', () => openExercise(levelIndex), 'korean-sidebar-quiz'));
  items.append(quiz);
  group.append(header, items);
  setLevelExpanded(group, false);
  return group;
}));

const updateCourseProgress = createCourseProgress(document.querySelector('#korean-lesson-progress'), {
  language: 'Korean',
  scoreLabel: 'lesson tests',
  levels: koreanLevels.map((level, levelIndex) => ({
    title: level.title,
    open: () => openLevel(levelIndex),
    lessons: level.lessons.map((lesson, lessonIndex) => ({
      title: lesson.title,
      open: () => openLesson(levelIndex, lessonIndex),
      passed: () => completed.has(lessonTestKey(levelIndex, lessonIndex)),
    })),
    quiz: {
      open: () => openExercise(levelIndex),
      passed: () => completed.has(reviewKey(levelIndex)),
    },
  })),
});
