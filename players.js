// Who's playing? Shared by every page.
// The choice lasts until the tab is closed. Each player's settings and scores
// are saved separately, on this device only.
//
// The students' names aren't written anywhere on the site: they're scrambled with the sign-in
// password (NAMES, below), and typing the password is what unscrambles them. So neither the names
// nor the password can be read from these files, and neither belongs in a comment here.
// To change a name or the password, NAMES has to be made again: JSON like
// {"rabbit":{"name":"…","title":"…"},…}, encrypted with AES-GCM and a PBKDF2 key (see signIn).
window.Players = (() => {
  // the plain address can't unscramble anything, so move to the secure one
  if (location.protocol === 'http:' && /(^|\.)goodmusic\.games$/.test(location.hostname)) location.protocol = 'https:';

  // each student goes by the animal they start with
  const list = ['rabbit', 'fox', 'zebra', 'axolotl'].map(a => ({ id: a, animal: a, name: '', title: '' }));
  const NAMES = {
    salt: 'azWGgzvH2DskW/RF+s4s+A==',
    iv: 'rQsyT4LuG7vpEQLw',
    data: 'pf2nn2BzHgB4+wdv3Q7HobRNbl7x75ooAY4uGWm1i0bt5otMKvMDBU6ig6fZXEiWte01K6fdz4s0mcg16PlLcwZDgY1wFto5zWHsNV3SZNwnluDnKv/Jt2oDjKpmzGcnnbKaHMXqYOGhiVtd8tLbrIvHLWcbubzN48YJA/F9dOj5tysMflfEZDQOb1P5g+Qw/BUN9Ooiv1bTmxrgxwH7bwkwY8a/ylP3X01F/m5vNnYA0VdQ37lYde+mhF9Fgo5p6ga9vF4UwR+3PZ5PUjyYdh+uvBKFQFY1OBLj3/EY4HUXAXw9USlK7oUsYK1jDcte1Yki/9YOQuGr6Qrl8YpiANa1MyKfK4VaTFgageCl6nU=',
  };

  // signed in until the tab is closed, or until they go back to the home page
  let signedIn = false;
  function useNames(json) {
    const names = JSON.parse(json);
    for (const p of list) Object.assign(p, names[p.id]);
    signedIn = true;
  }
  try { useNames(sessionStorage.getItem('names') || 'x'); } catch (e) {}

  // resolves to true if the password is right (capitals and spaces don't matter)
  async function signIn(password) {
    const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const word = new TextEncoder().encode(password.toLowerCase().replace(/\s+/g, ''));
    const base = await crypto.subtle.importKey('raw', word, 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(NAMES.salt), iterations: 600000 },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    let json;
    try { json = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(NAMES.iv) }, key, bytes(NAMES.data))); }
    catch (e) { return false; }   // wrong password
    useNames(json);
    try { sessionStorage.setItem('names', json); } catch (e) {}
    return true;
  }

  let chosen = null;
  try { chosen = sessionStorage.getItem('player'); } catch (e) {}

  const current = () => signedIn && list.find(p => p.id === chosen) || null;
  return {
    list,
    signIn,
    signedIn: () => signedIn,
    signOut() {
      signedIn = false;
      chosen = null;
      for (const p of list) p.name = p.title = '';
      try { sessionStorage.removeItem('names'); sessionStorage.removeItem('player'); } catch (e) {}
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
        const on = JSON.parse(localStorage.getItem(`outfit:${p.id}`) || '[]');
        return Array.isArray(on) ? on.filter(i => Avatars.ITEMS[i]) : [];
      } catch (e) { return []; }
    },
    dress(p, outfit) { try { localStorage.setItem(`outfit:${p.id}`, JSON.stringify(outfit)); } catch (e) {} },
    // which animal they are: their own from the list above, unless they've changed it
    animal(p) {
      let a = null;
      try { a = localStorage.getItem(`animal:${p.id}`); } catch (e) {}
      return Object.hasOwn(Avatars.ANIMALS, a || '') ? a : p.animal;
    },
    become(p, animal) { try { localStorage.setItem(`animal:${p.id}`, animal); } catch (e) {} },
    // their own animal, plus the ones that aren't anybody's
    animalChoices: p => Object.keys(Avatars.ANIMALS).filter(a => a === p.animal || !list.some(q => q.animal === a)),
    // won all five levels? Then their avatar sparkles and their name gets its title
    finished(p) {
      try {
        const done = JSON.parse(localStorage.getItem(`notecatcher:${p.id}`) || 'null').levelsDone;
        return [1, 2, 3, 4, 5].every(n => done[n]);
      } catch (e) { return false; }
    },
    avatar: p => Avatars.picture(Players.animal(p), Players.outfit(p), Players.finished(p)),
    name: p => Players.finished(p) ? `${p.title} ${p.name}` : p.name,
    // where a game saves: 'notecatcher' in free play, 'notecatcher:zebra' for the zebra
    saveKey: game => current() ? `${game}:${current().id}` : game,
    // level 1 is always open; each later level opens once the one before it has been won
    isOpen(game, level) {
      if (level <= 1) return true;
      try {
        const saved = JSON.parse(localStorage.getItem(this.saveKey(game)) || 'null');
        return !!(saved && saved.levelsDone && saved.levelsDone[level - 1]);
      } catch (e) { return false; }
    },
  };
})();
