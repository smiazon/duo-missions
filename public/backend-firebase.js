// Firebase Realtime Database backend — used when firebase-config.js provides a config
// (the GitHub Pages build). Same interface as the bundled Node server backend in app.js:
//   createCrew(name, device)            -> { code, slot }
//   joinCrew(code, name, device, slot)  -> { code, slot } | { needSlot, players }
//   op(code, device, op)                -> null (state arrives through connect)
//   connect(code, device, { onState, onGone, onConn }) -> { close(), alive() }
const cfg = window.DUO_FIREBASE;

if (cfg) {
  const V = '10.14.1';
  const [{ initializeApp }, fb] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-database.js`),
  ]);
  const { getDatabase, ref, get, set, update, remove, push, onValue, onChildAdded, query, limitToLast, onDisconnect, serverTimestamp } = fb;
  const db = getDatabase(initializeApp(cfg));

  const SLOTS = ['p1', 'p2'];
  const CATEGORIES = ['errands', 'fitness', 'driving', 'shopping', 'food', 'dates', 'gifts', 'home'];
  const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const err = (status, msg) => Object.assign(new Error(msg), { status });
  const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  const num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi ? v : null);
  const newCode = () => {
    const a = new Uint8Array(6);
    crypto.getRandomValues(a);
    return [...a].map((b) => ALPHA[b % ALPHA.length]).join('');
  };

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
      // personal ("just me") missions: hidden from the partner, no events, no hearts
      personal: (m.personal ?? prev.personal) ? true : null,
    };
    if (!out.title) throw err(400, 'Give the mission a name');
    if (out.lat == null || out.lng == null) throw err(400, 'Drop a pin on the map first');
    return out;
  }

  // the crew this phone is currently connected to
  let cur = null; // { code, slot, data }

  async function pushEvent(code, slot, ev) {
    await push(ref(db, `crews/${code}/events`), { ...ev, by: slot, at: serverTimestamp() });
    // wake the partner's phone if the app is closed there (see push-worker/)
    const P = window.DUO_PUSH;
    if (P?.url) fetch(`${P.url.replace(/\/$/, '')}/notify`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }), keepalive: true }).catch(() => {});
  }
  const COLOR_RE = /^#[0-9a-f]{6}$/;

  const backend = {
    async createCrew(name, device) {
      name = clean(name, 24);
      if (!name) throw err(400, 'Tell us your name');
      for (let i = 0; i < 6; i++) {
        const code = newCode();
        const r = ref(db, `crews/${code}`);
        if ((await get(ref(db, `crews/${code}/players`))).exists()) continue;
        await set(r, {
          createdAt: Date.now(),
          players: { p1: { name, joined: true }, p2: { name: '', joined: false } },
          devices: { [device]: 'p1' },
        });
        return { code, slot: 'p1' };
      }
      throw err(500, 'Couldn’t create a crew — try again');
    },

    async joinCrew(code, name, device, slot) {
      const [ps, ds] = await Promise.all([get(ref(db, `crews/${code}/players`)), get(ref(db, `crews/${code}/devices`))]);
      if (!ps.exists()) throw err(404, 'No crew with that code');
      const players = ps.val();
      const devices = ds.val() || {};
      let sl = devices[device];
      if (!sl) {
        if (SLOTS.includes(slot)) sl = slot;
        else if (!players.p2?.joined) sl = 'p2';
        else return { needSlot: true, players: { p1: players.p1.name, p2: players.p2.name } };
        await set(ref(db, `crews/${code}/devices/${device}`), sl);
      }
      if (!players[sl]?.joined) {
        const pname = clean(name, 24) || 'Player 2';
        await update(ref(db, `crews/${code}/players/${sl}`), { name: pname, joined: true });
        await pushEvent(code, sl, { type: 'join', text: `${pname} joined the crew` });
      }
      return { code, slot: sl };
    },

    async op(code, device, o = {}) {
      if (!cur || cur.code !== code || !cur.data.players) throw err(409, 'Still connecting — try again in a second');
      const { slot, data } = cur;
      const base = `crews/${code}`;
      const me = data.players[slot]?.name || 'Your partner';
      const missions = data.missions || {};
      const find = (id) => {
        if (!missions[id]) throw err(404, 'That mission is gone');
        return missions[id];
      };
      let ev = null;

      switch (o.type) {
        case 'rename': {
          if (!SLOTS.includes(o.slot)) throw err(400, 'Unknown player');
          const name = clean(o.name, 24);
          if (!name) throw err(400, 'Name can’t be empty');
          const p = data.players[o.slot] || { name: '', joined: false };
          if (p.name === name) return null;
          await update(ref(db, `${base}/players/${o.slot}`), { name, joined: !!p.joined });
          const old = p.name || (o.slot === 'p1' ? 'Player 1' : 'Player 2');
          ev = { type: 'rename', text: o.slot === slot ? `${old} is now ${name}` : `${me} renamed ${old} to ${name}` };
          break;
        }
        case 'recolor': {
          if (!SLOTS.includes(o.slot) || !COLOR_RE.test(o.color || '')) throw err(400, 'Unknown colour');
          await update(ref(db, `${base}/players/${o.slot}`), { color: o.color });
          return null;
        }
        case 'addMission': {
          if (Object.keys(missions).length >= 500) throw err(400, 'Mission log is full — delete a few');
          const r = push(ref(db, `${base}/missions`));
          const m = { ...sanitizeMission(o.mission), status: 'open', createdBy: slot, createdAt: Date.now() };
          await set(r, m);
          ev = { type: 'add', missionId: r.key, text: m.unlockAt ? `${me} set up a timed mission: ${m.title}` : `${me} posted a mission: ${m.title}` };
          break;
        }
        case 'updateMission': {
          const m = { ...sanitizeMission(o.mission, find(o.id)), editedAt: Date.now() };
          await update(ref(db, `${base}/missions/${o.id}`), m);
          ev = { type: 'edit', missionId: o.id, text: `${me} updated: ${m.title}` };
          break;
        }
        case 'deleteMission': {
          const m = find(o.id);
          await remove(ref(db, `${base}/missions/${o.id}`));
          ev = { type: 'delete', missionId: o.id, text: `${me} removed: ${m.title}` };
          break;
        }
        case 'completeMission': {
          const m = find(o.id);
          if (m.status === 'done') return null;
          if (m.unlockAt && Date.now() < m.unlockAt) throw err(400, 'This mission is still locked');
          await update(ref(db, `${base}/missions/${o.id}`), { status: 'done', doneBy: slot, doneAt: Date.now() });
          ev = { type: 'complete', missionId: o.id, title: m.title, hearts: m.hearts, text: `${me} completed: ${m.title}` };
          break;
        }
        case 'remind': {
          const m = find(o.id);
          if (m.createdBy !== slot || m.personal || m.status !== 'open') throw err(400, 'You can only remind about your own open missions');
          ev = { type: 'remind', missionId: o.id, title: m.title, text: `${me} is reminding you: ${m.title}`.slice(0, 200) };
          break;
        }
        case 'reopenMission': {
          const m = find(o.id);
          // reopenedAt: a mission reopened after a Daily Drop arrived can't be re-done to unlock it
          await update(ref(db, `${base}/missions/${o.id}`), { status: 'open', doneBy: null, doneAt: null, reopenedAt: Date.now() });
          ev = { type: 'reopen', missionId: o.id, text: `${me} reopened: ${m.title}` };
          break;
        }
        case 'loc': {
          const r = ref(db, `${base}/locs/${slot}`);
          if (o.off) await remove(r);
          else {
            const lat = num(o.lat, -90, 90), lng = num(o.lng, -180, 180);
            if (lat == null || lng == null) throw err(400, 'Bad location');
            await set(r, { lat, lng, acc: num(o.acc, 0, 1e5) ?? 0, t: Date.now() });
          }
          break;
        }
        default:
          throw err(400, 'Unknown action');
      }
      // personal missions never notify the partner
      const pm = ev?.missionId && (missions[ev.missionId] || (o.mission && o.mission.personal && { personal: true }));
      if (ev && !(pm && pm.personal) && !(o.type === 'updateMission' && o.mission?.personal)) await pushEvent(code, slot, ev);
      return null;
    },

    connect(code, device, h) {
      const KEYS = ['players', 'devices', 'missions', 'locs', 'online', 'drops'];
      const data = {};
      const loaded = new Set();
      const unsubs = [];
      let slot = null;
      let closed = false;
      let version = 0;
      let presenceRef = null;
      let offset = 0;
      const since = () => Date.now() + offset;
      let connectedAt = null;

      const snapshot = () => {
        const players = {};
        for (const k of SLOTS) {
          const p = data.players?.[k] || { name: '', joined: false };
          players[k] = {
            name: p.name, joined: !!p.joined, color: p.color || null,
            loc: data.locs?.[k] || null,
            online: !!(data.online?.[k] && Object.keys(data.online[k]).length),
          };
        }
        const missions = Object.entries(data.missions || {})
          .map(([id, m]) => ({ id, ...m }))
          .sort((a, b) => a.createdAt - b.createdAt);
        const drops = { p1: data.drops?.p1 || null, p2: data.drops?.p2 || null };
        return { code, version: ++version, you: slot, players, missions, drops };
      };
      const ready = () => loaded.size === KEYS.length && slot;
      const gone = (msg) => { if (!closed) { api.close(); h.onGone(msg); } };

      // "online" means the app is on screen, so notifications still reach a phone with the app in the background
      const goOnline = () => {
        if (!slot || closed || document.visibilityState !== 'visible') return;
        presenceRef = ref(db, `crews/${code}/online/${slot}/${device}`);
        onDisconnect(presenceRef).remove().then(() => set(presenceRef, true)).catch(() => {});
      };

      for (const k of KEYS) {
        unsubs.push(onValue(ref(db, `crews/${code}/${k}`), (s) => {
          if (closed) return;
          data[k] = s.val();
          loaded.add(k);
          if (k === 'players' && !s.exists()) return gone('That crew no longer exists.');
          if (k === 'devices') {
            const sl = data.devices?.[device];
            if (!sl) return gone('This phone isn’t part of that crew.');
            if (sl !== slot) { slot = sl; goOnline(); }
          }
          if (!ready()) return;
          cur = { code, slot, data };
          h.onState(snapshot(), null);
        }, () => gone('Couldn’t open that crew.')));
      }

      unsubs.push(onValue(ref(db, '.info/serverTimeOffset'), (s) => { offset = s.val() || 0; }));
      unsubs.push(onValue(ref(db, '.info/connected'), (s) => {
        const on = !!s.val();
        h.onConn(on);
        if (on) { if (connectedAt == null) connectedAt = since(); goOnline(); }
      }));
      // Only react to events that happen after this phone connected.
      unsubs.push(onChildAdded(query(ref(db, `crews/${code}/events`), limitToLast(10)), (s) => {
        const ev = { id: s.key, ...s.val() };
        if (closed || !ready() || connectedAt == null || ev.at < connectedAt - 3000) return;
        h.onState(snapshot(), ev);
      }));

      const onVis = () => {
        if (closed) return;
        if (document.visibilityState === 'visible') goOnline();
        else if (presenceRef) remove(presenceRef).catch(() => {});
      };
      document.addEventListener('visibilitychange', onVis);
      unsubs.push(() => document.removeEventListener('visibilitychange', onVis));

      const api = {
        close() {
          if (closed) return;
          closed = true;
          unsubs.forEach((u) => u());
          if (presenceRef) remove(presenceRef).catch(() => {});
          if (cur?.code === code) cur = null;
        },
        alive: () => !closed,
      };
      return api;
    },
  };

  backend.savePush = async (code, device, sub) => {
    const slot = cur?.code === code ? cur.slot : null;
    if (!slot) throw err(400, 'Not connected');
    const k = sub.keys || {};
    await set(ref(db, `crews/${code}/push/${slot}/${device}`), { endpoint: sub.endpoint, p256dh: k.p256dh, auth: k.auth, t: Date.now() });
  };
  backend.removePush = async (code, device) => {
    const slot = cur?.code === code ? cur.slot : null;
    if (slot) await remove(ref(db, `crews/${code}/push/${slot}/${device}`));
  };

  // ---------- chat (text, photos, GIFs, voice memos, short videos, pings) ----------
  // Media is stored as a data URL in its own branch so the message list stays small.
  const PREVIEW = { image: 'sent a photo', gif: 'sent a GIF', video: 'sent a video', audio: 'sent a voice memo' };
  const mediaCache = new Map();
  backend.chat = {
    listen(code, onMsg) {
      return onChildAdded(query(ref(db, `crews/${code}/chat`), limitToLast(200)), (s) => onMsg({ id: s.key, ...s.val() }));
    },
    async send(code, msg, data) {
      const slot = cur?.code === code ? cur.slot : null;
      if (!slot) throw err(400, 'Not connected');
      const out = { type: msg.type, by: slot, at: serverTimestamp() };
      if (msg.text) out.text = clean(msg.text, 1000);
      for (const k of ['w', 'h', 'dur']) if (Number.isFinite(msg[k])) out[k] = Math.round(msg[k] * 10) / 10;
      if (data) {
        const m = push(ref(db, `crews/${code}/media`));
        await set(m, { data, by: slot });
        mediaCache.set(m.key, data);
        out.mediaId = m.key;
      }
      await set(push(ref(db, `crews/${code}/chat`)), out);
      const name = cur.data.players?.[slot]?.name || 'Your partner';
      await pushEvent(code, slot, { type: 'chat', kind: msg.type, text: `${name}: ${PREVIEW[msg.type] || out.text || ''}`.slice(0, 200) });
    },
    async media(code, id) {
      if (mediaCache.has(id)) return mediaCache.get(id);
      const v = (await get(ref(db, `crews/${code}/media/${id}/data`))).val();
      if (v) mediaCache.set(id, v);
      return v;
    },
  };

  // Daily Drop: one photo a day each, unlocked by completing the other person's missions.
  // The full photo lives in media/ and is only downloaded once it's unlocked; before that the
  // app only has three tiny previews (t0..t2), so there is nothing sharp to peek at.
  const other = (s) => (s === 'p1' ? 'p2' : 'p1');
  backend.drop = {
    async send(code, d) {
      const slot = cur?.code === code ? cur.slot : null;
      if (!slot) throw err(400, 'Not connected');
      const name = cur.data.players?.[slot]?.name || 'Your partner';
      const m = push(ref(db, `crews/${code}/media`));
      await set(m, { data: d.data, by: slot });
      mediaCache.set(m.key, d.data);
      const goal = Math.min(3, Math.max(1, Math.round(d.goal) || 1));
      await set(ref(db, `crews/${code}/drops/${slot}`), {
        at: serverTimestamp(), day: String(d.day).slice(0, 12), goal, fallbackAt: Math.round(d.fallbackAt),
        mediaId: m.key, w: Math.round(d.w), h: Math.round(d.h), t0: d.t0, t1: d.t1, t2: d.t2,
      });
      await pushEvent(code, slot, { type: 'drop', text: `${name} sent you a Daily Drop — finish ${goal} of ${name}’s missions to see it`.slice(0, 200) });
    },
    // called by the receiver once they've earned it (or the evening time has passed)
    async unlock(code, how) {
      const slot = cur?.code === code ? cur.slot : null;
      if (!slot) throw err(400, 'Not connected');
      const from = other(slot), d = cur.data.drops?.[from];
      if (!d || d.unlockedAt) return;
      await update(ref(db, `crews/${code}/drops/${from}`), { unlockedAt: Date.now(), how: how === 'time' ? 'time' : 'missions' });
      await set(push(ref(db, `crews/${code}/chat`)), { type: 'image', by: from, at: serverTimestamp(), mediaId: d.mediaId, w: d.w, h: d.h, drop: true });
      const name = cur.data.players?.[slot]?.name || 'Your partner';
      await pushEvent(code, slot, { type: 'dropOpen', text: how === 'time' ? `Your Daily Drop opened for ${name}` : `${name} unlocked your Daily Drop ♥` });
    },
    // the sender lets it go early
    async gift(code) {
      const slot = cur?.code === code ? cur.slot : null;
      if (!slot) throw err(400, 'Not connected');
      const d = cur.data.drops?.[slot];
      if (!d || d.unlockedAt) return;
      await update(ref(db, `crews/${code}/drops/${slot}`), { unlockedAt: Date.now(), how: 'gift' });
      await set(push(ref(db, `crews/${code}/chat`)), { type: 'image', by: slot, at: serverTimestamp(), mediaId: d.mediaId, w: d.w, h: d.h, drop: true });
      const name = cur.data.players?.[slot]?.name || 'Your partner';
      await pushEvent(code, slot, { type: 'dropGift', text: `${name} unlocked today’s Daily Drop for you` });
    },
  };

  window.DuoBackend = backend;
  window.dispatchEvent(new Event('duo-backend-ready'));
}
