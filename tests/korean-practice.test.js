import assert from 'node:assert/strict';
import test from 'node:test';
import { koreanLevels } from '../src/korean-content.js';
import { lessonQuestions } from '../src/korean-practice.js';

test('each Korean lesson test uses five different examples', () => {
  for (const [levelIndex, level] of koreanLevels.entries()) {
    for (const [lessonIndex, lesson] of level.lessons.entries()) {
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const review = lessonQuestions(levelIndex, lessonIndex, true);
        const practice = lessonQuestions(levelIndex, lessonIndex);
        // The variants of one example share the same explanation.
        assert.equal(new Set(review.map(({ explanation }) => explanation)).size, 5, lesson.title);
        assert.equal(new Set(practice.map(({ prompt }) => prompt)).size, 20, lesson.title);
        assert.ok([...practice, ...review].every(({ alternatives, tiles }) =>
          alternatives?.length || tiles?.length > 1), lesson.title);
        if (levelIndex > 0) {
          const formats = review.map(({ prompt }) =>
            prompt.match(/^(Which Korean sentence|What does|Complete|Build the model sentence)/u)?.[0]);
          assert.ok(formats.every(Boolean), lesson.title);
          assert.equal(new Set(formats).size, 4, lesson.title);
        }
      }
    }
  }
});
