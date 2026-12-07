import { openWordReview, unlockedLevel } from './vocabulary.js';
import { openKoreanPath, updateKoreanDashboard } from './korean.js';
import { openGermanPath, updateGermanDashboard } from './german.js';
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
const pathUsername = document.querySelector('#path-username');
const usernameScreen = document.querySelector('#username-screen');
const usernameForm = document.querySelector('#username-form');
const usernameInput = document.querySelector('#username');
const usernameError = document.querySelector('#username-error');
const course = document.querySelector('#spanish-course');
const koreanCourse = document.querySelector('#korean-course');
const germanCourse = document.querySelector('#german-course');
const courseViews = course.querySelectorAll('.course-feed > section');
const spanishFeed = document.querySelector('#spanish-feed');
const path = document.querySelector('.path');
const pathTitle = document.querySelector('#path-title');
const learningHome = document.querySelector('#learning-home');
const learningTitle = document.querySelector('#learning-title');
const learningUsername = document.querySelector('#learning-username');
const courseProgress = document.querySelector('#course-progress');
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
  course.hidden = true;
  koreanCourse.hidden = true;
  germanCourse.hidden = true;
  learningHome.hidden = !showLearning;
  createButton.hidden = Boolean(username);
  continueButton.hidden = !username;
  continueButton.textContent = username ? `Continue as ${username}` : '';
  pathUsername.textContent = signedIn ? 'Google account' : username;
  learningUsername.textContent = pathUsername.textContent;
  for (const button of leaveButtons) button.hidden = signedIn;
  updateProgressDisplay();

  if (moveFocus) {
    const nextFocus = signedIn ? learningTitle : choosingUsername ? usernameInput : active ? learningTitle : welcomeTitle;
    nextFocus.focus();
  }
}

function updateProgressDisplay() {
  courseProgress.textContent = unlockedLevel() === 2
    ? 'Extra practice review passed · Sentence building unlocked'
    : 'Extra practice review available';
  const { passedLessons } = spanish.dashboardStatus();
  const spanishLessonCount = spanishLevels.reduce((count, { lessons }) => count + lessons.length, 0);
  document.querySelector('#spanish-curriculum-progress').textContent = `${passedLessons} of ${spanishLessonCount} lesson tests passed`;
  updateKoreanDashboard();
  updateGermanDashboard();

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

for (const button of document.querySelectorAll('[data-open-spanish]')) {
  button.addEventListener('click', () => {
    learningHome.hidden = true;
    course.hidden = false;
    spanish.openPath();
  });
}

for (const button of document.querySelectorAll('[data-open-korean]')) {
  button.addEventListener('click', () => {
    learningHome.hidden = true;
    koreanCourse.hidden = false;
    openKoreanPath();
  });
}

for (const button of document.querySelectorAll('[data-open-german]')) {
  button.addEventListener('click', () => {
    learningHome.hidden = true;
    germanCourse.hidden = false;
    openGermanPath();
  });
}

document.querySelector('#back-from-korean').addEventListener('click', () => showScreen(true));
document.querySelector('#back-from-german').addEventListener('click', () => showScreen(true));

for (const logo of document.querySelectorAll('[data-brand-home]')) {
  logo.addEventListener('click', () => {
    const back = logo.dataset.brandHome;
    if (back) document.getElementById(back).click();
    else learningTitle.focus();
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

document.querySelector('#back-to-learning').addEventListener('click', () => {
  spanish.stopSpeech();
  showScreen(true);
});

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
