import { openWordReview } from './vocabulary.js';
import { korean } from './korean.js';
import { german } from './german.js';
import { progressStore } from './progress-store.js';
import { createLessonCourse } from './lesson-course.js';
import { spanishCourseLevels as spanishLevels, spanishLessonQuestions } from './spanish-practice.js';

const profileKey = 'spanish-study.profile';
const activityKey = 'spanish-study.profile-active';
const welcomeScreen = document.querySelector('#welcome-screen');
const welcomeTitle = document.querySelector('#welcome-title');
const createButton = document.querySelector('#create-local-profile');
const continueButton = document.querySelector('#continue-local-profile');
const leaveButtons = document.querySelectorAll('[data-leave-profile]');
const usernameScreen = document.querySelector('#username-screen');
const usernameForm = document.querySelector('#username-form');
const usernameInput = document.querySelector('#username');
const usernameError = document.querySelector('#username-error');
const course = document.querySelector('#spanish-course');
const courseViews = course.querySelectorAll('.course-feed > section');
const spanishFeed = document.querySelector('#spanish-feed');
const path = document.querySelector('.path');
const pathTitle = document.querySelector('#path-title');
const learningHome = document.querySelector('#learning-home');
const learnerHeader = document.querySelector('#learner-header');
const dashboardPanels = learningHome.querySelectorAll('[data-dashboard-panel]');
const courseScreens = document.querySelectorAll('.course-site');
const dashboardTabs = document.querySelectorAll('.learner-nav [data-dashboard-view]');
const testLanguage = document.querySelector('#test-language');
const learningTitle = document.querySelector('#learning-title');
const learningUsername = document.querySelector('#learning-username');
const accountProgress = document.querySelector('#account-progress');
const accountProgressStatus = document.querySelector('#account-progress-status');
const importProgress = document.querySelector('#import-browser-progress');
const retrySync = document.querySelector('#retry-progress-sync');

const spanish = createLessonCourse({
  slug: 'spanish',
  language: 'Spanish',
  languageCode: 'es',
  nativeName: 'Español',
  intro: 'Start with Spanish spelling and sounds, or jump to the level you want to practice.',
  levels: spanishLevels,
  lessonQuestions: spanishLessonQuestions,
  lessonId: (levelIndex, lessonIndex) => spanishLevels[levelIndex].lessons[lessonIndex].id,
  activate() {
    if (!spanishFeed.hidden) return;
    hideCourseViews();
    spanishFeed.hidden = false;
  },
});

const languages = { spanish, german, korean };
const languageNames = { spanish: 'Spanish', german: 'German', korean: 'Korean' };
const languageExamples = {
  spanish: ['Hoy', 'aprendo', 'español'],
  german: ['Heute', 'lerne', 'ich Deutsch'],
  korean: ['오늘', '한국어를', '배워요'],
};
const languageCodes = { spanish: 'es', german: 'de', korean: 'ko' };
let activeLanguage;
let dashboardView = 'learn';

function highlightTab(view) {
  for (const tab of dashboardTabs) {
    if (tab.dataset.dashboardView === view) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
}

function enterCourse(slug, open = languages[slug].openPath) {
  activeLanguage = slug;
  testLanguage.value = slug;
  updateTestLanguage();
  learningHome.hidden = true;
  for (const screen of courseScreens) screen.hidden = screen.id !== `${slug}-course`;
  highlightTab('courses');
  open();
}

const testDirectories = Object.entries(languages).map(([slug, language]) => {
  const directory = language.createTestDirectory((open) => enterCourse(slug, open));
  directory.dataset.testLanguage = slug;
  document.querySelector('#test-directory').append(directory);
  return directory;
});

function updateTestLanguage() {
  for (const directory of testDirectories) directory.hidden = directory.dataset.testLanguage !== testLanguage.value;
}

testLanguage.addEventListener('change', updateTestLanguage);
updateTestLanguage();

const courseList = learningHome.querySelector('.saved-courses');
const progressList = courseList.cloneNode(true);
document.querySelector('#progress-languages').append(progressList);
const dashboardRows = Object.keys(languages).map((slug) => {
  for (const control of document.querySelectorAll(`[data-open-${slug}]`)) {
    control.addEventListener('click', () => enterCourse(slug));
  }
  return {
    slug,
    courseRow: courseList.querySelector(`[data-language="${slug}"]`),
    progressRow: progressList.querySelector(`[data-language="${slug}"]`),
  };
});

for (const toggle of document.querySelectorAll('.course-menu-toggle')) {
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') === 'false'));
  });
}

for (const control of document.querySelectorAll('[data-dashboard-view]')) {
  control.addEventListener('click', () => {
    window.speechSynthesis?.cancel();
    dashboardView = control.dataset.dashboardView;
    showScreen(true);
    window.scrollTo(0, 0);
  });
}

const workedExample = document.querySelector('#worked-example');
for (const example of document.querySelectorAll('[data-worked-example]')) {
  example.append(workedExample.content.cloneNode(true));
}

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem(profileKey));
  } catch {
    return null;
  }
}

let username = '';

function loadProfile(profile) {
  username = typeof profile?.username === 'string' ? profile.username.trim() : '';
}

loadProfile(readProfile());
let active = Boolean(username);
try {
  active = active && localStorage.getItem(activityKey) !== 'false';
} catch {
  // Existing profiles can still be used when storage is unavailable.
}

function setActive(value) {
  active = value;
  try {
    localStorage.setItem(activityKey, String(value));
  } catch {
    // The active state still applies for this visit.
  }
}

function saveProfile() {
  try {
    localStorage.setItem(profileKey, JSON.stringify({ username, language: 'es' }));
  } catch {
    // Setup still works for this visit when browser storage is unavailable.
  }
}

function showScreen(moveFocus = false, choosingUsername = false) {
  const signedIn = Boolean(progressStore.getStatus().userId);
  const showLearning = signedIn || active;
  welcomeScreen.hidden = choosingUsername || showLearning;
  usernameScreen.hidden = !choosingUsername || signedIn;
  for (const screen of courseScreens) screen.hidden = true;
  learnerHeader.hidden = !showLearning;
  learningHome.hidden = !showLearning;
  for (const panel of dashboardPanels) panel.hidden = panel.dataset.dashboardPanel !== dashboardView;
  learningTitle.textContent = {
    learn: 'Welcome to Word of Mouth', courses: 'Courses', tests: 'Tests', progress: 'Your progress',
  }[dashboardView];
  if (dashboardView === 'learn' && username && !signedIn) {
    const name = document.createElement('span');
    name.className = 'private-profile-name';
    name.textContent = username;
    learningTitle.replaceChildren('Welcome back, ', name);
  }
  highlightTab(dashboardView);
  createButton.hidden = Boolean(username);
  continueButton.hidden = !username;
  continueButton.textContent = username ? `Continue as ${username}` : '';
  learningUsername.textContent = signedIn ? 'Google account' : username;
  document.querySelector('.profile-initial').textContent = Array.from(learningUsername.textContent)[0]?.toUpperCase() ?? '';
  document.querySelector('#guest-progress-note').hidden = signedIn;
  for (const button of leaveButtons) button.hidden = signedIn;
  updateProgressDisplay();

  if (moveFocus) {
    const nextFocus = signedIn ? learningTitle : choosingUsername ? usernameInput : active ? learningTitle : welcomeTitle;
    nextFocus.focus();
  }
}

function scoreLabel({ passedLessons, lessonCount }) {
  return `${passedLessons} of ${lessonCount} tests passed`;
}

function renderMeter(container, { passedLessons, lessonCount }) {
  const meter = container.querySelector('progress');
  meter.max = lessonCount;
  meter.value = passedLessons;
}

function updateProgressDisplay() {
  const statuses = dashboardRows.map((row) => ({ ...row, status: languages[row.slug].dashboardStatus() }));
  const { slug: suggested, status: resume } = statuses.find(({ slug }) => slug === activeLanguage)
    ?? statuses.find(({ status }) => status.hasProgress) ?? statuses[0];
  const { next } = resume;
  const lessonLabel = next ? `Level ${next.levelIndex + 1} · Lesson ${next.lessonIndex + 1}` : 'All lesson tests passed';
  document.querySelector('#resume-label').textContent = `${languageNames[suggested]} · ${lessonLabel}`;
  document.querySelector('#resume-title').textContent = next?.title ?? 'Revisit a lesson';
  document.querySelector('#resume-description').textContent = next?.rule
    ?? (next ? 'Explore how the letters look, sound, and fit together.' : 'Open the learning path to review a lesson or take a level quiz.');
  const resumeButton = document.querySelector('#resume-lesson');
  resumeButton.replaceChildren(next ? (resume.hasProgress ? 'Continue learning' : 'Start lesson') : 'Review course', ' →');
  resumeButton.onclick = () => enterCourse(suggested, languages[suggested].openNext);
  document.querySelector('#view-resume-course').onclick = () => enterCourse(suggested);
  const words = languageExamples[suggested].map((word) => {
    const tile = document.createElement('span');
    tile.textContent = word;
    tile.lang = languageCodes[suggested];
    return tile;
  });
  document.querySelector('#resume-script').replaceChildren(...words);
  renderMeter(document.querySelector('.resume-card'), resume);
  document.querySelector('#resume-score').textContent = scoreLabel(resume);

  let totalPassed = 0;
  let totalQuizzes = 0;
  let totalTests = 0;
  for (const { status, courseRow, progressRow } of statuses) {
    const nextLabel = courseRow.querySelector('.language-next');
    if (status.next) {
      const location = document.createElement('strong');
      location.textContent = `Level ${status.next.levelIndex + 1} · Lesson ${status.next.lessonIndex + 1}`;
      nextLabel.replaceChildren(location, status.next.title);
    } else {
      nextLabel.textContent = 'All lesson tests passed';
    }
    progressRow.querySelector('.language-next').textContent = `${status.passedLevels} of ${status.levelCount} level quizzes passed`;
    for (const row of [courseRow, progressRow]) {
      renderMeter(row, status);
      row.querySelector('.meter-caption').textContent = scoreLabel(status);
    }
    totalPassed += status.passedLessons;
    totalQuizzes += status.passedLevels;
    totalTests += status.lessonCount;
  }
  const dashboardMeter = document.querySelector('#dashboard-meter');
  dashboardMeter.max = totalTests;
  dashboardMeter.value = totalPassed;
  document.querySelector('#dashboard-total').textContent = `${totalPassed} / ${totalTests}`;
  const totals = [
    ['Lesson tests passed', totalPassed],
    ['Level quizzes passed', totalQuizzes],
    ['Languages started', statuses.filter(({ status }) => status.hasProgress).length],
  ].map(([label, value]) => {
    const block = document.createElement('div');
    const term = document.createElement('dt');
    const count = document.createElement('dd');
    term.textContent = label;
    count.textContent = value;
    block.append(term, count);
    return block;
  });
  document.querySelector('#progress-totals').replaceChildren(...totals);

  const { userId, sync, isCached, canImport } = progressStore.getStatus();
  accountProgress.hidden = !userId;
  importProgress.hidden = !canImport;
  retrySync.hidden = sync !== 'error';
  const message = sync === 'saved' ? 'Progress saved to your Google account.' : sync === 'error'
    ? isCached ? 'Sync is unavailable. Your progress is saved on this device.'
      : 'Sync is unavailable. Keep this tab open and retry to save your progress.'
    : 'Syncing progress…';
  if (accountProgressStatus.textContent !== message) accountProgressStatus.textContent = message;
}

importProgress.addEventListener('click', progressStore.importGuestProgress);
retrySync.addEventListener('click', progressStore.requestSync);
progressStore.subscribe((reason) => {
  if (reason === 'account') {
    activeLanguage = undefined;
    dashboardView = 'learn';
    window.speechSynthesis?.cancel();
    showScreen(true);
  } else {
    updateProgressDisplay();
  }
});

createButton.addEventListener('click', () => {
  if (!username) showScreen(true, true);
});

continueButton.addEventListener('click', () => {
  if (!username) return;
  setActive(true);
  showScreen(true);
});

for (const button of leaveButtons) {
  button.addEventListener('click', () => {
    setActive(false);
    showScreen(true);
  });
}

function hideCourseViews() {
  for (const view of courseViews) view.hidden = true;
}

function showLearningPath() {
  hideCourseViews();
  path.hidden = false;
  pathTitle.focus();
}

for (const back of ['#back-to-learning', '#back-from-korean', '#back-from-german']) {
  document.querySelector(back).addEventListener('click', () => {
    dashboardView = 'learn';
    window.speechSynthesis?.cancel();
    showScreen(true);
    window.scrollTo(0, 0);
  });
}

document.querySelector('#sidebar-learning-path').addEventListener('click', showLearningPath);
function startSpanishReview() {
  hideCourseViews();
  openWordReview();
}

function openCourseTarget(id) {
  const target = document.getElementById(id);
  if (target.disabled) return;
  hideCourseViews();
  target.click();
}

document.querySelector('#start-review').addEventListener('click', startSpanishReview);
for (const button of document.querySelectorAll('[data-course-target]')) {
  button.addEventListener('click', () => openCourseTarget(button.dataset.courseTarget));
}

const spanishViewObserver = new MutationObserver(() => {
  if (spanishFeed.hidden) {
    spanish.clearSelection();
    spanish.stopSpeech();
  }
});
spanishViewObserver.observe(spanishFeed, { attributeFilter: ['hidden'] });

usernameForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (username) return;
  // A profile may have been created in another tab while this form was open.
  loadProfile(readProfile());
  if (username) {
    showScreen(true);
    return;
  }

  const enteredName = usernameInput.value.trim();
  if (!enteredName) {
    usernameInput.setAttribute('aria-invalid', 'true');
    usernameError.textContent = 'Enter a username to continue.';
    usernameInput.focus();
    return;
  }

  username = enteredName;
  saveProfile();
  setActive(true);
  showScreen(true);
});

usernameInput.addEventListener('input', () => {
  usernameInput.removeAttribute('aria-invalid');
  usernameError.textContent = '';
});

showScreen();
