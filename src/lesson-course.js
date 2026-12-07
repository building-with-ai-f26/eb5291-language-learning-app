import { progressStore } from './progress-store.js';
import { createCourseProgress } from './course-progress.js';
import { lessonPassPercent, lessonTestLength, practiceLength } from './lesson-settings.js';
import { shuffle } from './shuffle.js';
import { createTileBuilder, matchesAnswer } from './tiles.js';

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

export function createLessonCourse({
  slug, language, languageCode, nativeName, intro, levels, lessonQuestions,
  lessonId = (_, index) => index, renderChart, activate = () => {},
}) {
  const course = document.getElementById(`${slug}-course`);
  const feed = document.getElementById(`${slug}-feed`);
  const sidebar = document.getElementById(`${slug}-level-nav`);
  const pathButton = document.getElementById(`${slug}-learning-path`);

  let completed = progressStore.readCourse(slug);
  let currentPage = [];
  const lessonKey = (level, lesson) => `lesson-${level}-${lessonId(level, lesson)}`;
  const lessonTestKey = (level, lesson) => `lesson-test-${level}-${lessonId(level, lesson)}`;
  const reviewKey = (level) => `review-${level}`;

  function saveCompletion(key) {
    progressStore.record(slug, key);
  }

  function dashboardStatus() {
    return {
      passedLevels: levels.filter((_, index) => completed.has(reviewKey(index))).length,
      passedLessons: levels.reduce((count, level, levelIndex) => count + level.lessons.filter(
        (_, lessonIndex) => completed.has(lessonTestKey(levelIndex, lessonIndex)),
      ).length, 0),
      hasProgress: completed.size > 0,
    };
  }

  function foreignText(tag, text, className) {
    const node = element(tag, text, className);
    node.lang = languageCode;
    return node;
  }

  function showPage(title, ...content) {
    activate();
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
    const status = element('span', '', 'course-row-end');
    const badge = element('span');
    badge.dataset.curriculumReview = index;
    const action = element('span', 'Open', 'course-action');
    status.append(badge, action);
    open.append(text, status);
    row.append(open);
    return row;
  }

  function openPath() {
    completed = progressStore.readCourse(slug);
    selectCoursePage();
    const title = heading('h1', `${language} `, 'course-title');
    title.append(foreignText('span', nativeName, 'curriculum-title-script'));
    const description = element('p', intro);
    const path = element('ol', '', 'levels course-rows');
    path.append(...levels.map(levelRow));
    showPage(title, description, path);
    updateBadges();
  }

  function setLevelExpanded(group, expanded) {
    group.querySelector('.curriculum-level-toggle').setAttribute('aria-expanded', String(expanded));
    group.querySelector('.curriculum-level-items').hidden = !expanded;
  }

  function clearSelection() {
    course.querySelector('.curriculum-nav [aria-current="page"]')?.removeAttribute('aria-current');
    pathButton.removeAttribute('aria-current');
  }

  function selectCoursePage(levelIndex, selector, lessonIndex) {
    clearSelection();
    for (const [index, group] of Array.from(sidebar.children).entries()) {
      setLevelExpanded(group, index === levelIndex);
    }
    const current = levelIndex === undefined ? pathButton : sidebar.children[levelIndex].querySelector(selector);
    current.setAttribute('aria-current', 'page');
    currentPage = [levelIndex, lessonIndex, selector === '.curriculum-sidebar-quiz'];
    updateCourseProgress(...currentPage);
  }

  function openLevel(levelIndex) {
    selectCoursePage(levelIndex, '.curriculum-level-overview');
    const level = levels[levelIndex];
    const title = heading('h1', level.title, 'course-title');
    const guide = level.lessons.some(({ pattern }) => pattern) ? patternGuide(level) : null;
    const lessons = element('ol', '', 'curriculum-lesson-list');
    for (const [lessonIndex, lesson] of level.lessons.entries()) {
      const item = element('li');
      const row = element('div', '', 'curriculum-lesson-row');
      const open = button(lesson.title, () => openLesson(levelIndex, lessonIndex), 'level-button course-resource');
      const badge = element('span', '', 'course-action');
      badge.dataset.curriculumLessonBadge = `${levelIndex}:${lessonIndex}`;
      open.append(badge);
      row.append(open, lessonPracticeButton(levelIndex, lessonIndex), lessonTestButton(levelIndex, lessonIndex));
      item.append(row);
      lessons.append(item);
    }
    const quiz = element('section', '', 'curriculum-quiz-entry');
    const quizButton = button('Take level quiz', () => openExercise(levelIndex));
    quizButton.dataset.curriculumQuiz = levelIndex;
    quiz.append(element('h2', 'Level quiz'), element('p', `${level.review.length} questions with feedback after each answer.`), quizButton);
    const instructions = element('p', `Each lesson has ${practiceLength} randomized practice questions and a ${lessonTestLength}-question test. Score at least ${lessonPassPercent}% to pass.`);
    showPage(title, element('p', level.description), element('h2', 'Lessons and practice'), instructions,
      lessons, ...(guide ? [guide] : []), quiz);
    updateBadges();
  }

  function patternGuide(level) {
    const guide = element('section', '', 'curriculum-pattern-guide');
    guide.append(element('h2', 'Patterns in this level'),
      element('p', 'Open a pattern for its formation rule and a spoken example.'));
    for (const lesson of level.lessons.filter(({ pattern }) => pattern)) {
      const item = element('details', '', 'curriculum-pattern');
      const summary = element('summary');
      summary.append(foreignText('strong', lesson.pattern), element('span', lesson.title));
      const [phrase, translation] = lesson.examples[0];
      const sample = element('div', '', 'curriculum-pattern-sample');
      sample.append(foreignText('strong', phrase), element('span', translation),
        ...speechControls(phrase, `Listen to the ${language} for “${translation}”`));
      item.append(summary, element('p', lesson.rule), sample);
      guide.append(item);
    }
    if (level.vocabulary) {
      const vocabulary = element('details', '', 'curriculum-pattern');
      const terms = element('dl', '', 'curriculum-level-vocabulary');
      for (const [word, meaning] of level.vocabulary) {
        const entry = element('div');
        const definition = element('dd', meaning);
        entry.append(foreignText('dt', word), definition,
          ...speechControls(word, `Listen to the ${language} for “${meaning}”`));
        terms.append(entry);
      }
      vocabulary.append(element('summary', 'Vocabulary in this level'), terms);
      guide.append(vocabulary);
    }
    return guide;
  }

  function stopSpeech() {
    window.speechSynthesis?.cancel();
  }

  function speechControls(phrase, label, buttonLabel = 'Listen') {
    const status = element('p', '', 'curriculum-audio-status');
    status.setAttribute('role', 'status');
    const audio = button(buttonLabel, () => {
      const speech = window.speechSynthesis;
      const voice = speech?.getVoices().find(({ lang }) => lang.toLowerCase().split(/[-_]/u)[0] === languageCode);
      if (!voice) {
        status.textContent = `${language} audio needs a ${language} voice on this device.`;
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
    const example = element('article', '', 'curriculum-example');
    const text = foreignText('p', phrase, 'curriculum-example-phrase');
    const meaning = element('p', translation);
    const detail = element('details');
    detail.append(element('summary', 'How it works'), element('p', explanation));
    example.append(text, meaning, ...speechControls(phrase, `Listen to the ${language} for “${translation}”`), detail);
    return example;
  }

  function openLesson(levelIndex, lessonIndex) {
    selectCoursePage(levelIndex, `[data-curriculum-lesson="${lessonIndex}"]`, lessonIndex);
    const level = levels[levelIndex];
    const lesson = level.lessons[lessonIndex];
    const title = heading('h1', lesson.title, 'course-title');
    const back = button(`← ${level.title}`, () => openLevel(levelIndex));
    const actions = element('div', '', 'curriculum-actions');
    actions.append(button('Practice this lesson', () => openExercise(levelIndex, lessonIndex)), lessonTestButton(levelIndex, lessonIndex));
    if (lesson.chart) {
      showPage(title, back, renderChart(speechControls), actions);
      return;
    }
    const examples = element('section', '', 'curriculum-examples');
    examples.setAttribute('aria-label', 'Worked examples');
    examples.append(...lesson.examples.map(workedExample));
    if (lessonIndex + 1 < level.lessons.length) {
      actions.append(button('Next lesson', () => openLesson(levelIndex, lessonIndex + 1)));
    } else {
      actions.append(button('Take level quiz', () => openExercise(levelIndex)));
    }
    showPage(title, back, element('h2', levelIndex === 0 ? 'How to read it' : 'How to form it'),
      element('p', lesson.rule, 'curriculum-rule'), element('h2', 'Worked examples'), examples, actions);
  }

  function openExercise(levelIndex, lessonIndex, isTest = false) {
    const isLevelQuiz = lessonIndex === undefined;
    const activity = isTest ? 'test' : 'practice';
    const selector = isLevelQuiz ? '.curriculum-sidebar-quiz' : `[data-curriculum-${activity}="${lessonIndex}"]`;
    selectCoursePage(levelIndex, selector, lessonIndex);
    const level = levels[levelIndex];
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
      const actions = element('div', '', 'curriculum-actions');
      actions.append(button('Try again', () => openExercise(levelIndex, lessonIndex, isTest)));
      if (!isLevelQuiz && !isTest) {
        actions.append(lessonTestButton(levelIndex, lessonIndex));
      } else if (isTest && !passed) {
        actions.append(lessonPracticeButton(levelIndex, lessonIndex));
      } else if (isTest && lessonIndex + 1 < level.lessons.length) {
        actions.append(button('Next lesson', () => openLesson(levelIndex, lessonIndex + 1)));
      } else if (isTest) {
        actions.append(button('Take level quiz', () => openExercise(levelIndex)));
      } else if (passed && levelIndex + 1 < levels.length) {
        actions.append(button('Next level', () => openLevel(levelIndex + 1)));
      }
      actions.append(button(isLevelQuiz ? 'Back to level' : 'Back to lesson', back));
      showPage(heading('h1', `${correct} of ${questions.length} correct`, 'course-title'),
        element('p', message), actions);
    }

    function showQuestion(index) {
      const question = questions[index];
      const card = element('section', '', 'curriculum-question');
      card.setAttribute('aria-labelledby', `${slug}-question-title`);
      const prompt = element('h2', question.prompt);
      prompt.id = `${slug}-question-title`;
      const feedback = element('p', '', 'curriculum-feedback');
      feedback.setAttribute('role', 'status');
      const advance = button(index + 1 === questions.length ? 'See results' : 'Next question',
        () => index + 1 === questions.length ? finish() : showQuestion(index + 1));
      advance.hidden = true;

      function evaluate(isCorrect, answer) {
        if (isCorrect) correct += 1;
        feedback.dataset.result = isCorrect ? 'correct' : 'incorrect';
        feedback.append(isCorrect ? 'Correct. ' : 'Correct answer: ');
        if (!isCorrect) {
          feedback.append(isForeignAnswer(question, answer) ? foreignText('strong', answer) : element('strong', answer), ' ');
        }
        feedback.append(question.explanation);
        advance.hidden = false;
        advance.focus();
      }

      card.append(element('p', `Question ${index + 1} of ${questions.length}`, 'curriculum-question-count'), prompt);
      if (isTest && index === 0) card.append(element('p', `${lessonPassPercent}% to pass.`));
      if (question.tiles) {
        const selected = element('div', '', 'curriculum-tile-selection');
        selected.setAttribute('aria-label', 'Selected tiles');
        const available = element('div', '', 'curriculum-actions');
        available.setAttribute('aria-label', 'Available tiles');
        const check = button('Check sentence', () => {
          builder.lock();
          check.disabled = true;
          evaluate(matchesAnswer(question.tiles, builder.answer()), question.tiles.join(' ') + question.punctuation);
        });
        const builder = createTileBuilder(available, selected, check, feedback);
        builder.reset(question.tiles);
        for (const tile of available.children) tile.lang = languageCode;
        card.append(element('p', 'Choose tiles in order. Select a placed tile to remove it.'), selected, available, check);
      } else {
        const choices = element('div', '', 'curriculum-actions');
        for (const value of shuffle([question.answer, ...question.alternatives])) {
          const option = button(value, () => {
            for (const control of choices.children) control.disabled = true;
            evaluate(value === question.answer, question.answer);
          });
          if (isForeignAnswer(question, value)) option.lang = languageCode;
          choices.append(option);
        }
        card.append(choices);
      }

      card.append(feedback, advance);
      showPage(heading('h1', title, 'course-title'), button('← Back', back), card);
    }

    showQuestion(0);
  }

  pathButton.addEventListener('click', openPath);

  function lessonPracticeButton(levelIndex, lessonIndex, className) {
    const { title } = levels[levelIndex].lessons[lessonIndex];
    const practice = button('Practice', () => openExercise(levelIndex, lessonIndex), className);
    practice.setAttribute('aria-label', `Practice: ${title}`);
    practice.title = `${practiceLength} randomized questions`;
    return practice;
  }

  function lessonTestButton(levelIndex, lessonIndex, className) {
    const { title } = levels[levelIndex].lessons[lessonIndex];
    const test = button('Test', () => openExercise(levelIndex, lessonIndex, true), className);
    test.setAttribute('aria-label', `Test: ${title}`);
    test.title = `${lessonTestLength} questions, ${lessonPassPercent}% to pass`;
    return test;
  }

  sidebar.append(...levels.map((level, levelIndex) => {
    const label = `Level ${levelIndex + 1} · ${level.title}`;
    const group = element('div', '', 'curriculum-nav-level');
    const header = element('div', '', 'curriculum-nav-level-heading');
    const items = element('ul', '', 'curriculum-level-items');
    items.id = `${slug}-level-items-${levelIndex + 1}`;
    const overview = button(label, () => openLevel(levelIndex), 'curriculum-level-overview');
    const toggle = button('', () => setLevelExpanded(group, items.hidden), 'curriculum-level-toggle');
    toggle.setAttribute('aria-label', `${label} lessons`);
    toggle.setAttribute('aria-controls', items.id);
    header.append(overview, toggle);

    for (const [lessonIndex, lesson] of level.lessons.entries()) {
      const row = element('li', '', 'curriculum-nav-lesson');
      const open = button(lesson.title, () => openLesson(levelIndex, lessonIndex), 'curriculum-sidebar-lesson');
      open.dataset.curriculumLesson = lessonIndex;
      const practice = lessonPracticeButton(levelIndex, lessonIndex, 'curriculum-sidebar-practice');
      practice.dataset.curriculumPractice = lessonIndex;
      const test = lessonTestButton(levelIndex, lessonIndex, 'curriculum-sidebar-test');
      test.dataset.curriculumTest = lessonIndex;
      row.append(open, practice, test);
      items.append(row);
    }
    const quiz = element('li');
    quiz.append(button('Level quiz', () => openExercise(levelIndex), 'curriculum-sidebar-quiz'));
    items.append(quiz);
    group.append(header, items);
    setLevelExpanded(group, false);
    return group;
  }));

  const updateCourseProgress = createCourseProgress(document.getElementById(`${slug}-lesson-progress`), {
    language,
    scoreLabel: 'lesson tests',
    levels: levels.map((level, levelIndex) => ({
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

  function updateBadges() {
    for (const label of feed.querySelectorAll('[data-curriculum-review]')) {
      const index = Number(label.dataset.curriculumReview);
      const passed = completed.has(reviewKey(index));
      label.textContent = passed ? 'Quiz passed' : `${levels[index].lessons.length} lessons`;
      label.nextElementSibling.textContent = passed ? 'Revisit' : 'Open';
    }
    for (const badge of feed.querySelectorAll('[data-curriculum-lesson-badge]')) {
      const [level, lesson] = badge.dataset.curriculumLessonBadge.split(':').map(Number);
      badge.textContent = completed.has(lessonTestKey(level, lesson)) ? 'Test passed'
        : completed.has(lessonKey(level, lesson)) ? 'Practiced' : '';
      badge.hidden = !badge.textContent;
    }
    for (const quiz of feed.querySelectorAll('[data-curriculum-quiz]')) {
      quiz.textContent = completed.has(reviewKey(Number(quiz.dataset.curriculumQuiz)))
        ? 'Retake level quiz' : 'Take level quiz';
    }
  }

  progressStore.subscribe((reason) => {
    if (reason === 'status') return;
    completed = progressStore.readCourse(slug);
    updateBadges();
    updateCourseProgress(...currentPage);
  });

  function isForeignAnswer(question, value) {
    if (question.answerLanguage) return question.answerLanguage === languageCode;
    return /^[가-힣ㄱ-ㅣ]/u.test(value);
  }

  return {
    openPath,
    dashboardStatus,
    stopSpeech,
    clearSelection() {
      clearSelection();
      currentPage = [];
      updateCourseProgress();
    },
  };
}
