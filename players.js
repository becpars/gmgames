// Who's playing? Shared by every page.
// The choice lasts until the tab is closed. Each player's settings and scores are saved
// separately on this device; their finished levels, outfit and animal are also saved online
// (see "saved online", below), so those are the same on any device.
//
// Teacher mode (goodmusic.games/teacher, or the teacher password at the student sign-in) plays on a temporary copy of everyone's saves,
// with every level open. Nothing done there reaches the real saves, on this device or online, and the
// copy is thrown away on signing out or closing the tab.
//
// The students' names aren't written anywhere on the site: they're scrambled with the sign-in
// password (NAMES, below), and typing the password is what unscrambles them. So neither the names
// nor the password can be read from these files, and neither belongs in a comment here.
// To change a name or the password, NAMES has to be made again: JSON like
// {"rabbit":{"name":"…","title":"…"},…}, encrypted with AES-GCM and a PBKDF2 key (see unlock).
// TEACHER holds a copy of the names and of the key that the student password makes, so it has to be
// made again whenever NAMES is.
window.Players = (() => {
  const levels = p => window.Levels ? Levels.list(p) : [];   // the numbers of their levels, from levels.js
  // the plain address can't unscramble anything, so move to the secure one
  if (location.protocol === 'http:' && /(^|\.)goodmusic\.games$/.test(location.hostname)) location.protocol = 'https:';

  // each student goes by the animal they start with
  const list = ['rabbit', 'fox', 'zebra', 'axolotl'].map(a => ({ id: a, animal: a, name: '', title: '' }));
  const NAMES = {
    salt: 'azWGgzvH2DskW/RF+s4s+A==',
    iv: 'rQsyT4LuG7vpEQLw',
    data: 'pf2nn2BzHgB4+wdv3Q7HobRNbl7x75ooAY4uGWm1i0bt5otMKvMDBU6ig6fZXEiWte01K6fdz4s0mcg16PlLcwZDgY1wFto5zWHsNV3SZNwnluDnKv/Jt2oDjKpmzGcnnbKaHMXqYOGhiVtd8tLbrIvHLWcbubzN48YJA/F9dOj5tysMflfEZDQOb1P5g+Qw/BUN9Ooiv1bTmxrgxwH7bwkwY8a/ylP3X01F/m5vNnYA0VdQ37lYde+mhF9Fgo5p6ga9vF4UwR+3PZ5PUjyYdh+uvBKFQFY1OBLj3/EY4HUXAXw9USlK7oUsYK1jDcte1Yki/9YOQuGr6Qrl8YpiANa1MyKfK4VaTFgageCl6nU=',
  };
  // the same names, and the key to the online saves, scrambled with the teacher password instead
  const TEACHER = {
    salt: 'ata+l6jdIx3/MhEfbVqSng==',
    iv: 'R7qylQDCju92Wcbv',
    data: 'DETUlm7u49+m73LY7MBUKDMFVvRdwfnDoctPB3hXkrlADMz8w6Kj9EA2cwQYXvGVsu9YN3QLqr/VcfNLmeaUvK4SuUwgvxCCG2jBUbJBNo0L8EGfuhXJMZR9pENjHCAXvJ+dF2EnhOsg3rCddyNTgrSQQRYg2bLp7IvimCjaXJujxhTYFr4kJAgKxaUZ5wwAJPmvYEwr8KvJ+2RYoqUOgulPGE9MM2BZVk9+A9AVPJ0OMRFqsIgvZOVAphFJ6wXip7BznSuqlGebJHOXzXJ762DSYzcp9pinHFoHKL4y8vJ96LZV/jkMsmpI/GNref74IOW3QmxwMAKzpuc60tHonB8n4SA3XUkLi2OCiHlIgKWw06RyFa2d4oKqGAojv/QndcfkQfTmyJFrfwiFFOV5ocnjyFF6wqceQDBckwY0wg4QeLMHXSyWbGbClYB3KQixST8VvZXEFA81oE17+7djKwv6qhJCsyrIIKaxMwxRAv1W+GZjbtqhiI/weXHCv5P0958O8kXikuL19PgwCfER2SFV9pqP1/YSX1Jo5XXnvo8=',
  };

  // ---- teacher mode ----
  let teacher = false;
  try { teacher = !!sessionStorage.getItem('teacher'); } catch (e) {}
  const copy = {
    getItem: k => sessionStorage.getItem(`copy:${k}`),
    setItem: (k, v) => sessionStorage.setItem(`copy:${k}`, v),
  };
  // where everything about the students is read and saved: always use this, never localStorage itself
  const store = () => teacher ? copy : localStorage;
  function startTeaching() {
    teacher = true;
    sessionStorage.setItem('teacher', 'yes');
    for (const k of ['notecatcher', ...list.flatMap(p => [`notecatcher:${p.id}`, `outfit:${p.id}`, `animal:${p.id}`])]) {
      const saved = localStorage.getItem(k);
      if (saved !== null) copy.setItem(k, saved);
    }
  }
  function stopTeaching() {
    teacher = false;
    try { for (const k of Object.keys(sessionStorage)) if (k === 'teacher' || k.startsWith('copy:')) sessionStorage.removeItem(k); } catch (e) {}
  }

  // signed in until the tab is closed, or until they go back to the home page
  let signedIn = false;
  function useNames(json) {
    const names = JSON.parse(json);
    for (const p of list) Object.assign(p, names[p.id]);
    signedIn = true;
  }
  try { if (sessionStorage.getItem('savesKey')) useNames(sessionStorage.getItem('names') || 'x'); } catch (e) {}

  // what's scrambled in NAMES or TEACHER, and the spare key the password makes; null if it's the wrong
  // password (capitals, spaces and apostrophes don't matter)
  async function unlock(box, password) {
    const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const word = new TextEncoder().encode(password.toLowerCase().replace(/[\s'‘’`]+/g, ''));
    const base = await crypto.subtle.importKey('raw', word, 'PBKDF2', false, ['deriveBits']);
    // a password makes two keys: one to unscramble, and for the student password, one that opens the online saves
    const keys = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(box.salt), iterations: 600000 }, base, 512));
    const key = await crypto.subtle.importKey('raw', keys.slice(0, 32), 'AES-GCM', false, ['decrypt']);
    try {
      const text = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.data)));
      return { text, spare: [...keys.slice(32)].map(b => b.toString(16).padStart(2, '0')).join('') };
    } catch (e) { return null; }
  }

  // resolves to true if the password is right. The teacher password starts teacher mode wherever it's
  // typed; with teacherOnly, the student password won't do.
  async function signIn(password, teacherOnly = false) {
    const student = teacherOnly ? null : await unlock(NAMES, password);
    const opened = student || await unlock(TEACHER, password);
    if (!opened) return false;
    const inside = student ? null : JSON.parse(opened.text);
    const json = student ? opened.text : JSON.stringify(inside.names);
    stopTeaching();
    if (!student) startTeaching();
    useNames(json);
    savesKey = student ? opened.spare : inside.savesKey;
    try { sessionStorage.setItem('names', json); sessionStorage.setItem('savesKey', savesKey); } catch (e) {}
    return true;
  }

  // ---- saved online ----
  // Everything is saved on this device first, so the games work even if the internet doesn't.
  // Each change also goes into "unsent:<id>" until it has reached the online saves (saves/worker.js).
  const SAVES = 'https://saves.goodmusic.games/saves';
  let savesKey = null;
  try { savesKey = sessionStorage.getItem('savesKey'); } catch (e) {}
  const read = k => { try { return JSON.parse(store().getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { store().setItem(k, JSON.stringify(v)); } catch (e) {} };
  const doneLevels = p => { const done = (read(`notecatcher:${p.id}`) || {}).levelsDone || {}; return levels(p).filter(n => done[n]); };

  async function ask(path, options = {}) {
    const r = await fetch(SAVES + path, { ...options, headers: { Authorization: `Bearer ${savesKey}`, 'Content-Type': 'application/json' } });
    if (!r.ok) throw new Error(`saves: ${r.status}`);
    return r.json();
  }
  // note a change, and send it once they've stopped changing their mind
  const timers = {};
  function changed(p, change) {
    if (!signedIn || teacher) return;
    write(`unsent:${p.id}`, { ...read(`unsent:${p.id}`), ...change });
    clearTimeout(timers[p.id]);
    timers[p.id] = setTimeout(() => send(p).catch(() => {}), 600);
  }
  async function send(p) {
    if (teacher) return;
    clearTimeout(timers[p.id]);
    const body = localStorage.getItem(`unsent:${p.id}`);
    if (!body || !savesKey) return;
    await ask(`/${p.id}`, { method: 'PATCH', body, keepalive: true });
    if (localStorage.getItem(`unsent:${p.id}`) === body) localStorage.removeItem(`unsent:${p.id}`);   // unless there's been another change since
  }
  addEventListener('pagehide', () => { for (const p of list) send(p).catch(() => {}); });

  // send anything that hasn't gone yet, then bring this device up to date. False if the saves can't be reached.
  async function sync() {
    if (!savesKey) return false;
    if (teacher) return refreshCopy();
    try {
      let online = await ask(''), sent = false;
      for (const p of list) {
        const there = online[p.id] || { levels: [], outfit: null, animal: null }, unsent = read(`unsent:${p.id}`) || {};
        // things from before this device was connected
        if (doneLevels(p).some(n => !there.levels.includes(n))) unsent.levels = doneLevels(p);
        if (there.outfit === null && read(`outfit:${p.id}`)) unsent.outfit ??= read(`outfit:${p.id}`);
        if (there.animal === null && localStorage.getItem(`animal:${p.id}`)) unsent.animal ??= localStorage.getItem(`animal:${p.id}`);
        if (Object.keys(unsent).length) { write(`unsent:${p.id}`, unsent); await send(p); sent = true; }
      }
      if (sent) online = await ask('');
      for (const p of list) if (online[p.id] && !localStorage.getItem(`unsent:${p.id}`)) update(p, online[p.id]);
      return true;
    } catch (e) { return false; }
  }
  // bring one student up to date here with what's saved online
  function update(p, there) {
    if (there.levels.some(n => !doneLevels(p).includes(n))) {
      const saved = read(`notecatcher:${p.id}`) || {};
      write(`notecatcher:${p.id}`, { ...saved, levelsDone: { ...saved.levelsDone, ...Object.fromEntries(there.levels.map(n => [n, true])) } });
    }
    if (there.outfit) write(`outfit:${p.id}`, there.outfit);
    if (there.animal) store().setItem(`animal:${p.id}`, there.animal);
  }
  // teacher mode only looks at the online saves, and only once, so it doesn't undo what's been tried out since
  async function refreshCopy() {
    if (copy.getItem('fresh')) return true;
    try {
      const online = await ask('');
      if (!teacher) return false;
      for (const p of list) if (online[p.id]) update(p, online[p.id]);
      copy.setItem('fresh', 'yes');
      return true;
    } catch (e) { return false; }
  }

  let chosen = null;
  try { chosen = sessionStorage.getItem('player'); } catch (e) {}

  const current = () => signedIn && list.find(p => p.id === chosen) || null;
  return {
    list,
    levels,
    signIn,
    signedIn: () => signedIn,
    teacher: () => signedIn && teacher,
    store,
    sync,
    levelDone: p => changed(p, { levels: doneLevels(p) }),     // call this once the game has saved
    signOut() {
      signedIn = false;
      stopTeaching();
      chosen = null;
      for (const p of list) p.name = p.title = '';
      try { savesKey = null; sessionStorage.removeItem('names'); sessionStorage.removeItem('savesKey'); sessionStorage.removeItem('player'); } catch (e) {}
    },
    current,                                                   // the player, or null in free play
    choose(id) {                                               // null means "ask again"
      chosen = id;
      try {
        if (id) sessionStorage.setItem('player', id);
        else sessionStorage.removeItem('player');
      } catch (e) {}
    },
    // what each player's avatar is wearing (see avatars.js), won by finishing a level with no mistakes
    outfit(p) {
      try {
        const on = JSON.parse(store().getItem(`outfit:${p.id}`) || '[]');
        return Array.isArray(on) ? on.filter(i => Avatars.ITEMS[i]) : [];
      } catch (e) { return []; }
    },
    dress(p, outfit) {
      if (JSON.stringify(outfit) === store().getItem(`outfit:${p.id}`)) return;   // nothing new
      write(`outfit:${p.id}`, outfit);
      changed(p, { outfit });
    },
    // which animal they are: their own from the list above, unless they've changed it
    animal(p) {
      let a = null;
      try { a = store().getItem(`animal:${p.id}`); } catch (e) {}
      return Object.hasOwn(Avatars.ANIMALS, a || '') ? a : p.animal;
    },
    become(p, animal) { try { store().setItem(`animal:${p.id}`, animal); } catch (e) {} changed(p, { animal }); },
    // their own animal, plus the ones that aren't anybody's
    animalChoices: p => Object.keys(Avatars.ANIMALS).filter(a => a === p.animal || !list.some(q => q.animal === a)),
    // won every level? Then their avatar sparkles and their name gets its title
    finished(p) {
      const all = levels(p).length;
      return all > 0 && doneLevels(p).length === all;
    },
    avatar: p => Avatars.picture(Players.animal(p), Players.outfit(p), Players.finished(p)),
    name: p => Players.finished(p) ? `${p.title} ${p.name}` : p.name,
    // where a game saves: 'notecatcher' in free play, 'notecatcher:zebra' for the zebra
    saveKey: game => current() ? `${game}:${current().id}` : game,
    // level 1 is always open; each later level opens once the one before it has been won
    isOpen(game, level) {
      if (level <= 1 || teacher) return true;
      try {
        const saved = JSON.parse(store().getItem(this.saveKey(game)) || 'null');
        return !!(saved && saved.levelsDone && saved.levelsDone[level - 1]);
      } catch (e) { return false; }
    },
  };
})();
