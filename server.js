// Duo Missions — tiny realtime server. Zero dependencies (Node 18+).
// Serves the PWA from /public and keeps each crew (a couple) in sync:
//   POST /api/crew   create a crew        -> { code }
//   POST /api/join   join with a code     -> { code } | { needSlot, players }
//   POST /api/op     change shared state  -> { state }
//   GET  /api/stream live updates (Server-Sent Events)
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

const PORT = Number(process.env.PORT) || 8787;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const PUBLIC = path.join(__dirname, 'public');
fs.mkdirSync(DATA_DIR, { recursive: true });

const SLOTS = ['p1', 'p2'];
const CATEGORIES = ['errands', 'fitness', 'driving', 'shopping', 'food', 'dates', 'gifts', 'home'];
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_RE = /^[A-Z0-9]{6}$/;

const crews = new Map(); // code -> { state, clients:Set<{res,slot}>, timer }

const rid = (n = 8) => crypto.randomBytes(n).toString('hex');
function newCode() {
  for (;;) {
    let s = '';
    for (const b of crypto.randomBytes(6)) s += CODE_ALPHABET[b % CODE_ALPHABET.length];
    if (!crews.has(s) && !fs.existsSync(file(s))) return s;
  }
}
const file = (code) => path.join(DATA_DIR, `${code}.json`);
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi ? v : null);

class HttpError extends Error {
  constructor(status, msg) { super(msg); this.status = status; }
}

function getCrew(code) {
  code = String(code || '').toUpperCase();
  if (!CODE_RE.test(code)) return null;
  if (crews.has(code)) return crews.get(code);
  if (!fs.existsSync(file(code))) return null;
  const c = { state: JSON.parse(fs.readFileSync(file(code), 'utf8')), clients: new Set(), timer: null };
  crews.set(code, c);
  return c;
}

function save(c) {
  clearTimeout(c.timer);
  c.timer = setTimeout(() => {
    const f = file(c.state.code);
    fs.writeFile(f + '.tmp', JSON.stringify(c.state), (err) => {
      if (err) return console.error('save failed', err);
      fs.rename(f + '.tmp', f, () => {});
    });
  }, 250);
}

function snapshot(c, slot) {
  const s = c.state;
  const online = { p1: false, p2: false };
  for (const cl of c.clients) online[cl.slot] = true;
  const players = {};
  for (const k of SLOTS) {
    const p = s.players[k];
    players[k] = { name: p.name, joined: p.joined, color: p.color || null, loc: p.loc, online: online[k] };
  }
  return { code: s.code, version: s.version, you: slot, players, missions: s.missions };
}

function sse(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function broadcast(c, event) {
  for (const cl of c.clients) sse(cl.res, 'state', { state: snapshot(c, cl.slot), event });
}

function sanitizeMission(m = {}, prev = {}) {
  const out = {
    title: clean(m.title ?? prev.title, 80),
    category: CATEGORIES.includes(m.category) ? m.category : prev.category || 'errands',
    hearts: Math.min(3, Math.max(1, Math.round(Number(m.hearts ?? prev.hearts) || 1))),
    note: clean(m.note ?? prev.note, 280),
    address: clean(m.address ?? prev.address, 140),
    lat: num(m.lat, -90, 90) ?? prev.lat,
    lng: num(m.lng, -180, 180) ?? prev.lng,
    // timed missions stay locked until this moment (null = unlocked)
    unlockAt: m.unlockAt === null ? null : Number(m.unlockAt) > 0 ? Math.round(Number(m.unlockAt)) : prev.unlockAt ?? null,
    personal: (m.personal ?? prev.personal) ? true : undefined,
  };
  if (!out.title) throw new HttpError(400, 'Give the mission a name');
  if (out.lat == null || out.lng == null) throw new HttpError(400, 'Drop a pin on the map first');
  return out;
}

function findMission(s, id) {
  const m = s.missions.find((x) => x.id === id);
  if (!m) throw new HttpError(404, 'That mission is gone');
  return m;
}

function applyOp(c, slot, op = {}) {
  const s = c.state;
  const P = s.players;
  const me = P[slot].name;
  let ev = null;
  let persist = true;

  switch (op.type) {
    case 'rename': {
      const t = op.slot;
      if (!SLOTS.includes(t)) throw new HttpError(400, 'Unknown player');
      const name = clean(op.name, 24);
      if (!name) throw new HttpError(400, 'Name can’t be empty');
      const old = P[t].name;
      if (old === name) return;
      P[t].name = name;
      ev = { type: 'rename', text: t === slot ? `${old} is now ${name}` : `${me} renamed ${old} to ${name}` };
      break;
    }
    case 'recolor': {
      if (!SLOTS.includes(op.slot) || !/^#[0-9a-f]{6}$/.test(op.color || '')) throw new HttpError(400, 'Unknown colour');
      P[op.slot].color = op.color;
      break;
    }
    case 'addMission': {
      if (s.missions.length >= 500) throw new HttpError(400, 'Mission log is full — delete a few');
      const m = { id: rid(6), ...sanitizeMission(op.mission), status: 'open', createdBy: slot, createdAt: Date.now() };
      s.missions.push(m);
      ev = { type: 'add', missionId: m.id, text: `${me} posted a mission: ${m.title}` };
      break;
    }
    case 'updateMission': {
      const m = findMission(s, op.id);
      Object.assign(m, sanitizeMission(op.mission, m), { editedAt: Date.now() });
      ev = { type: 'edit', missionId: m.id, text: `${me} updated: ${m.title}` };
      break;
    }
    case 'deleteMission': {
      const m = findMission(s, op.id);
      s.missions = s.missions.filter((x) => x !== m);
      ev = { type: 'delete', missionId: m.id, text: `${me} removed: ${m.title}` };
      break;
    }
    case 'completeMission': {
      const m = findMission(s, op.id);
      if (m.status === 'done') return;
      if (m.unlockAt && Date.now() < m.unlockAt) throw new HttpError(400, 'This mission is still locked');
      Object.assign(m, { status: 'done', doneBy: slot, doneAt: Date.now() });
      ev = { type: 'complete', missionId: m.id, title: m.title, hearts: m.hearts, text: `${me} completed: ${m.title}` };
      break;
    }
    case 'remind': {
      const m = findMission(s, op.id);
      if (m.createdBy !== slot || m.personal || m.status !== 'open') throw new HttpError(400, 'You can only remind about your own open missions');
      ev = { type: 'remind', missionId: m.id, title: m.title, text: `${me} is reminding you: ${m.title}` };
      break;
    }
    case 'reopenMission': {
      const m = findMission(s, op.id);
      Object.assign(m, { status: 'open', doneBy: null, doneAt: null });
      ev = { type: 'reopen', missionId: m.id, text: `${me} reopened: ${m.title}` };
      break;
    }
    case 'loc': {
      if (op.off) P[slot].loc = null;
      else {
        const lat = num(op.lat, -90, 90), lng = num(op.lng, -180, 180);
        if (lat == null || lng == null) throw new HttpError(400, 'Bad location');
        P[slot].loc = { lat, lng, acc: num(op.acc, 0, 1e5), t: Date.now() };
      }
      persist = false; // locations are live-only; saved with the next real change
      break;
    }
    default:
      throw new HttpError(400, 'Unknown action');
  }

  s.version++;
  if (ev?.missionId && s.missions.find((x) => x.id === ev.missionId)?.personal) ev = null; // personal missions stay quiet
  if (ev) Object.assign(ev, { id: rid(4), by: slot, at: Date.now() });
  if (persist) save(c);
  broadcast(c, ev);
}

function newPlayer(name) {
  return { name, joined: !!name, loc: null };
}

// ---------- HTTP ----------
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (d) => {
      body += d;
      if (body.length > 64 * 1024) reject(new HttpError(413, 'Too large'));
    });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); } catch { reject(new HttpError(400, 'Bad JSON')); }
    });
    req.on('error', reject);
  });
}

function json(res, status, data) {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(data));
}

function auth(body) {
  const c = getCrew(body.code);
  if (!c) throw new HttpError(404, 'Crew not found — check the code');
  const slot = c.state.devices[String(body.device || '')];
  if (!slot) throw new HttpError(403, 'This phone isn’t part of that crew');
  return { c, slot };
}

const api = {
  async 'POST /api/crew'(body) {
    const device = clean(body.device, 64);
    const name = clean(body.name, 24);
    if (!device) throw new HttpError(400, 'Missing device');
    if (!name) throw new HttpError(400, 'Tell us your name');
    const code = newCode();
    const state = {
      code, version: 1, createdAt: Date.now(),
      devices: { [device]: 'p1' },
      players: { p1: newPlayer(name), p2: newPlayer('') },
      missions: [],
    };
    const c = { state, clients: new Set(), timer: null };
    crews.set(code, c);
    save(c);
    return { code, slot: 'p1' };
  },

  async 'POST /api/join'(body) {
    const c = getCrew(body.code);
    if (!c) throw new HttpError(404, 'No crew with that code');
    const s = c.state;
    const device = clean(body.device, 64);
    if (!device) throw new HttpError(400, 'Missing device');
    const name = clean(body.name, 24);
    let slot = s.devices[device];
    if (!slot) {
      if (SLOTS.includes(body.slot)) slot = body.slot; // re-pairing a new phone as an existing player
      else if (!s.players.p2.joined) slot = 'p2';
      else return { needSlot: true, players: { p1: s.players.p1.name, p2: s.players.p2.name } };
      s.devices[device] = slot;
    }
    const p = s.players[slot];
    let ev = null;
    if (!p.joined) {
      p.joined = true;
      p.name = name || 'Player 2';
      ev = { type: 'join', text: `${p.name} joined the crew`, id: rid(4), by: slot, at: Date.now() };
    }
    s.version++;
    save(c);
    broadcast(c, ev);
    return { code: s.code, slot };
  },

  async 'POST /api/op'(body) {
    const { c, slot } = auth(body);
    applyOp(c, slot, body.op);
    return { state: snapshot(c, slot) };
  },
};

function stream(req, res, url) {
  res.writeHead(200, {
    'content-type': 'text/event-stream',
    'cache-control': 'no-store',
    connection: 'keep-alive',
    'x-accel-buffering': 'no',
  });
  res.write('retry: 2000\n\n');
  let c, slot;
  try {
    ({ c, slot } = auth({ code: url.searchParams.get('code'), device: url.searchParams.get('device') }));
  } catch (e) {
    sse(res, 'gone', { error: e.message });
    return res.end();
  }
  const client = { res, slot };
  const wasOnline = [...c.clients].some((x) => x.slot === slot);
  c.clients.add(client);
  if (wasOnline) sse(res, 'state', { state: snapshot(c, slot), event: null });
  else { c.state.version++; broadcast(c, null); } // presence changed — tell both
  const ping = setInterval(() => res.write(': ping\n\n'), 20000);
  req.on('close', () => {
    clearInterval(ping);
    c.clients.delete(client);
    if (![...c.clients].some((x) => x.slot === slot)) { c.state.version++; broadcast(c, null); }
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ico': 'image/x-icon',
};

function serveStatic(res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  let f = path.join(PUBLIC, path.normalize(rel));
  if (!f.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(PUBLIC, 'index.html');
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    if (req.method === 'GET' && url.pathname === '/api/stream') return stream(req, res, url);
    const handler = api[`${req.method} ${url.pathname}`];
    if (handler) return json(res, 200, await handler(await readJson(req)));
    if (url.pathname.startsWith('/api/')) throw new HttpError(404, 'Not found');
    if (req.method !== 'GET' && req.method !== 'HEAD') throw new HttpError(405, 'Method not allowed');
    serveStatic(res, url.pathname);
  } catch (e) {
    if (!(e instanceof HttpError)) console.error(e);
    json(res, e.status || 500, { error: e instanceof HttpError ? e.message : 'Server error' });
  }
}).listen(PORT, () => {
  console.log(`\n  DUO MISSIONS running\n  → http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces()))
    for (const a of list || []) if (a.family === 'IPv4' && !a.internal) console.log(`  → http://${a.address}:${PORT}  (same Wi-Fi)`);
  console.log('');
});
