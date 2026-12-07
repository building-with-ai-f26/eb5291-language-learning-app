import { createModelActivities } from './model-activities.js';
import { spanishLevels } from './spanish-content.js';

function spellingOptions(lessonId, focus) {
  switch (lessonId) {
    case 'enye': return focus === 'Ñ' ? ['N', 'NN'] : ['n', 'nn'];
    case 'accents': return [focus.normalize('NFD').replace(/\p{M}/gu, '')];
    case 'signs': return [focus.slice(1), focus.slice(0, -1), focus.replace(/^[¿¡]/u, (sign) => sign === '¿' ? '¡' : '¿')];
    case 'r-rr': return focus === 'R' ? ['RR'] : ['r', 'rr'];
    case 'g-j': return ['g', 'j', 'gu', 'gü'];
    default: return [];
  }
}

export const { lessonQuestions: spanishLessonQuestions, courseLevels: spanishCourseLevels } =
  createModelActivities({ language: 'Spanish', languageCode: 'es', levels: spanishLevels, spellingOptions });
