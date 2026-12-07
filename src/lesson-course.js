import { courseGoals } from './course-goals.js';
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
  const progressPanel = document.getElementById(`${slug}-lesson-progress`);
  const columns = progressPanel.parentElement;
  let detailProgressOpen = false;

  const lessonCount = levels.reduce((count, level) => count + level.lessons.length, 0);
  let completed = progressStore.readCourse(slug);
  let currentPage = [];
  const directoryResults = [];
  const lessonKey = (level, lesson) => `lesson-${level}-${lessonId(level, lesson)}`;
  const lessonTestKey = (level, lesson) => `lesson-test-${level}-${lessonId(level, lesson)}`;
  const reviewKey = (level) => `review-${level}`;

  function saveCompletion(key) {
    progressStore.record(slug, key);
  }

  function passedInLevel(level, levelIndex) {
    return level.lessons.filter((_, index) => completed.has(lessonTestKey(levelIndex, index))).length;
  }

  function nextLesson() {
    for (const [levelIndex, level] of levels.entries()) {
      const lessonIndex = level.lessons.findIndex((_, index) => !completed.has(lessonTestKey(levelIndex, index)));
      if (lessonIndex !== -1) {
        return { levelIndex, lessonIndex, ...level.lessons[lessonIndex] };
      }
    }
    return null;
  }

  function dashboardStatus() {
    return {
      passedLevels: levels.filter((_, index) => completed.has(reviewKey(index))).length,
      passedLessons: levels.reduce((count, level, index) => count + passedInLevel(level, index), 0),
      lessonCount,
      levelCount: levels.length,
      hasProgress: completed.size > 0,
      next: nextLesson(),
    };
  }

  function openNext() {
    const next = nextLesson();
    if (next) openLesson(next.levelIndex, next.lessonIndex);
    else openPath();
  }

  function foreignText(tag, text, className) {
    const node = element(tag, text, className);
    node.lang = languageCode;
    return node;
  }

  function showPage(title, ...content) {
    renderPage('detail', title, title, ...content);
  }

  function renderPage(page, focus, ...content) {
    activate();
    stopSpeech();
    feed.dataset.page = page;
    feed.replaceChildren(...content);
    focus.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  const exerciseHeader = element('header', '', 'exercise-header');
  const exerciseBar = element('div', '', 'exercise-header-inner');
  exerciseHeader.append(exerciseBar);
  course.prepend(exerciseHeader);
  const exerciseNote = element('aside', '', 'exercise-note');
  exerciseNote.hidden = true;
  progressPanel.before(exerciseNote);

  const hero = element('div', '', 'course-hero');
  const heroInner = element('div', '', 'course-hero-inner');
  const breadcrumb = element('nav', '', 'course-breadcrumb');
  breadcrumb.setAttribute('aria-label', 'Breadcrumb');
  const dashboardLink = button('My learning', () => course.querySelector('[data-course-home]').click(), 'text-action');
  function breadcrumbSeparator() {
    const separator = element('span', '/');
    separator.setAttribute('aria-hidden', 'true');
    return separator;
  }
  const courseLabel = element('span', language);
  const courseLink = button(language, openPath, 'text-action');
  breadcrumb.append(dashboardLink, breadcrumbSeparator(), courseLabel);
  const heroText = element('div');
  const heroTitle = heading('h1', `${language} `, 'course-title');
  heroTitle.append(foreignText('span', nativeName, 'curriculum-title-script'));
  const facts = element('ul', '', 'course-facts');
  for (const [label, count] of [['levels', levels.length], ['lessons', lessonCount], ['level quizzes', levels.length]]) {
    const fact = element('li');
    fact.append(element('strong', count), ` ${label}`);
    facts.append(fact);
  }
  heroText.append(heroTitle, element('p', intro), facts);
  const heroProgress = element('div', '', 'course-hero-progress');
  const heroScore = element('p', '', 'hero-score');
  const heroScoreText = element('span');
  const heroPercent = element('span');
  heroScore.append(heroScoreText, heroPercent);
  const heroMeter = element('div', '', 'segmented-meter');
  heroMeter.setAttribute('aria-hidden', 'true');
  const segments = levels.map((level) => {
    const segment = element('progress');
    segment.max = level.lessons.length;
    heroMeter.append(segment);
    return segment;
  });
  const heroAction = button('', openNext, 'vocabulary-button primary-action hero-next-action');
  const heroLessonActions = element('div', '', 'hero-lesson-actions');
  heroLessonActions.hidden = true;
  heroProgress.append(heroScore, heroMeter, heroAction, heroLessonActions);
  heroInner.append(breadcrumb, heroText, heroProgress);
  hero.append(heroInner);
  course.prepend(hero);

  function updateHero() {
    const { passedLessons, next, hasProgress } = dashboardStatus();
    heroScoreText.textContent = `${passedLessons} of ${lessonCount} lesson tests passed`;
    heroPercent.textContent = `${Math.round(passedLessons * 100 / lessonCount)}%`;
    segments.forEach((segment, index) => { segment.value = passedInLevel(levels[index], index); });
    heroAction.hidden = !next;
    if (next) {
      const arrow = element('span', '→');
      arrow.setAttribute('aria-hidden', 'true');
      heroAction.replaceChildren(`${hasProgress ? 'Continue' : 'Start'} Level ${next.levelIndex + 1} · Lesson ${next.lessonIndex + 1}`, arrow);
    }
  }

  const overview = element('div', '', 'course-overview');
  const overviewPath = element('ol', '', 'levels overview-levels');
  const overviewMain = element('section', '', 'overview-main');
  overviewMain.append(element('h2', 'Your learning path'), overviewPath);
  const overviewAside = element('aside', '', 'overview-aside');
  const objectives = element('section', '', 'overview-objectives');
  const objectiveHeading = element('h2');
  const objectiveList = element('ul');
  objectives.append(objectiveHeading, objectiveList);
  const quizSection = element('section', '', 'overview-quizzes');
  const quizList = element('ul');
  const allTests = button('All tests →', () => {
    document.querySelector('.learner-nav [data-dashboard-view="tests"]').click();
  }, 'text-action');
  const laterQuizzes = element('li');
  const laterQuizLabel = element('span');
  const laterQuizAction = button('', () => allTests.click(), 'overview-quiz-link');
  laterQuizAction.append(laterQuizLabel, element('span', 'View quizzes'));
  laterQuizzes.append(laterQuizAction);
  quizSection.append(element('h2', 'Level quizzes'), quizList, allTests);
  const quizHelp = element('section');
  quizHelp.append(element('h2', `Already know some ${language}?`),
    element('p', 'Take any level quiz to check what you know. Each lesson’s progress updates when you pass its test.'));
  overviewAside.append(objectives, quizSection, quizHelp);

  if (slug === 'spanish') {
    const extra = element('section');
    extra.append(element('h2', 'Extra practice'), element('p', 'Review vocabulary, build sentences, or open the grammar guide.'),
      button('Open extra practice →', () => course.querySelector('#sidebar-learning-path').click(), 'text-action'));
    overviewAside.append(extra);
  }
  overview.append(overviewMain, overviewAside);

  const overviewLevels = levels.map((level, levelIndex) => {
    const row = element('li', '', 'overview-level');
    const label = element('span', String(levelIndex + 1).padStart(2, '0'), 'level-label');
    const summary = element('span', '', 'overview-level-summary');
    summary.append(element('span', level.title, 'level-title'), element('span', level.description, 'level-description'));
    const levelStatus = element('span', '', 'overview-level-status');
    const openLevelButton = button('', () => openLevel(levelIndex), 'level-button overview-level-button');
    openLevelButton.append(label, summary, levelStatus);

    const lessonList = element('ol', '', 'overview-lesson-list');
    const lessonRows = level.lessons.map((lesson, lessonIndex) => {
      const item = element('li');
      const open = button('', () => openLesson(levelIndex, lessonIndex), 'overview-lesson-button');
      const status = element('span', '', 'overview-lesson-status');
      const dot = element('span', '', 'overview-dot');
      dot.setAttribute('aria-hidden', 'true');
      open.append(dot, element('span', lesson.title), status);
      item.append(open);
      lessonList.append(item);
      return { open, status };
    });
    const quizLabel = `Level ${levelIndex + 1} quiz`;
    const quizItem = element('li');
    const quizButton = button('', () => openExercise(levelIndex), 'overview-lesson-button overview-quiz-button');
    const inlineQuizStatus = element('span', '', 'overview-lesson-status');
    const quizDot = element('span', '', 'overview-dot');
    quizDot.setAttribute('aria-hidden', 'true');
    quizButton.append(quizDot, element('span', quizLabel), inlineQuizStatus);
    quizItem.append(quizButton);
    lessonList.append(quizItem);
    row.append(openLevelButton, lessonList);
    overviewPath.append(row);

    const quizRow = element('li');
    const quizAction = button('', () => openExercise(levelIndex), 'overview-quiz-link');
    const quizStatus = element('span');
    quizAction.append(element('span', quizLabel), quizStatus);
    quizRow.append(quizAction);
    quizList.append(quizRow);
    return { row, levelStatus, lessonList, lessonRows, quizButton, inlineQuizStatus, quizRow, quizStatus };
  });

  quizList.append(laterQuizzes);

  let displayedObjectives;
  function updateOverview() {
    const next = nextLesson();
    const activeLevel = next?.levelIndex ?? levels.length - 1;
    const lastQuizShown = levels.reduce((last, _, index) => completed.has(reviewKey(index)) ? Math.max(last, index) : last,
      activeLevel);
    const firstGroupedLevel = lastQuizShown + 2;
    laterQuizzes.hidden = firstGroupedLevel > levels.length;
    laterQuizLabel.textContent = firstGroupedLevel === levels.length
      ? `Level ${firstGroupedLevel} quiz` : `Levels ${firstGroupedLevel}–${levels.length}`;
    if (activeLevel !== displayedObjectives) {
      objectiveHeading.textContent = `At the end of Level ${activeLevel + 1}`;
      objectiveList.replaceChildren(...courseGoals[slug][activeLevel].map((goal) => element('li', goal)));
      displayedObjectives = activeLevel;
    }
    for (const [levelIndex, entry] of overviewLevels.entries()) {
      const { row, levelStatus, lessonList, lessonRows, quizButton, inlineQuizStatus, quizRow, quizStatus } = entry;
      const level = levels[levelIndex];
      const passed = passedInLevel(level, levelIndex);
      const active = activeLevel === levelIndex;
      row.dataset.state = passed === level.lessons.length ? 'passed' : active ? 'current' : 'upcoming';
      levelStatus.textContent = passed === level.lessons.length ? 'Complete'
        : active || passed > 0 ? `${passed} of ${level.lessons.length} lessons` : `${level.lessons.length} lessons`;
      lessonList.hidden = !active;
      for (const [lessonIndex, { open, status }] of lessonRows.entries()) {
        const done = completed.has(lessonTestKey(levelIndex, lessonIndex));
        const current = next?.levelIndex === levelIndex && next.lessonIndex === lessonIndex;
        open.dataset.state = done ? 'passed' : current ? 'current' : 'upcoming';
        if (current) open.setAttribute('aria-current', 'step');
        else open.removeAttribute('aria-current');
        status.textContent = done ? 'Test passed' : current ? (completed.size ? 'Continue' : 'Start') : '';
      }
      quizRow.hidden = levelIndex > lastQuizShown;
      const quizPassed = completed.has(reviewKey(levelIndex));
      quizButton.dataset.state = quizPassed ? 'passed' : 'available';
      inlineQuizStatus.textContent = quizPassed ? 'Quiz passed' : 'Take quiz';
      quizStatus.textContent = quizPassed ? 'Passed' : 'Take quiz';
    }
  }

  function openPath() {
    completed = progressStore.readCourse(slug);
    selectCoursePage();
    activate();
    stopSpeech();
    feed.dataset.page = 'path';
    feed.replaceChildren(overview);
    const disclosure = progressPanel.querySelector('details');
    detailProgressOpen = disclosure.open;
    disclosure.open = false;
    overviewAside.append(progressPanel);
    updateBadges();
    heroTitle.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function setLevelExpanded(group, expanded) {
    group.querySelector('.curriculum-level-toggle').setAttribute('aria-expanded', String(expanded));
    group.querySelector('.curriculum-level-items').hidden = !expanded;
  }

  function clearSelection() {
    course.querySelector('.curriculum-nav [aria-current="page"]')?.removeAttribute('aria-current');
    pathButton.removeAttribute('aria-current');
    if (progressPanel.parentElement !== columns) {
      columns.append(progressPanel);
      progressPanel.querySelector('details').open = detailProgressOpen;
    }
    delete feed.dataset.page;
    heroLessonActions.hidden = true;
    courseLabel.removeAttribute('aria-current');
    breadcrumb.replaceChildren(dashboardLink, breadcrumbSeparator(), courseLabel);
  }

  function selectCoursePage(levelIndex, selector, lessonIndex) {
    clearSelection();
    course.querySelector('.course-menu-toggle').setAttribute('aria-expanded', 'false');
    for (const [index, group] of Array.from(sidebar.children).entries()) {
      setLevelExpanded(group, index === levelIndex);
    }
    const current = levelIndex === undefined ? pathButton : sidebar.children[levelIndex].querySelector(selector);
    current.setAttribute('aria-current', 'page');
    currentPage = [levelIndex, lessonIndex, selector === '.curriculum-sidebar-quiz'];
    if (levelIndex !== undefined) {
      const levelLabel = `Level ${levelIndex + 1}`;
      const levelCrumb = lessonIndex === undefined ? element('span', levelLabel)
        : button(levelLabel, () => openLevel(levelIndex), 'text-action');
      breadcrumb.replaceChildren(dashboardLink, breadcrumbSeparator(), courseLink, breadcrumbSeparator(), levelCrumb);
      if (lessonIndex !== undefined) {
        breadcrumb.append(breadcrumbSeparator(), element('span', `Lesson ${lessonIndex + 1}`));
      }
      breadcrumb.lastElementChild.setAttribute('aria-current', 'page');
    }
    updateCourseProgress(...currentPage);
  }

  function openLevel(levelIndex) {
    selectCoursePage(levelIndex, '.curriculum-level-overview');
    const level = levels[levelIndex];
    const title = heading('h2', level.title, 'course-title');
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
    const quizButton = button('Take level quiz', () => openExercise(levelIndex), 'vocabulary-button primary-action');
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
    const title = heading('h2', lesson.title, 'course-title');
    const context = element('p', `Level ${levelIndex + 1} · Lesson ${lessonIndex + 1}`, 'section-label lesson-context');
    heroLessonActions.replaceChildren(
      lessonPracticeButton(levelIndex, lessonIndex, 'vocabulary-button primary-action'),
      lessonTestButton(levelIndex, lessonIndex),
    );
    heroLessonActions.hidden = false;
    if (lesson.chart) {
      renderPage('detail', title, context, title, renderChart(speechControls));
      return;
    }
    const examples = element('section', '', 'curriculum-examples');
    examples.setAttribute('aria-label', 'Worked examples');
    examples.append(...lesson.examples.map(workedExample));
    const actions = element('div', '', 'curriculum-actions');
    if (lessonIndex + 1 < level.lessons.length) {
      actions.append(button('Next lesson', () => openLesson(levelIndex, lessonIndex + 1)));
    } else {
      actions.append(button('Take level quiz', () => openExercise(levelIndex)));
    }
    renderPage('detail', title, context, title, element('h3', levelIndex === 0 ? 'How to read it' : 'How to form it'),
      element('p', lesson.rule, 'curriculum-rule'), element('h3', 'Worked examples'), examples, actions);
  }

  function openExercise(levelIndex, lessonIndex, isTest = false) {
    const isLevelQuiz = lessonIndex === undefined;
    const focused = isTest || isLevelQuiz;
    const activity = isTest ? 'test' : 'practice';
    const selector = isLevelQuiz ? '.curriculum-sidebar-quiz' : `[data-curriculum-${activity}="${lessonIndex}"]`;
    selectCoursePage(levelIndex, selector, lessonIndex);
    if (!focused) {
      heroLessonActions.replaceChildren(lessonTestButton(levelIndex, lessonIndex, 'vocabulary-button primary-action'));
      heroLessonActions.hidden = false;
    }
    const level = levels[levelIndex];
    const lesson = level.lessons[lessonIndex];
    const questions = isLevelQuiz ? level.review : lessonQuestions(levelIndex, lessonIndex, isTest);
    exerciseNote.hidden = isTest || !lesson?.rule;
    if (!exerciseNote.hidden) {
      exerciseNote.replaceChildren(element('h2', 'Lesson note'), element('p', lesson.rule));
    }
    const exerciseLabel = isLevelQuiz ? `${language} · Level ${levelIndex + 1} quiz`
      : `${language} · Level ${levelIndex + 1} · Lesson ${lessonIndex + 1} ${activity}`;
    const close = button('×', () => {
      if (isLevelQuiz) openLevel(levelIndex);
      else openLesson(levelIndex, lessonIndex);
    }, 'exercise-close');
    close.setAttribute('aria-label', 'Exit exercise');
    const back = () => isLevelQuiz ? openLevel(levelIndex) : openLesson(levelIndex, lessonIndex);
    const practiceBack = focused ? null : button('← Lesson', back, 'text-action');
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
      if (isTest && !passed) {
        actions.append(lessonPracticeButton(levelIndex, lessonIndex));
      } else if (isTest && lessonIndex + 1 < level.lessons.length) {
        actions.append(button('Next lesson', () => openLesson(levelIndex, lessonIndex + 1)));
      } else if (isTest) {
        actions.append(button('Take level quiz', () => openExercise(levelIndex)));
      } else if (isLevelQuiz && passed && levelIndex + 1 < levels.length) {
        actions.append(button('Next level', () => openLevel(levelIndex + 1)));
      }
      if (focused) actions.lastElementChild.classList.add('primary-action');
      actions.append(button(isLevelQuiz ? 'Back to level' : 'Back to lesson', back));
      const title = heading(focused ? 'h1' : 'h2', `${correct} of ${questions.length} correct`, 'course-title');
      renderPage(focused ? 'result' : 'practice', title, title, element('p', message), actions);
    }

    function showQuestion(index) {
      const question = questions[index];
      const card = element('section', '', 'curriculum-question');
      card.setAttribute('aria-labelledby', `${slug}-question-title`);
      const prompt = heading(focused ? 'h1' : 'h2', question.prompt, 'exercise-prompt');
      prompt.id = `${slug}-question-title`;
      const feedback = element('p', '', 'curriculum-feedback');
      feedback.setAttribute('role', 'status');
      const advance = button(index + 1 === questions.length ? 'See results' : 'Next question',
        () => index + 1 === questions.length ? finish() : showQuestion(index + 1),
        'vocabulary-button primary-action');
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

      const meter = element('div', '', 'segmented-meter exercise-meter');
      meter.setAttribute('aria-hidden', 'true');
      for (let step = 0; step < questions.length; step += 1) {
        const mark = element('span');
        mark.dataset.step = step < index ? 'done' : step === index ? 'current' : 'remaining';
        meter.append(mark);
      }
      const counter = element('p', `Question ${index + 1} of ${questions.length}`, 'curriculum-question-count');
      if (focused) {
        exerciseBar.replaceChildren(close, element('p', exerciseLabel, 'exercise-location'), meter, counter);
      } else {
        const inlineHeader = element('div', '', 'study-progress');
        inlineHeader.append(practiceBack, meter, counter);
        card.append(element('p', exerciseLabel, 'section-label lesson-context'), inlineHeader);
      }
      const task = question.tiles ? 'Build the sentence' : 'Choose an answer';
      card.append(element('p', task, 'section-label'), prompt);
      if (isTest && index === 0) card.append(element('p', `${lessonPassPercent}% to pass.`, 'exercise-pass-score'));
      if (question.tiles) {
        const selected = element('div', '', 'curriculum-tile-selection');
        selected.setAttribute('aria-label', 'Selected tiles');
        const available = element('div', '', 'curriculum-actions');
        available.setAttribute('aria-label', 'Available tiles');
        const check = button('Check sentence', () => {
          builder.lock();
          check.disabled = true;
          evaluate(matchesAnswer(question.tiles, builder.answer()), question.tiles.join(' ') + question.punctuation);
          check.hidden = true;
        }, 'vocabulary-button primary-action');
        const builder = createTileBuilder(available, selected, check, feedback);
        builder.reset(question.tiles);
        for (const tile of available.children) tile.lang = languageCode;
        card.append(element('p', 'Choose tiles in order. Select a placed tile to remove it.'), selected, available, check);
      } else {
        const choices = element('div', '', 'exercise-choices');
        for (const value of shuffle([question.answer, ...question.alternatives])) {
          const option = button(value, () => {
            for (const control of choices.children) {
              control.disabled = true;
              if (control.textContent === question.answer) control.dataset.result = 'correct';
              else if (control === option) control.dataset.result = 'incorrect';
            }
            evaluate(value === question.answer, question.answer);
          });
          if (isForeignAnswer(question, value)) option.lang = languageCode;
          choices.append(option);
        }
        card.append(choices);
      }

      card.append(feedback, advance);
      renderPage(focused ? 'exercise' : 'practice', prompt, card);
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

  const updateCourseProgress = createCourseProgress(progressPanel, {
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

  function createTestDirectory(enterCourse) {
    const directory = element('section', '', 'test-directory');
    const quizzes = element('ul', '', 'test-list');
    const lessons = element('div', '', 'test-levels');
    for (const [levelIndex, level] of levels.entries()) {
      const quiz = element('li');
      const quizLabel = `Level ${levelIndex + 1} · ${level.title}`;
      const details = element('span', quizLabel, 'test-row-title');
      const status = element('span', '', 'test-status');
      details.append(status);
      directoryResults.push({ status, milestone: reviewKey(levelIndex) });
      quiz.append(details, button('Take quiz',
        () => enterCourse(() => openExercise(levelIndex))));
      quizzes.append(quiz);

      const group = element('details');
      const list = element('ul', '', 'test-list');
      for (const [lessonIndex, lesson] of level.lessons.entries()) {
        const row = element('li');
        const details = element('span', lesson.title, 'test-row-title');
        const status = element('span', '', 'test-status');
        details.append(status);
        directoryResults.push({ status, milestone: lessonTestKey(levelIndex, lessonIndex) });
        row.append(details, button('Take test',
          () => enterCourse(() => openExercise(levelIndex, lessonIndex, true))));
        list.append(row);
      }
      group.open = levelIndex === 0;
      group.append(element('summary', quizLabel), list);
      lessons.append(group);
    }
    const quizColumn = element('section', '', 'test-quizzes');
    const lessonColumn = element('section', '', 'test-lessons');
    quizColumn.append(element('h2', 'Level quizzes'), quizzes);
    lessonColumn.append(element('h2', 'Lesson tests'), lessons);
    directory.append(quizColumn, lessonColumn);
    updateDirectoryResults();
    return directory;
  }

  function updateDirectoryResults() {
    for (const { status, milestone } of directoryResults) {
      status.textContent = completed.has(milestone) ? 'Passed' : '';
    }
  }

  function updateBadges() {
    updateHero();
    updateDirectoryResults();
    if (feed.dataset.page === 'path') updateOverview();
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
    openNext,
    dashboardStatus,
    createTestDirectory,
    stopSpeech,
    clearSelection() {
      clearSelection();
      currentPage = [];
      updateCourseProgress();
    },
  };
}
