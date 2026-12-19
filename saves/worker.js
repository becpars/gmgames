// Keeps each student's unlocked levels, outfit and animal, so they're the same on any device.
// It runs on Cloudflare (see wrangler.jsonc) and the pages talk to it from players.js.
//
//   GET   /saves          everyone's saves
//   PATCH /saves/rabbit   change one student's: any of { levels: [1, 2], outfit: ["crown"], animal: "cat" }
//
// Students go by the animal they started with; no names are kept here. Each request has to carry a key
// made from the sign-in password, and only a fingerprint of that key is stored (the ACCESS_HASH secret).

const STUDENTS = ['rabbit', 'fox', 'zebra', 'axolotl'];
const MAX_LEVEL = 20;   // plenty of room for more levels later
const MAX_BODY = 2048;
const isWord = w => typeof w === 'string' && /^[a-z]{1,20}$/.test(w);

// levels are kept as one number, a bit for each, so that adding one can never lose another
const toBits = levels => levels.reduce((bits, n) => bits | 1 << (n - 1), 0);
const toLevels = bits => Array.from({ length: MAX_LEVEL }, (_, i) => i + 1).filter(n => bits & 1 << (n - 1));
const toSave = row => ({ levels: toLevels(row.levels), outfit: row.outfit === null ? null : JSON.parse(row.outfit), animal: row.animal });

async function allowed(request, env) {
  const key = (request.headers.get('Authorization') || '').replace(/^Bearer /, '');
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key)));
  const expected = Uint8Array.from((env.ACCESS_HASH || '').match(/../g) || [], h => parseInt(h, 16));
  return hash.length === expected.length && crypto.subtle.timingSafeEqual(hash, expected);
}

// the change being asked for, or null if it isn't a sensible one
function checked(change) {
  if (!change || typeof change !== 'object') return null;
  const { levels = [], outfit = null, animal = null } = change;
  if (!Array.isArray(levels) || !levels.every(n => Number.isInteger(n) && n >= 1 && n <= MAX_LEVEL)) return null;
  if (outfit !== null && !(Array.isArray(outfit) && outfit.length <= 12 && outfit.every(isWord))) return null;
  if (animal !== null && !isWord(animal)) return null;
  return { levels, outfit, animal };
}

async function answer(request, env) {
  if (!await allowed(request, env)) return [401, { error: 'wrong key' }];
  const [, folder, student, extra] = new URL(request.url).pathname.split('/');
  if (folder !== 'saves' || extra !== undefined) return [404, { error: 'not found' }];

  if (request.method === 'GET' && !student) {
    const { results } = await env.DB.prepare('SELECT student, levels, outfit, animal FROM saves').all();
    return [200, Object.fromEntries(results.map(row => [row.student, toSave(row)]))];
  }

  if (request.method === 'PATCH' && STUDENTS.includes(student)) {
    const size = Number(request.headers.get('Content-Length'));
    if (!size || size > MAX_BODY) return [413, { error: 'too big' }];
    let change = null;
    try { change = checked(await request.json()); } catch { /* not JSON: refused below */ }
    if (!change) return [400, { error: 'not a save' }];
    // one step, so two devices saving at once can't undo each other: levels only ever get added
    const row = await env.DB.prepare(`
      INSERT INTO saves (student, levels, outfit, animal) VALUES (?1, ?2, ?3, ?4)
      ON CONFLICT (student) DO UPDATE SET
        levels = levels | excluded.levels,
        outfit = COALESCE(excluded.outfit, outfit),
        animal = COALESCE(excluded.animal, animal)
      RETURNING levels, outfit, animal`)
      .bind(student, toBits(change.levels), change.outfit && JSON.stringify(change.outfit), change.animal).first();
    return [200, toSave(row)];
  }
  return [404, { error: 'not found' }];
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' };
    if (env.ALLOWED_ORIGINS.split(' ').includes(origin)) {
      Object.assign(headers, {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, PATCH',
        'Access-Control-Allow-Headers': 'Authorization, Content-Type',
        'Access-Control-Max-Age': '86400',
      });
    }
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    try {
      const [status, body] = await answer(request, env);
      return Response.json(body, { status, headers });
    } catch (e) {
      console.error(JSON.stringify({ message: 'save failed', error: String(e) }));
      return Response.json({ error: 'something went wrong' }, { status: 500, headers });
    }
  },
};
