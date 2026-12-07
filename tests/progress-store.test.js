import assert from 'node:assert/strict';
import test from 'node:test';
import { createProgressStore } from '../src/progress-store.js';

function browserStorage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    keys: () => values.keys(),
  };
}

function testServer() {
  const accounts = new Map();
  return {
    async read(userId) { return [...(accounts.get(userId)?.values() ?? [])]; },
    async save(userId, rows) {
      if (!accounts.has(userId)) accounts.set(userId, new Map());
      for (const row of rows) accounts.get(userId).set(`${row.course}:${row.milestone}`, row);
    },
  };
}

function makeBrowser(storage = browserStorage()) {
  const queue = [];
  const store = createProgressStore(storage, (callback) => queue.push(callback));
  return {
    store,
    async sync() {
      while (queue.length) {
        queue.shift()();
        await new Promise(setImmediate);
      }
    },
  };
}

test('guest progress imports by choice and then follows the account across browsers', async () => {
  const server = testServer();
  const first = makeBrowser(browserStorage({
    'word-of-mouth.korean-progress': '["lesson-test-0-chart"]',
    'spanish-study.level-two-unlocked': 'true',
  }));
  assert.ok(first.store.readCourse('korean').has('lesson-test-0-chart'));
  first.store.setAccount('learner-one', server);
  await first.sync();
  assert.equal(first.store.readCourse('korean').size, 0);
  assert.ok(first.store.getStatus().canImport);
  first.store.importGuestProgress();
  first.store.record('german', 'lesson-test-0-umlauts');
  await first.sync();
  assert.equal(first.store.getStatus().sync, 'saved');
  assert.equal(first.store.getStatus().canImport, false);

  const second = makeBrowser();
  second.store.setAccount('learner-one', server);
  await second.sync();
  assert.ok(second.store.readCourse('korean').has('lesson-test-0-chart'));
  assert.ok(second.store.readCourse('german').has('lesson-test-0-umlauts'));
  assert.ok(second.store.readCourse('spanish-extra').has('level-two-unlocked'));

  first.store.setAccount();
  assert.ok(first.store.readCourse('korean').has('lesson-test-0-chart'));
  assert.equal(first.store.readCourse('german').size, 0);
  first.store.setAccount('learner-two', server);
  await first.sync();
  assert.equal(first.store.readCourse('korean').size, 0);
  assert.equal(first.store.readCourse('spanish-extra').size, 0);
});

test('offline completions survive reload and merge with new completions on another device', async () => {
  const storage = browserStorage();
  const server = testServer();
  const disconnected = {
    async read() { throw new Error('offline'); },
  };
  const first = makeBrowser(storage);
  first.store.setAccount('learner-one', disconnected);
  first.store.record('spanish', 'lesson-test-0-enye');
  await first.sync();
  assert.equal(first.store.getStatus().sync, 'error');
  assert.equal(first.store.getStatus().isCached, true);

  const second = makeBrowser();
  second.store.setAccount('learner-one', server);
  second.store.record('german', 'review-0');
  await second.sync();

  const reloaded = makeBrowser(storage);
  reloaded.store.setAccount('learner-one', server);
  assert.ok(reloaded.store.readCourse('spanish').has('lesson-test-0-enye'));
  await reloaded.sync();
  assert.ok(reloaded.store.readCourse('german').has('review-0'));
  second.store.requestSync();
  await second.sync();
  assert.ok(second.store.readCourse('spanish').has('lesson-test-0-enye'));
});

test('a late read cannot restore progress into a different signed-in account', async () => {
  let completeRead;
  const firstServer = {
    read: () => new Promise((resolve) => { completeRead = resolve; }),
    async save() { assert.fail('An expired account session must not start a write'); },
  };
  const browser = makeBrowser();
  browser.store.setAccount('learner-one', firstServer);
  await browser.sync();
  browser.store.setAccount('learner-two', testServer());
  completeRead([{ course: 'german', milestone: 'review-0' }]);
  await browser.sync();
  assert.equal(browser.store.getStatus().userId, 'learner-two');
  assert.equal(browser.store.readCourse('german').size, 0);
});
