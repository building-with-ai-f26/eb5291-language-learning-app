import { germanCourseLevels, germanLessonQuestions } from './german-practice.js';
import { createLessonCourse } from './lesson-course.js';

export const german = createLessonCourse({
  slug: 'german',
  language: 'German',
  languageCode: 'de',
  nativeName: 'Deutsch',
  intro: 'Start with German letters and sounds, or jump to the level you want to practice.',
  levels: germanCourseLevels,
  lessonQuestions: germanLessonQuestions,
  lessonId: (levelIndex, lessonIndex) => germanCourseLevels[levelIndex].lessons[lessonIndex].id,
});
