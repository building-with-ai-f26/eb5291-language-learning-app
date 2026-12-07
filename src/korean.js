import { koreanLevels } from './korean-content.js';
import { createHangulGuide } from './hangul.js';
import { lessonQuestions } from './korean-practice.js';
import { createLessonCourse } from './lesson-course.js';

const korean = createLessonCourse({
  slug: 'korean',
  language: 'Korean',
  languageCode: 'ko',
  nativeName: '한국어',
  intro: 'Start with Hangul or jump to a level that matches what you already know.',
  levels: koreanLevels,
  lessonQuestions,
  // Keep the original lesson IDs for saved progress created before the chart.
  lessonId: (level, lesson) => level === 0 ? (lesson === 0 ? 'chart' : lesson - 1) : lesson,
  renderChart: createHangulGuide,
});

export const openKoreanPath = korean.openPath;

export function updateKoreanDashboard() {
  const { passedLevels } = korean.dashboardStatus();
  document.querySelector('#korean-progress').textContent = `${passedLevels} of ${koreanLevels.length} level quizzes passed`;
}

document.querySelector('#back-from-korean').addEventListener('click', korean.stopSpeech);
