import assert from 'node:assert/strict';
import test from 'node:test';
import { spanishCourseLevels, spanishLessonQuestions } from '../src/spanish-practice.js';

test('Spanish covers 35 lessons with distinct worked examples, practice, and test scenes', () => {
  const lessons = spanishCourseLevels.flatMap((level) => level.lessons);
  assert.equal(spanishCourseLevels.length, 6);
  assert.equal(lessons.length, 35);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, 35);

  for (const [levelIndex, level] of spanishCourseLevels.entries()) {
    assert.equal(level.review.length, level.lessons.length);
    for (const [lessonIndex, lesson] of level.lessons.entries()) {
      assert.equal(lesson.examples.length, 3, lesson.title);
      assert.equal(lesson.models.length, 11, lesson.title);
      assert.equal(new Set(lesson.models.map(({ phrase }) => phrase)).size, 11, lesson.title);
      assert.ok(lesson.examples.every((example) => example.every(Boolean)), lesson.title);
      assert.ok(lesson.models.every(({ phrase, focus, meaning }) => phrase && focus && meaning), lesson.title);
      for (let round = 0; round < 6; round += 1) {
        const practice = spanishLessonQuestions(levelIndex, lessonIndex);
        const review = spanishLessonQuestions(levelIndex, lessonIndex, true);
        assert.equal(new Set(practice.map(({ prompt }) => prompt)).size, 20, lesson.title);
        assert.equal(new Set(review.map(({ explanation }) => explanation)).size, 5, lesson.title);
        assert.equal(new Set(review.map(({ prompt }) => prompt.split(' ')[0])).size, 4, lesson.title);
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

test('the starter tests check the actual spelling differences', () => {
  for (const [lessonIndex, mistake] of [[0, 'n'], [1, null], [2, null]]) {
    const question = spanishLessonQuestions(0, lessonIndex, true).find(({ prompt }) => prompt.startsWith('Complete'));
    assert.ok(question);
    if (mistake) assert.ok(question.alternatives.some((option) => option.toLowerCase().includes(mistake)));
    if (lessonIndex === 1) assert.ok(question.alternatives.includes(question.answer.normalize('NFD').replace(/\p{M}/gu, '')));
    if (lessonIndex === 2) assert.ok(question.alternatives.includes(question.answer.slice(1)));
  }
});
