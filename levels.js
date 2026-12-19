// THE LEVELS
//
// "everyone" is what each student plays unless they have their own version below. Students go by the
// animal they started with, so that no names are on the site (even if they've changed their animal).
// To give one student a different level, copy a line into their section and change it.
// "sameAs" gives a student all of someone else's levels; any level written out in their own section
// is used instead of the shared one.
// Students can have different numbers of levels (at least the 5 from "everyone", and no more than 20).
// Keep the commas and quote marks, then save and refresh the page.
//
//   treble, bass    which notes: a range 'C4-G4', a list 'C4 E4 G4', or a mix 'C4-G4 C5'
//                   middle C is C4. Treble goes from C4 to C6, bass from C2 to C4.
//                   Use both treble and bass to get the grand staff.
//   moving          false = notes wait for an answer. (Students can switch this.)
//   speed           beats per minute, 40 to 160
//   fixed           true = students can't change the speed, or switch between moving and still
//   sharpsAndFlats  true = some notes get a sharp or flat
//   answer          'letters' or 'piano'
//   keys            which piano keys to show. Leave it out to get C3 to C5, plus any keys the
//                   level's notes need beyond that. 'C2-C6' shows the whole keyboard.
//   keyNames        true = letter names on the piano keys
//   nameOnPress     true = a piano key flashes its letter name when it's pressed
//   highlight       staff lines to show in a special colour: 'G4 F3'
//   noteBubble      true = the level opens with a character showing its notes and their letter
//                   names in a talking bubble, and "help!" brings the same bubble back
//   sayings         true = the sayings for the lines and spaces ("All Cows Eat Grass") are in the bubble,
//                   and "help!" hops through them like in free play
//   game            'notes' or 'intervals'
//   widest          the biggest interval to use: 5 = 2nds to 5ths. Leave it out to go up to 8ves
//   quality         true = intervals are major, minor or perfect, not just a number
//
// "theme" is the one a student starts with, until they pick another:
// 'puppy', 'turtle', 'space', 'forest', 'fish' or 'season' (the one that changes every month)
//
// Anything you leave out is: moving, speed 72, no sharps or flats, letters, notes.

window.Levels = (() => {
  const LEVELS = {
    everyone: {
      1: { treble: 'C4-G4', moving: false },
      2: { treble: 'C4-C5', speed: 60 },
      3: { treble: 'C4-A5', speed: 72 },
      4: { bass: 'E2-C4', speed: 72 },
      5: { treble: 'C4-A5', bass: 'E2-C4', speed: 84, sharpsAndFlats: true },
    },

    rabbit: {
      theme: 'puppy',
      1: { treble: 'C4-E4', moving: false, speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      2: { bass: 'A3-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      3: { treble: 'C4 G4', bass: 'F3 C4', highlight: 'G4 F3', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      4: { treble: 'C4-G4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      5: { bass: 'F3-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      6: { treble: 'C4-G4', bass: 'F3-C4', widest: 5, speed: 60, game: 'intervals', noteBubble: true },
      7: { treble: 'C4-G4', bass: 'F3-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      8: { treble: 'C4-F5', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      9: { bass: 'G2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      10: { treble: 'C4-F5', bass: 'G2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
    },

    fox: {
      theme: 'fish',
      1: { treble: 'C4 C5 C6', bass: 'C2 C3 C4', moving: false, speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      2: { treble: 'C4-G4', bass: 'F3-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      3: { treble: 'C4-F5', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      4: { bass: 'G2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      5: { treble: 'C4-F5', bass: 'G2-C4', widest: 8, speed: 60, game: 'intervals', noteBubble: true },
      6: { treble: 'C4-F5', bass: 'G2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      7: { treble: 'F5-C6', bass: 'C2-G2', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      8: { treble: 'C4-C6', bass: 'C2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      9: { treble: 'C4-C6', bass: 'C2-C4', speed: 160, fixed: true, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
    },

    zebra: {
      theme: 'forest',
      sameAs: 'rabbit',
    },

    axolotl: {
      theme: 'turtle',
      1: { treble: 'C4-G4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      2: { bass: 'F3-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      3: { treble: 'C4 C5 C6', bass: 'C2 C3 C4', moving: false, speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      4: { treble: 'C4-F5', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      5: { bass: 'G2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      6: { treble: 'C4-F5', bass: 'G2-C4', widest: 8, speed: 60, game: 'intervals', noteBubble: true },
      7: { treble: 'C4-F5', bass: 'G2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
      8: { treble: 'F5-C6', bass: 'C2-G2', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true },
      9: { treble: 'C4-C6', bass: 'C2-C4', speed: 60, answer: 'piano', nameOnPress: true, noteBubble: true, sayings: true },
    },
  };

  // ---- no need to change anything below here ----

  // 'C4' -> the game's count of white keys (middle C = 28)
  const LIMITS = { treble: [28, 42], bass: [14, 28], keys: [14, 42], highlight: [14, 42] };
  function step(name) {
    const m = /^([A-G])(\d)$/i.exec(name);
    return m ? 'CDEFGAB'.indexOf(m[1].toUpperCase()) + 7 * m[2] : NaN;
  }
  function steps(text, clef) {
    const [lowest, highest] = LIMITS[clef];
    const out = new Set();
    for (const part of String(text || '').replace(/\s*[-–]\s*/g, '-').split(/[\s,]+/).filter(Boolean)) {
      const [from, to = from] = part.split('-').map(step);
      if (!(from >= lowest && to <= highest && from <= to)) { console.warn(`levels.js: can't use "${part}" in ${clef}`); continue; }
      for (let n = from; n <= to; n++) out.add(n);
    }
    return [...out].sort((a, b) => a - b);
  }

  // a level as the game's own settings, or null if there's no such level
  function build(x) {
    if (!x) return null;
    const pick = { treble: steps(x.treble, 'treble'), bass: steps(x.bass, 'bass') };
    if (!pick.treble.length && !pick.bass.length) return null;
    // the keyboard is never smaller than C3 to C5, and always reaches every note in the level
    const keys = x.answer === 'piano' ? [...steps('C3-C5', 'keys'), ...steps(x.keys, 'keys'), ...pick.treble, ...pick.bass] : [];
    // and it never cuts a group of black keys in half, which would make a G look like an F
    let low = Math.min(...keys), high = Math.max(...keys);
    if (keys.length) {
      while (!'CF'.includes('CDEFGAB'[low % 7])) low--;
      while (!'CEFB'.includes('CDEFGAB'[high % 7])) high++;
    }
    return {
      pick,
      clef: !pick.bass.length ? 'treble' : !pick.treble.length ? 'bass' : 'grand',
      still: x.moving === false,
      bpm: Math.max(40, Math.min(160, Number(x.speed) || 72)),
      fixed: !!x.fixed,
      accidentals: !!x.sharpsAndFlats,
      mode: x.answer === 'piano' ? 'piano' : 'letters',
      labels: !!x.keyNames,
      keys: keys.length ? [low, high] : null,
      nameOnPress: !!x.nameOnPress,
      highlight: steps(x.highlight, 'highlight'),
      noteBubble: !!x.noteBubble,
      sayings: !!x.sayings,
      game: x.game === 'intervals' ? 'intervals' : 'notes',
      quality: !!x.quality,
      widest: Math.max(2, Math.min(8, Number(x.widest) || 8)),
    };
  }
  function get(player, n) {
    const own = (player && LEVELS[player.id]) || {}, shared = LEVELS[own.sameAs] || {};
    return build(own[n]) || build(shared[n]) || build(LEVELS.everyone[n]);
  }
  const THEMES = { puppy: 'puppy', turtle: 'hero', space: 'space', forest: 'forest', fish: 'sea', season: 'season' };   // the game's own names
  return {
    get,
    theme: player => THEMES[((player && LEVELS[player.id]) || {}).theme] || 'puppy',
    // the numbers of a student's levels: [1, 2, 3, …]
    list(player) {
      const numbers = [];
      while (get(player, numbers.length + 1)) numbers.push(numbers.length + 1);
      return numbers;
    },
  };
})();
