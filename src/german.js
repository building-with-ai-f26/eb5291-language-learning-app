import { germanCourseLevels, germanLessonQuestions } from './german-practice.js';
import { createLessonCourse } from './lesson-course.js';

const german = createLessonCourse({
  slug: 'german',
  language: 'German',
  languageCode: 'de',
  nativeName: 'Deutsch',
  intro: 'Start with German letters and sounds, or jump to the level you want to practice.',
  levels: germanCourseLevels,
  lessonQuestions: germanLessonQuestions,
  lessonId: (levelIndex, lessonIndex) => germanCourseLevels[levelIndex].lessons[lessonIndex].id,
});

export const openGermanPath = german.openPath;

export function updateGermanDashboard() {
  const { passedLessons } = german.dashboardStatus();
  const lessonCount = germanCourseLevels.reduce((count, { lessons }) => count + lessons.length, 0);
  document.querySelector('#german-progress').textContent = `${passedLessons} of ${lessonCount} lesson tests passed`;
}

document.querySelector('#back-from-german').addEventListener('click', german.stopSpeech);
