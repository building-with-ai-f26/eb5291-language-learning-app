import { germanLevels } from './german-content.js';
import { createModelActivities } from './model-activities.js';

function spellingOptions(lessonId, focus) {
  switch (lessonId) {
    case 'umlauts': return [focus.normalize('NFD').replace(/\p{M}/gu, ''), ...'äöü'];
    case 'sharp-s': return ['ß', 'ss', 's'];
    case 'noun-capitals': return [focus.toLowerCase()];
    case 'vowel-pairs': return ['ei', 'ie', 'eu', 'äu'];
    case 'ch': return ['ck', 'sch', 'h'];
    case 'sh-sounds': return /^[A-Z]/u.test(focus) ? ['Sch', 'Sp', 'St', 'S'] : ['sch', 'sp', 'st', 's'];
    default: return [];
  }
}

function soundQuestion(lessonId, { phrase, before, focus }, explanation) {
  if (lessonId === 'ch') {
    const sounds = ['The lighter sound in ich', 'The rougher sound in Bach'];
    const rough = /[aou]$/iu.test(before);
    return { prompt: `Which ch sound is used in «${phrase}»?`, answer: sounds[Number(rough)],
      alternatives: [sounds[Number(!rough)]], answerLanguage: 'en',
      explanation: `${explanation} Use ${sounds[Number(rough)].toLowerCase()} here.` };
  }
  if (lessonId === 'sharp-s') {
    const sounds = ['A short vowel', 'A long vowel or diphthong'];
    const long = focus === 'ß';
    return { prompt: `What comes just before «${focus}» in «${phrase}»?`, answer: sounds[Number(long)],
      alternatives: [sounds[Number(!long)]], answerLanguage: 'en',
      explanation: `${explanation} Here ${focus} follows ${sounds[Number(long)].toLowerCase()}.` };
  }
  return undefined;
}

export const { lessonQuestions: germanLessonQuestions, courseLevels: germanCourseLevels } =
  createModelActivities({ language: 'German', languageCode: 'de', levels: germanLevels, spellingOptions, soundQuestion });
