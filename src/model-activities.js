import { lessonTestLength, practiceLength } from './lesson-settings.js';
import { shuffle } from './shuffle.js';

function choice(prompt, answer, options, explanation, answerLanguage) {
  const distractors = [...new Set(options)].filter((value) => value !== answer);
  return { prompt, answer, alternatives: shuffle(distractors).slice(0, 3), explanation, answerLanguage };
}

export function createModelActivities({ language, languageCode, levels, spellingOptions, soundQuestion }) {
  function questionGroups(lesson, test) {
    const practice = lesson.models.slice(0, -lessonTestLength);
    const examples = test ? lesson.models.slice(-lessonTestLength) : practice;
    return examples.map((model) => {
      const { phrase, meaning, before, focus, after, distractors } = model;
      const explanation = `«${phrase}» means “${meaning}” Notice «${focus}».`;
      const spelling = [...distractors, ...spellingOptions(lesson.id, focus)];
      const options = spelling.length ? spelling : practice.map((example) => example.focus);
      const tiles = phrase.split(' ');
      return [
        soundQuestion?.(lesson.id, model, explanation) ?? choice(`Which ${language} sentence expresses “${meaning}”?`, phrase, practice.map((example) => example.phrase), explanation, languageCode),
        choice(`What does «${phrase}» mean?`, meaning, practice.map((example) => example.meaning), explanation, 'en'),
        choice(`Complete «${before}___${after}» to say “${meaning}”`, focus, options, explanation, languageCode),
        { prompt: `Build the model sentence for “${meaning}” Start with «${tiles[0]}».`, tiles, punctuation: '', explanation },
      ];
    });
  }

  function lessonQuestions(levelIndex, lessonIndex, test = false) {
    const groups = questionGroups(levels[levelIndex].lessons[lessonIndex], test);
    const formats = shuffle(groups[0].map((_, index) => index));
    if (test) {
      return shuffle(groups).map((questions, index) => questions[formats[index % formats.length]]);
    }
    // Spread variants of the same example out across the practice round.
    return formats.flatMap((_, round) => shuffle(groups.map((questions, index) =>
      questions[formats[(round + index) % formats.length]]))).slice(0, practiceLength);
  }

  // The level quiz checks one distinct skill from every lesson.
  const courseLevels = levels.map((level) => ({
    ...level,
    review: level.lessons.map((lesson, index) => questionGroups(lesson, true)[index % lessonTestLength][index % 3]),
  }));

  return { lessonQuestions, courseLevels };
}
