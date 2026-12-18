// The pixel avatars and the things they can wear.
// Everything is drawn on a 24 x 24 grid, one letter per pixel ('.' is empty); "colors" says what each
// letter means. Where there's a "half", only the left side is written out and the right is its mirror image.
// The animals all share one head and body position, so every accessory fits every animal.
window.Avatars = (() => {
  const SIZE = 24, ROOM = 4;   // room on each side of an animal, for wings; so its picture is 32 x 24
  const blank = n => Array(n).fill('............');

  const ANIMALS = {
    rabbit: {
      colors: { o: '#a08a98', a: '#ffffff', p: '#ffc2cc', e: '#4a3f4d', m: '#e58fa0' },
      half: [
        '.....ooo....',
        '....oapao...',
        '....oapao...',
        '....oapao...',
        '....oapao...',
        '....oapao...',
        '....oapao...',
        '....oaaaoooo',
        '....ooaaaaaa',
        '...oaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oappaaaaam',
        '..oaaaaaaaaa',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
      tail: { x: 17, y: 19, rows: ['.oo.', 'oaao', 'oaao', '.oo.'] },
    },
    fox: {
      colors: { o: '#a8552a', a: '#ff9c57', b: '#fff6ea', p: '#ffb59a', e: '#4a3030', m: '#4a3030' },
      half: [
        ...blank(3),
        '...oo.......',
        '...oao......',
        '...oaao.....',
        '...oaaao....',
        '...oaaaaoooo',
        '...oaaaaaaaa',
        '...oaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oppbbbaabm',
        '..obbbbbbbbb',
        '...obbbbbbbb',
        '....oobbbbbb',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
      tail: { x: 17, y: 16, rows: ['..ooo.', '.obbbo', '.oabbo', 'oaaaao', 'oaaao.', '.ooo..'] },
    },
    zebra: {
      colors: { o: '#77708a', a: '#ffffff', s: '#77708a', g: '#d9d4e2', p: '#ffc9d0', e: '#3d3848', m: '#77708a' },
      half: [
        ...blank(3),
        '...........s',
        '...oo.....ss',
        '...oao....ss',
        '...oaao...ss',
        '....oaaoooss',
        '....oaaaaass',
        '...oaaaaaaas',
        '..oaaaaaaaaa',
        '..ossaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oapaaaaaaa',
        '..oaaagggggg',
        '...oaagggmgg',
        '....oogggggg',
        '.....oaaaaaa',
        '.....ossaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
      tail: { x: 17, y: 18, rows: ['oo..', '.so.', '..so', '..ss'] },
    },
    axolotl: {
      colors: { o: '#cf6f92', a: '#ffcfdf', f: '#ff86ab', p: '#ff9fb8', e: '#54384a', m: '#cf6f92' },
      half: [
        ...blank(6),
        '.ff.........',
        '.fff..oooooo',
        '..ffooaaaaaa',
        '...oaaaaaaaa',
        'fffoaaaaaaaa',
        'ffoaaaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        'ffoappaaamaa',
        'ffoaaaaaaamm',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
      tail: { x: 17, y: 18, rows: ['...oo', '..oaf', 'ooaao', 'aaao.', 'ooo..'] },
    },
    cat: {
      colors: { o: '#7d84a0', a: '#c9cfe2', s: '#9aa2c0', p: '#ffbcc8', e: '#3f4258', m: '#e58fa0' },
      half: [
        ...blank(3),
        '...oo.......',
        '...oao......',
        '...oaao.....',
        '...oaaao....',
        '...oaaaaoooo',
        '...oaaaaaaas',
        '...oaaaaasas',
        '..oaaaaaasaa',
        '..oaaaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oappaaaaam',
        '..oaaaaaaaaa',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
      tail: { x: 17, y: 15, rows: ['..oo.', '.oaao', '.oaao', '..oao', '.oao.', 'oaao.', 'aao..'] },
    },
    frog: {
      colors: { o: '#5f9a4a', a: '#a6e07c', p: '#ffb3a6', e: '#33482c', m: '#5f9a4a' },
      half: [
        ...blank(5),
        '....oooo....',
        '...oaaaao...',
        '...oaaaaoooo',
        '...oaaaaaaaa',
        '...oaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oappamaaaa',
        '..oaaaaammmm',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
    },
    panda: {
      colors: { o: '#6d6878', a: '#ffffff', t: '#6d6878', p: '#ffc2cc', e: '#26232e', m: '#6d6878' },
      half: [
        ...blank(4),
        '...ttt......',
        '..ttttt.....',
        '..ttttt.....',
        '..ttttoooooo',
        '...ttoaaaaaa',
        '...oaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaatttaaaa',
        '..oatteeaaaa',
        '..oatteeaaaa',
        '..oappaaaaam',
        '..oaaaaaaaaa',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '.....ttttttt',
        '.....ttaaaaa',
        '.....ttaaaaa',
        '.....ttttooo',
        '......ttt...',
        '............',
      ],
    },
    penguin: {
      colors: { o: '#4d628f', a: '#7d97cf', b: '#ffffff', y: '#ffb74d', p: '#ffc2cc', e: '#33405e' },
      half: [
        ...blank(7),
        '......oooooo',
        '....ooaaaaaa',
        '...oaaaaaaaa',
        '..oaabbbbaaa',
        '..oabbbbbbaa',
        '..oabbeebbbb',
        '..oabbeebbbb',
        '..oabppbbbyy',
        '..oaabbbbbby',
        '...oaabbbbbb',
        '....ooabbbbb',
        '....oaabbbbb',
        '...oaaabbbbb',
        '...ooaabbbbb',
        '.....ooooooo',
        '......yyy...',
        '............',
      ],
    },
    dragon: {
      colors: { o: '#4a9a8e', a: '#8fe0d0', b: '#fff3c4', y: '#ffd070', f: '#ffad80', p: '#ffb3a6', e: '#2f4a4a', m: '#4a9a8e' },
      half: [
        ...blank(3),
        '....yy......',
        '....yy......',
        '.....yy....f',
        '.....yy...ff',
        '.....oooooff',
        '....ooaaaaaa',
        '...oaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oappaaamaa',
        '..oaaaaaaamm',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '..fffoaaabbb',
        '.ffffoaabbbb',
        '.f.ffoaabbbb',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
    },
    unicorn: {
      colors: { o: '#a597bd', a: '#ffffff', y: '#ffd25e', q: '#ffb3d6', v: '#c9b5fb', p: '#ffc2d4', e: '#4a4060', m: '#e58fb0' },
      half: [
        ...blank(1),
        '...........y',
        '...........y',
        '..........yy',
        '...oo.....yy',
        '...oao....yy',
        '...oaao..yyy',
        '....oaoqqqqq',
        '....oqqqqqqq',
        '...oqqqqqqaa',
        '..oqqqqaaaaa',
        '..oqqaaaaaaa',
        '..oaaaeeaaaa',
        '..oaaaeeaaaa',
        '..oappaaaaam',
        '..oaaaaaaaaa',
        '...oaaaaaaaa',
        '....ooaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaaaa',
        '.....oaaaooo',
        '......ooo...',
        '............',
      ],
      tail: { x: 17, y: 17, rows: ['.vv..', 'vvvv.', '.qqqq', '.qqqq', '..qq.'] },
      mane: { x: 12, y: 7, rows: ['vvvvv...', 'vvvvvvv.', 'aavvvvvv', 'aaaaavvv'] },   // the other side is lilac
    },
  };

  // Things to wear. "spot" is where it goes: putting on a new one swaps out whatever was in that spot.
  // "month" means it can only be chosen in that month (12 = December); anyone already wearing it keeps it on.
  const ITEMS = {
    hat: {
      name: 'wizard hat', spot: 'head', x: 6, y: 0,
      colors: { a: '#8f78e0', y: '#ffd25e' },
      rows: [
        '.....aa.....',
        '.....aaa....',
        '....aaaa....',
        '....aayaa...',
        '...aaaaaa...',
        '...aaaaaa...',
        '..yyyyyyyy..',
        'aaaaaaaaaaaa',
      ],
    },
    cowboy: {
      name: 'cowboy hat', spot: 'head', x: 4, y: 2,
      colors: { a: '#b97a4b', d: '#7d4c2e', y: '#ffd25e' },
      rows: [
        '.....aa..aa.....',
        '....aaaaaaaa....',
        '....aaaaaaaa....',
        'aa..dddyyddd..aa',
        'aaaaaaaaaaaaaaaa',
        '..aaaaaaaaaaaa..',
      ],
    },
    santa: {
      name: 'santa hat', spot: 'head', x: 5, y: 0, month: 12,
      colors: { r: '#e5484d', d: '#bf3038', w: '#ffffff', g: '#d5dcea' },
      rows: [
        '.....rrrr.....',
        '...rrrrrrrr...',
        '..rrrrrrrrdr..',
        '..rrrrrrrddww.',
        '.rrrrrrrrddwg.',
        'wwwwwwwwwwwwww',
        'gggggggggggggg',
      ],
    },
    crown: {
      name: 'crown', spot: 'head', x: 7, y: 3,
      colors: { y: '#ffcf4a', r: '#f47a94' },
      rows: [
        'y...yy...y',
        'yy.yyyy.yy',
        'yyyyyyyyyy',
        'yyryyyyryy',
        'yyyyyyyyyy',
      ],
    },
    propeller: {
      name: 'propeller cap', spot: 'head', x: 0, y: 0,
      colors: { k: '#77708a', r: '#f5837d', y: '#ffd25e', b: '#7fb4f0', g: '#7ccb85' },
      half: [
        ...blank(2),
        '...........k',
        '...........k',
        '........rryb',
        '.......rryyb',
        '......rrryyb',
        '.....bbbbbbb',
      ],
      spin: [   // the propeller, seen from the side and then end-on
        ['............', '......gggggg'],
        ['............', '..........gg'],
      ],
    },
    coat: {
      name: 'fur coat', spot: 'body', x: 0, y: 0,
      colors: { k: '#b5835a', d: '#8f6240', l: '#f3dfc2' },
      half: [
        ...blank(17),
        '.....lllllll',
        '....dkkkkkkl',
        '...dkkkkkkkl',
        '...dkkkkkkkl',
        '...lllllllll',
      ],
    },
    wings: {   // wider than the animal, so the rows are longer and start 4 pixels to its left
      name: 'angel wings', spot: 'back', x: -4, y: 7,
      colors: { o: '#9db4d8', w: '#ffffff', g: '#dbe6f7' },
      half: [
        'oo..............',
        'owoo............',
        'owwwoo..........',
        'owwwwwoo........',
        '.owwwwwwo.......',
        '.owwgwwwwo......',
        'oowwwwwwwwo.....',
        'owwwwgwwwwo.....',
        '.oowwwwwwwwo....',
        '..owwwgwwwwo....',
        '...oowwwwwwo....',
        '.....owwwwwo....',
        '......oowwwo....',
        '........ooo.....',
      ],
    },
    shoes: {
      name: 'funny shoes', spot: 'feet', x: 0, y: 0,
      colors: { r: '#f26d6d', y: '#ffd25e', d: '#a8434f' },
      half: [
        ...blank(21),
        '.....rrrr...',
        '..yyrrrrr...',
        '..ddddddd...',
      ],
    },
    earmuffs: {
      name: 'earmuffs', spot: 'ears', x: 0, y: 0,
      colors: { b: '#6fb6dc', c: '#a9dcf5' },
      half: [
        ...blank(6),
        '......bbbbbb',
        '....bb......',
        '...b........',
        '..b.........',
        '.ccc........',
        'cccc........',
        'cccc........',
        'cccc........',
        '.ccc........',
      ],
    },
    headphones: {
      name: 'headphones', spot: 'ears', x: 0, y: 0,
      colors: { k: '#716d8a', t: '#2fbfae', w: '#a8f0e6' },
      half: [
        ...blank(6),
        '.....kkkkkkk',
        '....kkkkkkkk',
        '...kk.......',
        '..kk........',
        '.tk.........',
        'wtk.........',
        'ttk.........',
        'ttk.........',
        '.tk.........',
      ],
    },
    sunglasses: {
      name: 'sunglasses', spot: 'eyes', x: 0, y: 0,
      colors: { k: '#45425a', l: '#a9b4e8' },
      half: [
        ...blank(11),
        '...kkkkkkkkk',
        '....klkkkk..',
        '....kkkkkk..',
        '.....kkkk...',
      ],
    },
    hearts: {
      name: 'heart-shaped glasses', spot: 'eyes', x: 0, y: 0,
      colors: { r: '#f5376f', d: '#b01c4b', w: '#ffc2d4' },
      half: [
        ...blank(10),
        '....rr..rr..',
        '....rwrrrr..',
        '..ddrrrrrrdd',
        '.....rrrr...',
        '......rr....',
      ],
    },
    glasses: {
      name: 'reading glasses', spot: 'eyes', x: 0, y: 0,
      colors: { f: '#34406e', w: '#ffffff' },
      half: [
        ...blank(10),
        '.....ffff...',
        '....fw...f..',
        '..fff....fff',
        '....f....f..',
        '....f....f..',
        '.....ffff...',
      ],
    },
    scarf: {
      name: 'scarf', spot: 'neck', x: 5, y: 17,
      colors: { r: '#f26d6d', d: '#c94c57', y: '#ffd25e' },
      rows: [
        'rrrrrrrrrrrrrr',
        'rrrrrrrrrdddrr',
        '.........rrr..',
        '.........rrr..',
        '.........yyy..',
      ],
    },
    bowtie: {
      name: 'bow tie', spot: 'neck', x: 8, y: 17,
      colors: { g: '#5cbf95', d: '#3f9a75' },
      rows: [
        'gg....gg',
        'gggddggg',
        'gg....gg',
      ],
    },
    sword: {
      name: 'sword', spot: 'right hand', x: 19, y: 9,
      colors: { s: '#7f8bab', w: '#e4eaf6', y: '#ffcf4a', k: '#a87a55' },
      rows: [
        '..s..',
        '.sws.',
        '.sws.',
        '.sws.',
        '.sws.',
        '.sws.',
        '.sws.',
        '.sws.',
        '.sws.',
        'yyyyy',
        '..k..',
        '..k..',
      ],
    },
    flower: {
      name: 'flower', spot: 'left hand', x: 0, y: 10,
      colors: { p: '#a070ee', y: '#ffd25e', g: '#3f9a4f' },
      rows: [
        '.p.p.',
        'ppppp',
        '.pyp.',
        'ppppp',
        '.p.p.',
        '..g..',
        '..g..',
        'g.g.g',
        '.ggg.',
        '..g..',
        '..g..',
      ],
    },
    balloon: {
      name: 'balloon', spot: 'left hand', x: 0, y: 1,
      colors: { r: '#ff8096', w: '#ffd0d8', t: '#a08a98' },
      rows: [
        '.rrr.',
        'rwrrr',
        'rrrrr',
        'rrrrr',
        '.rrr.',
        '..r..',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '.t...',
        '..t..',
        '...t.',
        '....t',
      ],
    },
  };
  const ORDER = ['feet', 'body', 'ears', 'eyes', 'neck', 'head', 'right hand', 'left hand'];   // drawn back to front, in front of the animal ('back' goes behind it)

  const mirror = rows => rows.map(r => r && r + [...r].reverse().join(''));

  // pixels as SVG shapes, one path per colour
  function paint(rows, colors, x0 = 0, y0 = 0) {
    const d = {};
    rows.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch !== '.') d[ch] = (d[ch] || '') + `M${x0 + x} ${y0 + y}h1v1h-1z`;
    }));
    return Object.entries(d).map(([ch, path]) => `<path fill="${colors[ch] || '#f0f'}" d="${path}"/>`).join('');
  }
  function paintItem(it) {
    let out = paint(it.half ? mirror(it.half) : it.rows, it.colors, it.x, it.y);
    if (it.spin) out += it.spin.map((rows, i) => `<g class="spin${i}">${paint(mirror(rows), it.colors, it.x, it.y)}</g>`).join('');
    return out;
  }
  // an image address; "box" is the part of the grid to show
  const SPIN = `<style>.spin1{visibility:hidden}@media(prefers-reduced-motion:no-preference){.spin0{animation:a .3s steps(1) infinite}.spin1{animation:b .3s steps(1) infinite}}
    @keyframes a{0%{visibility:visible}50%{visibility:hidden}}@keyframes b{0%{visibility:hidden}50%{visibility:visible}}</style>`;
  const image = (inside, box) => 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${box[2]}" height="${box[3]}" viewBox="${box.join(' ')}" shape-rendering="crispEdges">${inside.includes('class="spin') ? SPIN : ''}${inside}</svg>`);

  // twinkling stars around an avatar: each is a small cross that flares into a bigger one and goes out,
  // one after another. Without animations (a setting on some devices) they're simply there.
  const STARS = [[2, 3, 0], [21, 8, 0.8], [2, 18, 1.5], [19, 2, 2.1], [21, 17, 2.8]];   // x, y, when it starts
  const TWINKLE = `<style>@media(prefers-reduced-motion:no-preference){.core{animation:c 3.4s steps(1) infinite both}.flare{animation:f 3.4s steps(1) infinite both}}
    @keyframes c{0%{opacity:1}42%{opacity:0}100%{opacity:0}}@keyframes f{0%{opacity:0}10%{opacity:1}32%{opacity:0}100%{opacity:0}}</style>`;
  const sparkles = () => TWINKLE + STARS.map(([x, y, wait]) => {
    const delay = `style="animation-delay:${wait - 3.4}s"`;
    return `<path class="flare" ${delay} fill="#ffc226" d="M${x} ${y - 2}h1v5h-1zM${x - 2} ${y}h5v1h-5z"/>`
      + `<path class="core" ${delay} fill="#ffc226" d="M${x} ${y - 1}h1v3h-1zM${x - 1} ${y}h3v1h-3z"/>`
      + `<path class="core" ${delay} fill="#ffe88f" d="M${x} ${y}h1v1h-1z"/>`;
  }).join('');

  // little music notes floating up from the headphones, one side and then the other, a pixel at a time.
  // Like the stars, they just stay put without animations.
  const NOTE = ['.nn', '.n.', 'nn.', 'nn.'];
  const NOTES = [[-3, 4, '#f272b6', 0], [24, 3, '#a070ee', 0.9], [-4, 0, '#ffb52e', 1.8], [25, 7, '#2fbfae', 2.7]];   // x, y, colour, when it starts
  const FLOAT = `<style>@media(prefers-reduced-motion:no-preference){.note{animation:n 3.6s steps(1) infinite both}}
    @keyframes n{0%{opacity:1;transform:translateY(3px)}12%{opacity:1;transform:translateY(2px)}24%{opacity:1;transform:translateY(1px)}36%{opacity:1;transform:none}52%{opacity:0}100%{opacity:0}}</style>`;
  const musicNotes = () => FLOAT + NOTES.map(([x, y, color, wait]) =>
    `<g class="note" style="animation-delay:${(wait - 3.6).toFixed(1)}s">${paint(NOTE, { n: color }, x, y)}</g>`).join('');

  // an animal in its outfit, and sparkling if it's earned that
  function picture(animal, wearing = [], sparkling = false) {
    const a = ANIMALS[animal], on = wearing.filter(i => ITEMS[i]);
    const at = p => p ? paint(p.rows, a.colors, p.x, p.y) : '';
    on.sort((p, q) => ORDER.indexOf(ITEMS[p].spot) - ORDER.indexOf(ITEMS[q].spot));
    const behind = on.filter(i => ITEMS[i].spot === 'back'), front = on.filter(i => ITEMS[i].spot !== 'back');
    return image([
      ...behind.map(i => paintItem(ITEMS[i])),
      at(a.tail), paint(mirror(a.half), a.colors), at(a.mane),
      ...front.map(i => paintItem(ITEMS[i])),
      on.includes('headphones') ? musicNotes() : '',
      sparkling ? sparkles() : '',
    ].join(''), [-ROOM, 0, SIZE + 2 * ROOM, SIZE]);
  }

  // one accessory on its own, centred in a square (24 x 24, or 36 x 36 if it's wide)
  function item(i) {
    const it = ITEMS[i];
    const layers = it.half ? [it.half, ...(it.spin || [])].map(mirror) : [it.rows];
    let x1 = 99, x2 = -99, y1 = 99, y2 = 0;
    for (const rows of layers) rows.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '.') return;
      x1 = Math.min(x1, x); x2 = Math.max(x2, x + 1); y1 = Math.min(y1, y); y2 = Math.max(y2, y + 1);
    }));
    const n = x2 - x1 > SIZE ? 36 : SIZE;
    return image(paintItem(it), [it.x + Math.round((x1 + x2 - n) / 2), it.y + Math.round((y1 + y2 - n) / 2), n, n]);
  }

  return { ANIMALS, ITEMS, picture, item };
})();
