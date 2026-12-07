const guestKeys = {
  korean: 'word-of-mouth.korean-progress',
  spanish: 'word-of-mouth.spanish-course-progress',
  german: 'word-of-mouth.german-course-progress',
  'spanish-extra': 'spanish-study.level-two-unlocked',
};

const legacyUnlock = 'level-two-unlocked';
const accountCachePrefix = (userId) => `word-of-mouth.account-progress.${userId}.`;

function validCompletion(course, milestone) {
  if (course === 'spanish-extra') return milestone === legacyUnlock;
  return Object.hasOwn(guestKeys, course) && typeof milestone === 'string'
    && /^(lesson(-test)?-[0-9]+-[a-z0-9-]+|review-[0-9]+)$/u.test(milestone) && milestone.length <= 80;
}

function addRows(entries, rows) {
  for (const { course, milestone } of rows) {
    if (validCompletion(course, milestone)) entries.set(`${course}:${milestone}`, { course, milestone });
  }
}

export function createProgressStore(storage, schedule = (callback) => setTimeout(callback, 0)) {
  const listeners = new Set();
  const guest = new Map();
  let account;

  function readArray(key) {
    try {
      const value = JSON.parse(storage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function refreshGuest() {
    for (const [course, key] of Object.entries(guestKeys)) {
      if (course === 'spanish-extra') {
        try {
          if (storage.getItem(key) === 'true') addRows(guest, [{ course, milestone: legacyUnlock }]);
        } catch {
          // The guest can continue with in-memory progress.
        }
      } else {
        addRows(guest, readArray(key).map((milestone) => ({ course, milestone })));
      }
    }
  }

  function refreshCache(state) {
    const prefix = accountCachePrefix(state.userId);
    try {
      for (const key of storage.keys()) {
        if (!key.startsWith(prefix)) continue;
        const [course, milestone] = key.slice(prefix.length).split(':');
        addRows(state.entries, [{ course, milestone }]);
      }
    } catch {
      // Progress from this visit can still be synced.
    }
  }

  function persist(key, value) {
    try {
      storage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function persistAccount(state) {
    const prefix = accountCachePrefix(state.userId);
    let cached = true;
    // Independent keys let multiple tabs add completions without overwriting one another.
    for (const key of state.entries.keys()) {
      if (!persist(prefix + key, '1')) cached = false;
    }
    state.isCached = cached;
    return state.isCached;
  }

  function notify(reason) {
    for (const listener of listeners) listener(reason);
  }

  function entriesForCourse(entries, course) {
    return new Set([...entries.values()].filter((item) => item.course === course).map(({ milestone }) => milestone));
  }

  function getStatus() {
    refreshGuest();
    return {
      userId: account?.userId,
      sync: account?.sync,
      isCached: account?.isCached,
      canImport: Boolean(account && [...guest.keys()].some((key) => !account.entries.has(key))),
    };
  }

  function readCourse(course) {
    if (account) refreshCache(account);
    else refreshGuest();
    return entriesForCourse(account?.entries ?? guest, course);
  }

  function requestSync() {
    const state = account;
    if (!state) return;
    state.requested = true;
    if (state.running) return;
    state.running = true;
    state.sync = 'syncing';
    notify('status');
    // Schedule work outside Supabase's synchronous auth-change callback.
    schedule(() => void syncAccount(state));
  }

  async function syncAccount(state) {
    try {
      while (account === state && state.requested) {
        state.requested = false;
        const remote = new Map();
        addRows(remote, await state.remote.read(state.userId));
        if (account !== state) return;
        refreshCache(state);
        addRows(state.entries, remote.values());
        const pending = [...state.entries].filter(([key]) => !remote.has(key)).map(([, row]) => row);
        persistAccount(state);
        notify('progress');
        if (pending.length) await state.remote.save(state.userId, pending);
      }
      if (account === state) state.sync = 'saved';
    } catch {
      // The account-specific cache is kept for retries and offline use.
      if (account === state) state.sync = 'error';
    } finally {
      state.running = false;
      if (account === state) notify('status');
    }
  }

  function setAccount(userId, remote) {
    if (account?.userId === userId) return;
    account = userId ? { userId, remote, entries: new Map(), running: false, sync: 'syncing' } : undefined;
    if (account) {
      refreshCache(account);
      persistAccount(account);
    }
    notify('account');
    if (account) requestSync();
  }

  function record(course, milestone) {
    if (!validCompletion(course, milestone)) return false;
    if (account) {
      refreshCache(account);
      addRows(account.entries, [{ course, milestone }]);
      const cached = persistAccount(account);
      notify('progress');
      requestSync();
      return cached;
    }

    refreshGuest();
    addRows(guest, [{ course, milestone }]);
    const value = course === 'spanish-extra' ? 'true' : JSON.stringify([...entriesForCourse(guest, course)]);
    const cached = persist(guestKeys[course], value);
    notify('progress');
    return cached;
  }

  function importGuestProgress() {
    if (!account) return;
    refreshGuest();
    refreshCache(account);
    addRows(account.entries, guest.values());
    persistAccount(account);
    notify('progress');
    requestSync();
  }

  function onStorage(key) {
    if (key === null || Object.values(guestKeys).includes(key)
      || (account && key?.startsWith(accountCachePrefix(account.userId)))) {
      if (account) refreshCache(account);
      notify('progress');
    }
  }

  return {
    getStatus, readCourse, record, setAccount, importGuestProgress, requestSync, onStorage,
    subscribe(listener) { listeners.add(listener); },
  };
}

export const progressStore = createProgressStore({
  keys: () => Object.keys(globalThis.localStorage),
  getItem: (key) => globalThis.localStorage.getItem(key),
  setItem: (key, value) => globalThis.localStorage.setItem(key, value),
});

globalThis.addEventListener?.('online', progressStore.requestSync);
globalThis.addEventListener?.('focus', progressStore.requestSync);
globalThis.addEventListener?.('storage', ({ key }) => progressStore.onStorage(key));
