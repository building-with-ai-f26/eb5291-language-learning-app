import assert from 'node:assert/strict';
import test from 'node:test';
import { germanCourseLevels, germanLessonQuestions } from '../src/german-practice.js';

test('German provides 35 lessons with complete, separate practice and test banks', () => {
  const lessons = germanCourseLevels.flatMap((level) => level.lessons);
  assert.equal(germanCourseLevels.length, 6);
  assert.equal(lessons.length, 35);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, lessons.length);
  for (const [levelIndex, level] of germanCourseLevels.entries()) {
    assert.equal(level.review.length, level.lessons.length);
    for (const [lessonIndex, lesson] of level.lessons.entries()) {
      assert.equal(lesson.examples.length, 3, lesson.title);
      assert.ok(lesson.examples.every((example) => example.every(Boolean)), lesson.title);
      assert.equal(new Set(lesson.models.map(({ phrase }) => phrase)).size, 11, lesson.title);
      for (let round = 0; round < 6; round += 1) {
        const practice = germanLessonQuestions(levelIndex, lessonIndex);
        const review = germanLessonQuestions(levelIndex, lessonIndex, true);
        assert.equal(new Set(practice.map(({ prompt }) => prompt)).size, 20, lesson.title);
        assert.equal(new Set(review.map(({ explanation }) => explanation.split(' Notice ')[0])).size, 5, lesson.title);
        assert.equal(new Set(review.map(({ prompt }) => prompt.match(/^(Which|What comes|What does|Complete|Build)/u)?.[0])).size, 4, lesson.title);
        assert.ok(!practice.some(({ explanation }) => review.some((question) => question.explanation === explanation)), lesson.title);
        for (const question of [...practice, ...review]) {
          assert.ok(question.tiles?.length >= 2 || question.alternatives?.length >= 1, question.prompt);
          assert.ok(!question.prompt.includes('undefined'), question.prompt);
          assert.ok(!question.alternatives?.includes(question.answer), question.prompt);
        }
      }
    }
  }
});

test('the spelling and sound tests use German-specific distinctions', () => {
  const umlaut = germanLessonQuestions(0, 0, true).find(({ prompt }) => prompt.startsWith('Complete'));
  assert.ok(umlaut.alternatives.includes(umlaut.answer.normalize('NFD').replace(/\p{M}/gu, '')));
  const sharpS = germanLessonQuestions(0, 1, true);
  assert.ok(sharpS.some(({ prompt }) => prompt.startsWith('What comes just before')));
  const capital = germanLessonQuestions(0, 2, true).find(({ prompt }) => prompt.startsWith('Complete'));
  assert.ok(capital.alternatives.includes(capital.answer.toLowerCase()));
  const ch = germanLessonQuestions(0, 4, true);
  assert.ok(ch.some(({ prompt }) => prompt.startsWith('Which ch sound')));
});
