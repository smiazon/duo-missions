/* Duo Missions — client. Vanilla JS, no build step. */
(() => {
  'use strict';

  // ---------- icons (Lucide-style paths, MIT) ----------
  const P = {
    errands: '<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
    fitness: '<path d="M6.5 6.5 17.5 17.5"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
    driving: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    shopping: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    dates: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    gifts: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    locate: '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    edit: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    note: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    musicOff: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="m2 2 20 20"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    heartFill: '<path fill="currentColor" stroke="none" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
  const hearts = (n) => icon('heartFill').repeat(n);
  // sounds + haptics (audio.js); no-ops if it failed to load
  const AU = window.DuoAudio || { fx() {}, sfx() {}, haptic() {}, music: { play() {}, stop() {}, duck() {}, setOn() {}, on: false } };
  const fx = (sound, hap) => AU.fx(sound, hap);

  const CATS = [
    ['errands', 'Errands'], ['fitness', 'Fitness'], ['driving', 'Driving'], ['shopping', 'Shopping'],
    ['food', 'Food'], ['dates', 'Dates'], ['gifts', 'Gifts'], ['home', 'Home'],
  ];
  const CAT_NAME = Object.fromEntries(CATS);
  const COLOR = { p1: '#ff6fae', p2: '#5fd4f4' };
  const PALETTE = ['#ff6fae', '#ff8a65', '#ffc857', '#6fe0a0', '#5fd4f4', '#7c9cff', '#b49bff'];
  const DEFAULT_VIEW = { c: [-73.5545, 45.5075], z: 14 };

  // ---------- local state ----------
  const LS = 'duo.missions.v1';
  const store = (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } })();
  const persist = () => localStorage.setItem(LS, JSON.stringify(store));
  if (!store.device) {
    const a = new Uint8Array(16);
    crypto.getRandomValues(a);
    store.device = [...a].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  if (store.shareLoc === undefined) store.shareLoc = true;
  // every crew this phone belongs to: [{ code, label }]; store.code is the one on screen
  if (!Array.isArray(store.crews)) store.crews = store.code ? [{ code: store.code, label: '' }] : [];
  persist();
  const rememberCrew = (code, label) => {
    const c = store.crews.find((x) => x.code === code);
    if (c) { if (label) c.label = label; } else store.crews.push({ code, label: label || '' });
    persist();
  };

  let S = null;          // shared crew state from the server
  let me = null;         // 'p1' | 'p2'
  let map = null;
  let es = null;
  let myPos = null;
  let geoWatch = null;
  let geoError = '';
  let filter = 'open';
  let sheetKind = null;  // 'form' | 'card' | 'list' | 'crew'
  let openId = null;
  let draft = null;
  let draftMarker = null;
  let centeredOnMe = false;
  const seenEvents = new Set();
  const missionMarkers = new Map();
  const playerMarkers = {};

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const partner = () => (me === 'p1' ? 'p2' : 'p1');
  const nameOf = (slot) => S?.players?.[slot]?.name || (slot === 'p1' ? 'Player 1' : 'Player 2');
  const initial = (slot) => (nameOf(slot).trim()[0] || '?').toUpperCase();
  const colorOf = (slot) => S?.players?.[slot]?.color || COLOR[slot];
  const avatar = (slot, cls = '', dot = false) =>
    `<span class="av ${cls}" style="--c:${colorOf(slot)}">${esc(initial(slot))}${dot ? `<i class="dot ${S?.players[slot]?.online ? 'on' : ''}"></i>` : ''}</span>`;

  function ago(t) {
    if (!t) return '';
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 45) return 'just now';
    if (s < 3600) return `${Math.round(s / 60)} min ago`;
    if (s < 86400) return `${Math.round(s / 3600)} h ago`;
    return `${Math.round(s / 86400)} d ago`;
  }
  function distM(a, b) {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`);
  const distTo = (m) => (myPos ? fmtDist(distM(myPos, m)) : '');
  // timed missions
  const isLocked = (m) => !!m.unlockAt && m.status !== 'done' && Date.now() < m.unlockAt;
  const fmtWhen = (t) => new Date(t).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  function countdown(t) {
    const m = Math.max(1, Math.ceil((t - Date.now()) / 60000));
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ${m % 60}m`;
    return `${Math.floor(h / 24)}d ${h % 24}h`;
  }

  // ---------- network ----------
  // Two interchangeable backends with the same shape:
  //  - Firebase (backend-firebase.js) when firebase-config.js has a config — the GitHub Pages build
  //  - the bundled Node server (server.js) otherwise — local dev / self-hosting
  const serverBackend = {
    async api(path, body) {
      const r = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { const e = new Error(j.error || 'Something went wrong'); e.status = r.status; throw e; }
      return j;
    },
    createCrew(name, device) { return this.api('api/crew', { name, device }); },
    joinCrew(code, name, device, slot) { return this.api('api/join', { code, name, device, slot }); },
    async op(code, device, o) { return (await this.api('api/op', { code, device, op: o })).state; },
    connect(code, device, h) {
      const src = new EventSource(`api/stream?code=${encodeURIComponent(code)}&device=${encodeURIComponent(device)}`);
      src.addEventListener('state', (e) => { const d = JSON.parse(e.data); h.onConn(true); h.onState(d.state, d.event); });
      src.addEventListener('gone', (e) => { src.close(); h.onGone(JSON.parse(e.data).error || 'Crew not found.'); });
      src.onerror = () => h.onConn(false);
      return { close: () => src.close(), alive: () => src.readyState !== 2 };
    },
  };
  let backend = serverBackend;

  async function op(o, { quiet = false } = {}) {
    try {
      const st = await backend.op(store.code, store.device, o);
      if (st) applyState(st, null);
      return true;
    } catch (e) {
      if (!quiet) { toast(esc(e.message), 'err'); fx('error', 'error'); }
      if (e.status === 403 || (e.status === 404 && /Crew/.test(e.message))) leave('This phone was disconnected from the crew.');
      return false;
    }
  }

  function connect() {
    es?.close();
    es = backend.connect(store.code, store.device, {
      onState: (st, ev) => { setConn(true); applyState(st, ev); },
      onGone: (msg) => { es = null; leave(msg); },
      onConn: setConn,
    });
  }
  let connTimer;
  function setConn(ok) {
    clearTimeout(connTimer);
    if (ok) $('#conn').classList.add('hidden');
    else connTimer = setTimeout(() => $('#conn').classList.remove('hidden'), 1500);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && store.code && (!es || !es.alive())) connect();
    if (document.visibilityState === 'visible') sendLoc(true);
  });

  function applyState(state, event) {
    if (!state || (S && state.version < S.version)) return;
    // personal ("just me") missions only show on their owner's phone
    state.missions = (state.missions || []).filter((m) => !m.personal || m.createdBy === state.you);
    S = state;
    me = state.you;
    const label = `${nameOf(me)} & ${S.players[partner()].joined ? nameOf(partner()) : '…'}`;
    if (store.crews.find((x) => x.code === store.code)?.label !== label) rememberCrew(store.code, label);
    render();
    if (!applyState.pushed && S?.you) { applyState.pushed = true; setTimeout(refreshPush, 1500); }
    if (event && !seenEvents.has(event.id)) {
      seenEvents.add(event.id);
      if (event.by !== me) onPartnerEvent(event);
    }
  }

  function onPartnerEvent(ev) {
    if (ev.type === 'chat') {
      if (sheetKind === 'chat' && document.visibilityState === 'visible') { fx('tap', ev.kind === 'ping' ? 'notify' : null); return; }
      fx('notify', 'notify');
      const el = toast(`${avatar(ev.by)}<span>${ev.kind === 'ping' ? icon('heartFill') : ''}${esc(ev.text)}</span>`, ev.kind === 'ping' ? 'ping' : '');
      el?.addEventListener('click', openChat);
      return;
    }
    if (ev.type === 'drop' || ev.type === 'dropOpen' || ev.type === 'dropGift') {
      fx('notify', 'notify');
      const el = toast(`${avatar(ev.by)}<span>${icon(ev.type === 'drop' ? 'lock' : 'image')}${esc(ev.text)}</span>`, 'remind');
      el?.addEventListener('click', () => openDrop(ev.type === 'dropGift'));
      if (ev.type === 'dropGift') setTimeout(() => { fx('reveal', 'success'); openDrop(true); }, 600);
      return;
    }
    if (ev.type === 'remind') {
      fx('remind', 'remind');
      toast(`${avatar(ev.by)}<span>${icon('bell')}${esc(ev.text)}</span>`, 'remind', ev.missionId);
      return;
    }
    if (ev.type === 'complete') celebrate(ev.title, ev.by, ev.hearts);
    else fx('notify', 'notify');
    if (ev.type === 'complete') return;
    toast(`${avatar(ev.by)}<span>${esc(ev.text)}</span>`, '', ev.missionId);
  }

  // ---------- map ----------
  async function initMap() {
    let style;
    try { style = await window.buildGameStyle(); } catch { style = window.DUO_MAP_STYLE_URL; }
    const v = store.view || DEFAULT_VIEW;
    map = new maplibregl.Map({
      container: 'map', style, center: v.c, zoom: v.z, maxPitch: 60,
      attributionControl: false, dragRotate: true,
    });
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');
    map.once('load', () => document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'));
    map.on('click', onMapClick);
    initHoldToDrop();
    map.on('moveend', () => { store.view = { c: map.getCenter().toArray(), z: map.getZoom() }; persist(); });
    render();
  }

  // Touch: a tap only closes things (so panning never drops pins by accident); hold ~half a second to drop.
  // Mouse: a click drops, like before.
  let lastTouch = 0;
  function closeOverlays() {
    if (focusId) { closeQuest(); fx('close', null); return true; }
    if (sideOpen && window.innerWidth < 900) { setSide(false); return true; }
    if (sheetKind && sheetKind !== 'form') { closeSheet(); return true; }
    return false;
  }
  function dropAt(lngLat, haptic = 'medium') {
    if (!S) return;
    if (focusId) closeQuest();
    if (sideOpen && window.innerWidth < 900) setSide(false);
    if (sheetKind && sheetKind !== 'form') closeSheet();
    fx('drop', haptic);
    startDraft({ lat: lngLat.lat, lng: lngLat.lng });
  }
  function onMapClick(e) {
    if (!S) return;
    if (e.originalEvent?.target?.closest?.('.mk')) return;
    if (Date.now() - lastTouch < 900) {
      if (!closeOverlays() && !sheetKind && !store.holdHint) { store.holdHint = 1; persist(); toast('Hold the map to drop a pin'); }
      return;
    }
    if (closeOverlays()) return;
    dropAt(e.lngLat);
  }
  function initHoldToDrop() {
    const el = map.getCanvasContainer();
    let timer = null, start = null, ring = null;
    const cancel = () => { clearTimeout(timer); timer = null; ring?.remove(); ring = null; };
    el.addEventListener('touchstart', (e) => {
      lastTouch = Date.now();
      cancel();
      if (e.touches.length !== 1 || !S) return;
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY };
      ring = document.createElement('div');
      ring.className = 'hold-ring';
      ring.style.left = `${start.x}px`; ring.style.top = `${start.y}px`;
      document.body.appendChild(ring);
      timer = setTimeout(() => {
        cancel();
        const r = map.getCanvas().getBoundingClientRect();
        dropAt(map.unproject([start.x - r.left, start.y - r.top]), 'heavy');
      }, 480);
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      lastTouch = Date.now();
      const t = e.touches[0];
      if (timer && (e.touches.length > 1 || Math.hypot(t.clientX - start.x, t.clientY - start.y) > 10)) cancel();
    }, { passive: true });
    ['touchend', 'touchcancel'].forEach((ev) => el.addEventListener(ev, () => { lastTouch = Date.now(); cancel(); }, { passive: true }));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function missionEl(m, extra = '') {
    const el = document.createElement('div');
    el.className = 'mk';
    el.innerHTML = pinHtml(m, extra);
    return el;
  }
  const pinHtml = (m, extra = '') => {
    const lk = m.id && isLocked(m);
    return `<div class="mission-pin ${extra} ${lk ? 'locked' : ''}"><div class="drop"></div><div class="glyph">${icon(lk ? 'lock' : m.category)}</div><div class="badge">${icon(lk ? 'clock' : 'heartFill')}</div></div>`;
  };

  // ---------- quest popup (tap a pin) ----------
  // The pin gets two curved brackets, your distance underneath, and a see-through window beside it.
  let focusId = null;
  const arc = (a1, a2, r = 40, c = 48) => {
    const pt = (a) => [c + r * Math.cos((a * Math.PI) / 180), c + r * Math.sin((a * Math.PI) / 180)].map((v) => v.toFixed(2)).join(' ');
    return `M ${pt(a1)} A ${r} ${r} 0 0 1 ${pt(a2)}`;
  };
  const ARCS = `<svg class="q-arcs" viewBox="0 0 96 96"><g fill="none" stroke-linecap="round">
      <path d="${arc(118, 242)}" stroke="rgba(10,11,26,.55)" stroke-width="8"/><path d="${arc(-62, 62)}" stroke="rgba(10,11,26,.55)" stroke-width="8"/>
      <path d="${arc(118, 242)}" stroke="#fff" stroke-width="4.5"/><path d="${arc(-62, 62)}" stroke="#fff" stroke-width="4.5"/></g></svg>`;

  function questTag(m) {
    if (m.status === 'done') return ['COMPLETE', 'done'];
    return Date.now() - m.createdAt < 48 * 3600 * 1000 ? ['NEW QUEST', ''] : ['QUEST', ''];
  }

  function questEl(m) {
    const el = document.createElement('div');
    el.className = 'mk quest';
    const showDist = store.shareLoc && myPos;
    const lk = isLocked(m);
    const [tag, tagCls] = lk ? [`LOCKED · ${countdown(m.unlockAt)}`, 'locked'] : questTag(m);
    el.innerHTML = `
      <div class="q-pin">${ARCS}${pinHtml(m, m.status === 'done' ? 'done' : '')}
        ${showDist ? `<div class="q-dist">${fmtDist(distM(myPos, m))}</div>` : ''}
      </div>
      <div class="q-side">
        <div class="q-win">
          <span class="q-tag ${tagCls}">${tag}</span>
          <div class="q-head"><span class="q-av" style="--c:${colorOf(m.createdBy)}">${esc(initial(m.createdBy))}</span><h3>${esc(m.title)}</h3></div>
          ${m.personal ? `<div class="q-love q-self">${icon('user')}Personal mission · only you see this</div>`
            : `<div class="q-love"><span class="q-plus">+${hearts(m.hearts)}</span>${esc(nameOf(m.createdBy))} will appreciate this</div>`}
          ${lk ? `<div class="q-note q-lock">${icon('lock')}<span>Unlocks ${esc(fmtWhen(m.unlockAt))}</span></div>`
            : m.note ? `<div class="q-note">${esc(m.note)}</div>` : ''}
          <div class="q-addr">${icon('pin')}<span>${esc(m.address || 'Dropped pin')}</span></div>
        </div>
        <div class="q-acts">
          ${lk ? '' : `<button data-q="go">${icon('nav')} Go</button>`}
          ${m.status === 'done' ? `<button data-q="reopen">${icon('undo')} Reopen</button>` : lk ? '' : `<button data-q="done">${icon('check')} Done</button>`}
          <button data-q="more" aria-label="More">•••</button>
        </div>
        ${canRemind(m) ? `<button class="q-remind" data-q="remind">${icon('bell')}<span>Remind ${esc(nameOf(partner()))}</span></button>` : ''}
      </div>`;
    el.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', async (ev) => {
      ev.stopPropagation();
      const a = b.dataset.q;
      if (a === 'go') { closeQuest(); startRoute(m); }
      else if (a === 'more') { fx('open', 'light'); openCardSheet(m.id); }
      else if (a === 'reopen') { fx('tap', 'light'); op({ type: 'reopenMission', id: m.id }); }
      else if (a === 'remind') remind(m, b);
      else if (a === 'done' && await op({ type: 'completeMission', id: m.id })) { closeQuest(); celebrate(m.title, me, m.personal ? 0 : m.hearts); }
    }));
    el.addEventListener('click', (ev) => ev.stopPropagation());
    return el;
  }

  // Nudge the partner about a mission you made for them (once a minute per mission).
  const reminded = {};
  function canRemind(m) {
    return m.createdBy === me && !m.personal && m.status === 'open' && !isLocked(m) && S?.players[partner()]?.joined;
  }
  async function remind(m, btn) {
    const left = 60 - Math.floor((Date.now() - (reminded[m.id] || 0)) / 1000);
    if (left > 0) { toast(`<span>You just reminded ${esc(nameOf(partner()))} — try again in ${left}s</span>`); return; }
    btn.disabled = true;
    if (await op({ type: 'remind', id: m.id })) {
      reminded[m.id] = Date.now();
      fx('remind', 'light');
      btn.innerHTML = `${icon('check')}<span>Reminder sent</span>`;
      btn.classList.add('sent');
      setTimeout(() => { if (btn.isConnected) { btn.innerHTML = `${icon('bell')}<span>Remind ${esc(nameOf(partner()))}</span>`; btn.classList.remove('sent'); btn.disabled = false; } }, 2500);
    } else btn.disabled = false;
  }

  function openQuest(id) {
    const m = S?.missions.find((x) => x.id === id);
    if (!m || !map) return;
    if (sheetKind) closeSheet();
    if (m.status === 'done' && filter !== 'done') filter = 'done';
    focusId = id;
    renderTop();
    renderMissionMarkers();
    // park the pin on the left so the window has room on the right
    const w = map.getContainer().clientWidth, h = map.getContainer().clientHeight;
    const px = w >= 900 ? w * 0.36 : 104;
    map.setPadding({ left: 0, right: 0, top: 0, bottom: 0 });
    map.easeTo({ center: [m.lng, m.lat], offset: [px - w / 2, h * 0.36 - h / 2], zoom: Math.max(map.getZoom(), 15.5), duration: 650 });
  }
  function closeQuest() {
    if (!focusId) return;
    focusId = null;
    renderMissionMarkers();
    if (S) renderTop();
  }

  function renderMissionMarkers() {
    if (!map || !S) return;
    const want = new Map();
    for (const m of S.missions) if (m.status === 'open' || filter === 'done' || m.id === focusId) want.set(m.id, m);
    if (focusId && !want.has(focusId)) focusId = null;
    for (const [id, mk] of missionMarkers) if (!want.has(id)) { mk.remove(); missionMarkers.delete(id); }
    for (const m of want.values()) {
      const focused = focusId === m.id;
      const sig = `${m.category}|${m.hearts}|${m.status}|${m.lat}|${m.lng}|${openId === m.id}|${isLocked(m)}|${focused && isLocked(m) ? countdown(m.unlockAt) : ''}|${focused ? [m.title, m.note, m.address, nameOf(m.createdBy), colorOf(m.createdBy), store.shareLoc && myPos ? fmtDist(distM(myPos, m)) : ''].join('|') : ''}`;
      const cur = missionMarkers.get(m.id);
      if (cur && cur._sig === sig) continue;
      cur?.remove();
      let mk;
      if (focused) {
        mk = new maplibregl.Marker({ element: questEl(m), anchor: 'top-left', offset: [-48, -72] }).setLngLat([m.lng, m.lat]).addTo(map);
        mk.getElement().style.zIndex = 5;
      } else {
        const el = missionEl(m, `${m.status === 'done' ? 'done' : ''} ${openId === m.id ? 'sel' : ''}`);
        el.addEventListener('click', (ev) => { ev.stopPropagation(); fx('open', 'light'); openQuest(m.id); });
        mk = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, 6] }).setLngLat([m.lng, m.lat]).addTo(map);
      }
      mk._sig = sig;
      missionMarkers.set(m.id, mk);
    }
  }

  function renderPlayers() {
    if (!map || !S) return;
    for (const slot of ['p1', 'p2']) {
      const isMe = slot === me;
      const srv = S.players[slot].loc;
      const pos = isMe ? myPos || (store.shareLoc ? srv : null) : srv;
      if (!pos || !S.players[slot].joined) { playerMarkers[slot]?.remove(); delete playerMarkers[slot]; continue; }
      const stale = !isMe && (!S.players[slot].online || Date.now() - (srv?.t || 0) > 5 * 60 * 1000);
      const label = isMe ? 'YOU' : nameOf(slot).toUpperCase();
      let mk = playerMarkers[slot];
      if (!mk) {
        const el = document.createElement('div');
        el.className = 'mk player-mk';
        el.addEventListener('click', (ev) => { ev.stopPropagation(); openCrew(); });
        mk = playerMarkers[slot] = new maplibregl.Marker({ element: el, anchor: 'top', offset: [0, -19] });
        mk.setLngLat([pos.lng, pos.lat]).addTo(map);
      }
      const el = mk.getElement();
      el.style.setProperty('--c', colorOf(slot));
      el.classList.toggle('stale', stale);
      el.innerHTML = `<div class="ring"><div class="face">${esc(initial(slot))}</div></div><div class="tagname">${esc(label)}</div>`;
      mk.setLngLat([pos.lng, pos.lat]);
    }
  }

  // ---------- Bond: the crew's shared level ----------
  // Every completed mission adds its hearts. Taking turns (finishing right after your partner did) adds +1.
  const BOND = [
    [0, 'First Date'], [5, 'Partners in Crime'], [12, 'Ride or Die'], [22, 'Getaway Duo'], [35, 'Power Couple'],
    [52, 'City Sweethearts'], [74, 'Bonnie & Clyde Energy'], [100, 'Legends of the Strip'], [135, 'Till the Wheels Fall Off'],
  ];
  function bond(missions = S?.missions || []) {
    let xp = 0, prev = null, combos = 0;
    for (const m of missions.filter((x) => x.status === 'done' && x.doneAt && !x.personal).sort((a, b) => a.doneAt - b.doneAt)) {
      xp += m.hearts;
      if (prev && prev !== m.doneBy) { xp += 1; combos++; }
      prev = m.doneBy;
    }
    let lv = 0;
    while (lv + 1 < BOND.length && xp >= BOND[lv + 1][0]) lv++;
    // past the last title, keep levelling every 40 hearts
    const extra = lv === BOND.length - 1 ? Math.floor((xp - BOND[lv][0]) / 40) : 0;
    const base = BOND[lv][0] + extra * 40;
    const next = lv + 1 < BOND.length ? BOND[lv + 1][0] : base + 40;
    return { xp, level: lv + 1 + extra, title: BOND[lv][1], into: xp - base, span: next - base, nextTitle: BOND[lv + 1]?.[1] || BOND[lv][1], combos, turnBonusNext: prev && prev === me };
  }
  let lastBondLevel = null;
  function checkBond() {
    const b = bond();
    if (lastBondLevel != null && b.level > lastBondLevel) {
      const line = `<div class="lvl-up">${icon('heartFill')} BOND LEVEL ${b.level} · ${esc(b.title.toUpperCase())}</div>`;
      const cel = $('#celebrate .cel');
      if (cel && !$('#celebrate').classList.contains('hidden')) cel.insertAdjacentHTML('beforeend', line);
      else toast(`${icon('heartFill')}<span>Bond level ${b.level} · <b>${esc(b.title)}</b></span>`);
    }
    lastBondLevel = b.level;
  }

  // ---------- top bar & floating controls ----------
  let sideOpen = window.innerWidth >= 900;
  const TITLES = { open: 'MISSIONS', done: 'COMPLETED' };
  function renderTop() {
    if (!S) return;
    const open = S.missions.filter((m) => m.status === 'open').length;
    document.querySelectorAll('.rail button').forEach((b) => {
      const t = b.dataset.tab;
      b.classList.toggle('on', t === 'crew' || t === 'chat' ? sheetKind === t : t === filter && sideOpen && !['crew', 'chat'].includes(sheetKind));
      b.classList.toggle('hidden', t === 'chat' && !hasChat());
      const n = t === 'open' ? open : t === 'chat' ? unread() : 0;
      b.innerHTML = icon({ open: 'book', done: 'trophy', crew: 'users', chat: 'msg' }[t]) + (n ? `<span class="badge-n">${n > 9 ? '9+' : n}</span>` : '');
    });
    $('#side').classList.toggle('open', sideOpen);
    document.body.classList.toggle('side-open', sideOpen);
    $('#sideTitle').textContent = TITLES[filter];
    $('#findPartner span').textContent = S.players[partner()].joined ? `Find ${nameOf(partner())}` : 'Find partner';
    renderSideList();
    const p = partner();
    const b = bond();
    const C = 2 * Math.PI * 10, frac = b.into / b.span;
    const stat = (n, slot) => `<span class="st"><span class="sh">${icon('heartFill')}</span>${n}<span class="dotc" style="--c:${colorOf(slot)}">${esc(initial(slot))}</span></span>`;
    $('#stats').innerHTML = `
      ${stat(score(me), me)}
      ${S.players[p].joined ? stat(score(p), p) : ''}
      <span class="st" title="${esc(b.title)}"><small>LV</small>${b.level}<svg class="ring" viewBox="0 0 26 26"><circle cx="13" cy="13" r="10" fill="rgba(14,16,36,.55)" stroke="rgba(255,255,255,.25)" stroke-width="3"/><circle cx="13" cy="13" r="10" fill="none" stroke="#ff6fae" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(C * frac).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 13 13)"/><path d="M13 16.6s-3.6-2.2-3.6-4.6a2 2 0 0 1 3.6-1.2 2 2 0 0 1 3.6 1.2c0 2.4-3.6 4.6-3.6 4.6z" fill="#fff"/></svg></span>`;
  }
  function renderSideList() {
    const done = filter === 'done';
    let items = S.missions.filter((m) => (done ? m.status === 'done' : m.status === 'open'));
    if (done) items.sort((a, b) => b.doneAt - a.doneAt);
    else if (myPos) items.sort((a, b) => distM(myPos, a) - distM(myPos, b));
    else items.sort((a, b) => b.createdAt - a.createdAt);
    const el = $('#sideList');
    el.innerHTML = items.map((m) => `
      <button class="s-item ${done ? 'done' : ''} ${focusId === m.id ? 'on' : ''}" data-id="${m.id}">
        <span class="s-ic ${isLocked(m) ? 'lk' : ''}">${icon(done ? 'check' : isLocked(m) ? 'lock' : m.category)}</span>
        <span class="s-t">${esc(m.title)}</span>
        ${isLocked(m) ? `<span class="s-d">${countdown(m.unlockAt)}</span>` : !done && myPos && store.shareLoc ? `<span class="s-d">${distTo(m)}</span>` : ''}
      </button>`).join('') || `<p class="s-empty">${done ? 'Finished missions land here.' : 'Nothing open. Tap the map to drop a pin.'}</p>`;
    el.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => {
      fx('tap', 'select');
      if (window.innerWidth < 900) setSide(false);
      openQuest(b.dataset.id);
    }));
  }
  function setSide(open, tab) {
    if (tab) filter = tab;
    sideOpen = open;
    if (open && sheetKind && window.innerWidth < 900) closeSheet();
    renderTop();
    renderMissionMarkers();
  }

  function render() {
    if (route) { const rm = routeMission(); if (!rm || rm.status === 'done') endRoute(); }
    renderTop();
    checkBond();
    renderDropBtn();
    checkDrops();
    if (sheetKind === 'drop' && !dropRevealing) renderDrop();
    renderMissionMarkers();
    renderPlayers();
    if (sheetKind === 'card') {
      if (S.missions.some((m) => m.id === openId)) renderCard();
      else closeSheet();
    } else if (sheetKind === 'crew' && !$('#sheetBody').contains(document.activeElement)) renderCrew();
  }

  // ---------- sheet ----------
  const sheet = $('#sheet');
  function showSheet(kind) {
    sheetKind = kind;
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    document.body.classList.toggle('drafting', kind === 'form');
    AU.music.duck(true);
    if (S) renderTop();
  }
  function closeSheet() {
    if (sheetKind === 'form') clearDraft();
    const was = openId;
    sheetKind = null;
    openId = null;
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-open', 'drafting', 'chatting');
    if (rec) recCancel();
    voiceAudio?.pause();
    AU.music.duck(false);
    if (S) renderTop();
    if (was) renderMissionMarkers();
    const pd = map?.getPadding();
    if (pd && (pd.left || pd.bottom || pd.top || pd.right)) map.easeTo({ padding: { left: 0, bottom: 0, top: 0, right: 0 }, duration: 300 });
    document.activeElement?.blur?.();
  }
  // swipe the grab handle down to close
  (() => {
    let y0 = null;
    const g = $('#grab');
    g.addEventListener('pointerdown', (e) => { y0 = e.clientY; g.setPointerCapture(e.pointerId); });
    g.addEventListener('pointermove', (e) => { if (y0 != null) sheet.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
    g.addEventListener('pointerup', (e) => {
      const dy = e.clientY - y0; y0 = null; sheet.style.transform = '';
      if (dy > 80 || Math.abs(dy) < 5) { fx('close', 'light'); closeSheet(); }
    });
  })();

  const head = (title, sub) =>
    `<div class="sheet-head"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-close aria-label="Close">${icon('x')}</button></div>`;
  $('#sheetBody').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) { fx('close', 'light'); closeSheet(); } });

  // ---------- new / edit mission ----------
  function startDraft(at, existing) {
    closeQuest();
    if (!draft) {
      draft = existing
        ? { id: existing.id, title: existing.title, category: existing.category, hearts: existing.hearts, note: existing.note, address: existing.address, lat: existing.lat, lng: existing.lng, unlockAt: existing.unlockAt || null, personal: !!existing.personal }
        : { title: '', category: 'errands', hearts: 1, note: '', address: '', lat: null, lng: null, unlockAt: null };
      openId = null;
      renderForm();
      showSheet('form');
    }
    if (at) setDraftLocation(at.lat, at.lng, at.address);
  }

  function setDraftLocation(lat, lng, address) {
    draft.lat = lat; draft.lng = lng;
    draft.address = address || 'Dropped pin';
    if (!draftMarker) {
      const el = missionEl({ category: draft.category }, 'draft');
      draftMarker = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, 6], draggable: true }).setLngLat([lng, lat]).addTo(map);
      draftMarker.on('dragend', () => { fx('drop', 'light'); const p = draftMarker.getLngLat(); setDraftLocation(p.lat, p.lng); });
    } else draftMarker.setLngLat([lng, lat]);
    updateWhere();
    if (!address) reverseGeocode(lat, lng);
    if (map) {
      const pad = window.innerWidth >= 900 ? { left: 420 } : { bottom: Math.min(sheet.offsetHeight, window.innerHeight * 0.55) };
      map.easeTo({ center: [lng, lat], padding: pad, duration: 500 });
    }
  }

  const toLocalInput = (t) => { const d = new Date(t); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
  function clearDraft() {
    draft = null;
    draftMarker?.remove();
    draftMarker = null;
  }

  function renderForm() {
    const d = draft;
    $('#sheetBody').innerHTML = `
      ${head(d.id ? 'EDIT MISSION' : 'NEW MISSION', 'Drop a pin and name a quest')}
      <div class="form-body">
        <label class="lbl">Where</label>
        <div class="field" id="where">
          <span id="whereIc">${icon('search')}</span>
          <input id="whereIn" autocomplete="off" placeholder="Search a place, address, or tap the map" />
          <button class="clr hidden" id="whereClr" aria-label="Clear">${icon('x')}</button>
        </div>
        <div class="results" id="results"></div>
        <label class="lbl">Quest</label>
        <div class="field"><input id="questIn" maxlength="80" placeholder="e.g. Buy flowers, Grab cafecito" value="${esc(d.title)}" /></div>
        <label class="lbl">Category</label>
        <div class="cats">${CATS.map(([k, n]) => `<button class="cat ${d.category === k ? 'on' : ''}" data-cat="${k}">${icon(k)}${n}</button>`).join('')}</div>
        <label class="lbl">For</label>
        <div class="seg who-for"><button data-for="us" class="${d.personal ? '' : 'on'}">${icon('heartFill')} Us</button><button data-for="me" class="${d.personal ? 'on' : ''}">${icon('user')} Just me</button></div>
        <p class="hint-sm ${d.personal ? '' : 'hidden'}" id="forHint">Only on your map. No notification, no hearts.</p>
        <div id="heartsWrap" class="${d.personal ? 'hidden' : ''}">
        <label class="lbl">How much ${esc(nameOf(me))} will appreciate it</label>
        <div class="hearts-row">
          ${[[1, 'Nice'], [2, 'Sweet'], [3, 'Legendary']].map(([n, w]) => `<button class="heart ${d.hearts === n ? 'on' : ''}" data-h="${n}" aria-label="${n} hearts, ${w}"><span class="hs">${hearts(n)}</span><small>${w}</small></button>`).join('')}
        </div>
        </div>
        <label class="lbl">Starts</label>
        <div class="seg when"><button data-when="now" class="${d.unlockAt ? '' : 'on'}">Now</button><button data-when="later" class="${d.unlockAt ? 'on' : ''}">${icon('lock')} At a set time</button></div>
        <div class="field dt ${d.unlockAt ? '' : 'hidden'}" id="whenWrap">${icon('clock')}<input type="datetime-local" id="whenIn" value="${d.unlockAt ? toLocalInput(d.unlockAt) : ''}" /></div>
        <p class="hint-sm ${d.unlockAt ? '' : 'hidden'}" id="whenHint">Locked until then — you’ll both see a countdown.</p>
        <button class="note-btn ${d.note ? 'hidden' : ''}" id="noteBtn">${icon('plus')} Add a note</button>
        <textarea id="noteIn" class="${d.note ? '' : 'hidden'}" maxlength="280" placeholder="Details, brand, size, the exact flowers…">${esc(d.note)}</textarea>
      </div>
      <div class="form-foot"><button class="cta" id="postBtn">${icon('share')} ${d.id ? 'SAVE MISSION' : 'SHARE MISSION'}</button></div>`;
    updateWhere();
    const body = $('#sheetBody');
    $('#questIn').addEventListener('input', (e) => { draft.title = e.target.value; updatePost(); });
    $('#noteIn').addEventListener('input', (e) => { draft.note = e.target.value; });
    $('#noteBtn').addEventListener('click', (e) => { fx('tap', 'light'); e.currentTarget.classList.add('hidden'); $('#noteIn').classList.remove('hidden'); $('#noteIn').focus(); });
    body.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      if (draft.category !== b.dataset.cat) fx('select', 'select');
      draft.category = b.dataset.cat;
      body.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('on', x === b));
      if (draftMarker) $('.glyph', draftMarker.getElement()).innerHTML = icon(draft.category);
    }));
    body.querySelectorAll('[data-h]').forEach((b) => b.addEventListener('click', () => {
      if (draft.hearts !== Number(b.dataset.h)) fx('select', 'select');
      draft.hearts = Number(b.dataset.h);
      body.querySelectorAll('[data-h]').forEach((x) => x.classList.toggle('on', x === b));
    }));
    body.querySelectorAll('[data-for]').forEach((b) => b.addEventListener('click', () => {
      const p = b.dataset.for === 'me';
      if (p !== !!draft.personal) fx('select', 'select');
      draft.personal = p;
      body.querySelectorAll('[data-for]').forEach((x) => x.classList.toggle('on', x === b));
      $('#heartsWrap').classList.toggle('hidden', p);
      $('#forHint').classList.toggle('hidden', !p);
      $('#postBtn').innerHTML = `${icon(p ? 'check' : 'share')} ${draft.id ? 'SAVE MISSION' : p ? 'SAVE MISSION' : 'SHARE MISSION'}`;
    }));
    body.querySelectorAll('[data-when]').forEach((b) => b.addEventListener('click', () => {
      fx('select', 'select');
      const later = b.dataset.when === 'later';
      body.querySelectorAll('[data-when]').forEach((x) => x.classList.toggle('on', x === b));
      $('#whenWrap').classList.toggle('hidden', !later);
      $('#whenHint').classList.toggle('hidden', !later);
      if (later) {
        if (!draft.unlockAt) { const t = new Date(Date.now() + 3 * 3600e3); t.setMinutes(0, 0, 0); draft.unlockAt = t.getTime(); }
        $('#whenIn').value = toLocalInput(draft.unlockAt);
      } else draft.unlockAt = null;
    }));
    $('#whenIn').min = toLocalInput(Date.now());
    $('#whenIn').addEventListener('change', (e) => { const t = new Date(e.target.value).getTime(); draft.unlockAt = Number.isFinite(t) ? t : null; });
    const wi = $('#whereIn');
    let t;
    wi.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => search(wi.value), 300); });
    wi.addEventListener('focus', () => { if (draft.lat != null) wi.select(); });
    $('#whereClr').addEventListener('click', () => {
      draft.lat = draft.lng = null; draft.address = '';
      draftMarker?.remove(); draftMarker = null;
      updateWhere(); wi.focus();
    });
    $('#postBtn').addEventListener('click', submitDraft);
    if (draftMarker) $('.glyph', draftMarker.getElement()).innerHTML = icon(draft.category);
  }

  function updateWhere() {
    if (sheetKind !== 'form' && !$('#whereIn')) return;
    const set = draft && draft.lat != null;
    $('#where')?.classList.toggle('set', set);
    if ($('#whereIc')) $('#whereIc').innerHTML = icon(set ? 'pin' : 'search');
    if ($('#whereIn') && document.activeElement !== $('#whereIn')) $('#whereIn').value = set ? draft.address : '';
    $('#whereClr')?.classList.toggle('hidden', !set);
    updatePost();
  }
  function updatePost() {
    const b = $('#postBtn');
    if (b) b.disabled = !(draft && draft.title.trim() && draft.lat != null);
  }

  async function search(q) {
    const box = $('#results');
    if (!box) return;
    if (q.trim().length < 3) { box.innerHTML = ''; return; }
    const c = map.getCenter();
    try {
      const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lat=${c.lat}&lon=${c.lng}&lang=en`);
      const j = await r.json();
      box.innerHTML = j.features.map((f, i) => {
        const p = f.properties;
        const main = p.name || [p.housenumber, p.street].filter(Boolean).join(' ') || p.city;
        const sub = [p.name && p.street ? [p.housenumber, p.street].filter(Boolean).join(' ') : '', p.city, p.state].filter(Boolean).join(', ');
        return `<button data-i="${i}">${icon('pin')}<span>${esc(main)}<small>${esc(sub)}</small></span></button>`;
      }).join('') || '<div class="empty" style="padding:12px">No places found</div>';
      box.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => {
        const f = j.features[b.dataset.i];
        const p = f.properties;
        const label = p.name || [p.housenumber, p.street].filter(Boolean).join(' ');
        box.innerHTML = '';
        fx('drop', 'medium');
        $('#whereIn').blur();
        setDraftLocation(f.geometry.coordinates[1], f.geometry.coordinates[0], label);
        map.easeTo({ zoom: Math.max(map.getZoom(), 15) });
      }));
    } catch { box.innerHTML = '<div class="empty" style="padding:12px">Search is offline right now — tap the map instead</div>'; }
  }

  async function reverseGeocode(lat, lng) {
    try {
      const r = await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}&limit=1&lang=en`);
      const p = (await r.json()).features?.[0]?.properties;
      if (!p || !draft || draft.lat !== lat) return;
      const street = [p.housenumber, p.street].filter(Boolean).join(' ');
      draft.address = (p.type === 'house' || !p.name ? street : p.name) || street || p.name || 'Dropped pin';
      updateWhere();
    } catch { /* keep "Dropped pin" */ }
  }

  async function submitDraft() {
    const d = draft;
    if (!d.title.trim() || d.lat == null) return;
    if (d.unlockAt && d.unlockAt < Date.now() + 60000 && !d.id) { toast('Pick a start time in the future', 'err'); fx('error', 'error'); return; }
    const mission = { title: d.title, category: d.category, hearts: d.hearts, note: d.note, address: d.address, lat: d.lat, lng: d.lng, unlockAt: d.unlockAt || null, personal: !!d.personal };
    $('#postBtn').disabled = true;
    const ok = await op(d.id ? { type: 'updateMission', id: d.id, mission } : { type: 'addMission', mission });
    if (!ok) { updatePost(); return; }
    fx('post', 'success');
    toast(d.id ? 'Mission updated' : d.unlockAt ? `Timed mission set — unlocks ${esc(fmtWhen(d.unlockAt))}` : d.personal ? 'Personal mission saved' : `Mission sent to ${esc(nameOf(partner()))}`);
    closeSheet();
  }

  // ---------- mission card ----------
  function openCardSheet(id) {
    if (sheetKind === 'form') clearDraft();
    focusId = null;
    openId = id;
    showSheet('card');
    renderCard();
    renderMissionMarkers();
    const m = S.missions.find((x) => x.id === id);
    if (m && map) {
      const pad = window.innerWidth >= 900 ? { left: 420 } : { bottom: Math.min(sheet.offsetHeight, window.innerHeight * 0.55) };
      map.easeTo({ center: [m.lng, m.lat], padding: pad, zoom: Math.max(map.getZoom(), 15), duration: 600 });
    }
  }

  function renderCard() {
    const m = S.missions.find((x) => x.id === openId);
    if (!m) return;
    const done = m.status === 'done';
    const dist = distTo(m);
    $('#sheetBody').innerHTML = `
      ${head('DETAILS', '')}
      <div class="card">
        <div class="eyebrow ${done ? 'done' : ''}">${done ? 'Mission complete' : 'Active mission'} · ${CAT_NAME[m.category]}</div>
        <div class="card-title">${avatar(m.createdBy, 'lg')}<h3>${esc(m.title)}</h3></div>
        ${m.personal ? `<div class="appreciate">${icon('user')}<span>Personal mission · only you see this</span></div>`
          : `<div class="appreciate"><span class="hs">${hearts(m.hearts)}</span><span><b>${esc(nameOf(m.createdBy))}</b> will appreciate this</span></div>`}
        ${m.note ? `<p class="note">${esc(m.note)}</p>` : ''}
        <div class="addr">${icon('pin')}<span>${esc(m.address || 'Dropped pin')}</span>${dist ? `<span class="dist">${dist}</span>` : ''}</div>
        <div class="meta">Posted by ${esc(nameOf(m.createdBy))} ${ago(m.createdAt)}${done ? ` · Completed by ${esc(nameOf(m.doneBy))} ${ago(m.doneAt)}` : ''}</div>
      </div>
      <div class="actions">
        <button class="btn" id="cNav">${icon('nav')} Go</button>
        <button class="btn" id="cEdit">${icon('edit')} Edit</button>
        <button class="btn danger" id="cDel">${icon('trash')} Delete</button>
      </div>
      ${done
        ? `<button class="btn ghost" style="width:100%" id="cReopen">${icon('undo')} Reopen mission</button>`
        : isLocked(m) ? `<button class="cta" disabled>${icon('lock')} UNLOCKS ${esc(fmtWhen(m.unlockAt).toUpperCase())}</button>`
        : `<button class="cta" id="cDone">${icon('check')} MISSION COMPLETE</button>`}`;
    $('#cNav').addEventListener('click', () => startRoute(m));
    $('#cEdit').addEventListener('click', () => { fx('tap', 'light'); closeSheet(); startDraft({ lat: m.lat, lng: m.lng, address: m.address }, m); });
    $('#cDel').addEventListener('click', async (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) { fx('tap', 'medium'); b.dataset.sure = 1; b.innerHTML = 'Sure?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.innerHTML = `${icon('trash')} Delete`; } }, 2500); return; }
      if (await op({ type: 'deleteMission', id: m.id })) { fx('close', 'heavy'); toast('Mission removed'); closeSheet(); }
    });
    $('#cReopen')?.addEventListener('click', () => { fx('tap', 'light'); op({ type: 'reopenMission', id: m.id }); });
    $('#cDone')?.addEventListener('click', async () => {
      if (await op({ type: 'completeMission', id: m.id })) { celebrate(m.title, me, m.personal ? 0 : m.hearts); closeSheet(); }
    });
  }

  // ---------- in-app GPS route (pink path) ----------
  // Free OSM routers (FOSSGIS): street-following paths for walking or driving.
  const ROUTERS = {
    walk: 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/',
    drive: 'https://routing.openstreetmap.de/routed-car/route/v1/driving/',
  };
  if (!store.routeMode) store.routeMode = 'walk';
  let route = null; // { id, mode, from, t, coords, dist, dur, straight, loading, arrived, seq }
  let routeSeq = 0;
  const routeMission = () => route && S?.missions.find((x) => x.id === route.id);

  function startRoute(m) {
    if (!myPos) {
      startGeo();
      toast(geoError || 'Finding your location — press GO again in a moment', 'err');
      return;
    }
    route = { id: m.id, mode: store.routeMode, arrived: false };
    fx('route', 'medium');
    closeSheet();
    document.body.classList.add('routing');
    fetchRoute(true);
  }

  async function fetchRoute(fit) {
    const m = routeMission();
    if (!m || !myPos) return endRoute();
    const seq = ++routeSeq;
    const from = { ...myPos };
    Object.assign(route, { from, t: Date.now(), loading: true });
    renderRouteHud();
    let res;
    try {
      const r = await fetch(`${ROUTERS[route.mode]}${from.lng},${from.lat};${m.lng},${m.lat}?overview=full&geometries=geojson`);
      const j = await r.json();
      if (j.code !== 'Ok' || !j.routes?.length) throw new Error('no route');
      const best = j.routes[0];
      res = { coords: best.geometry.coordinates, dist: best.distance, dur: best.duration, straight: false };
    } catch {
      res = { coords: [[from.lng, from.lat], [m.lng, m.lat]], dist: distM(from, m), dur: null, straight: true };
    }
    if (!route || seq !== routeSeq) return; // cancelled or superseded
    // make sure the line visibly starts at you and ends on the pin
    res.coords = [[from.lng, from.lat], ...res.coords, [m.lng, m.lat]];
    Object.assign(route, res, { loading: false });
    drawRoute();
    renderRouteHud();
    if (fit) fitRoute();
  }

  function drawRoute() {
    if (!map) return;
    if (!map.isStyleLoaded()) { map.once('idle', drawRoute); return; }
    const data = { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: route?.coords || [] } };
    if (!map.getSource('route')) {
      map.addSource('route', { type: 'geojson', data });
      const firstLabel = map.getStyle().layers.find((l) => l.type === 'symbol')?.id;
      const width = (w) => ['interpolate', ['linear'], ['zoom'], 11, w * 0.6, 15, w * 1.15, 18, w * 2];
      map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#1b1f36', 'line-width': width(11) } }, firstLabel);
      map.addLayer({ id: 'route-line', type: 'line', source: 'route', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#f06aaa', 'line-width': width(6.5) } }, firstLabel);
    } else map.getSource('route').setData(data);
    map.setPaintProperty('route-line', 'line-dasharray', route?.straight ? [1.2, 1.2] : [1, 0]);
  }

  function fitRoute() {
    if (!route?.coords?.length || !map) return;
    const b = route.coords.reduce((bb, c) => bb.extend(c), new maplibregl.LngLatBounds(route.coords[0], route.coords[0]));
    const hud = $('#routeHud').offsetHeight || 150;
    map.setPadding({ left: 0, bottom: 0, top: 0, right: 0 });
    map.fitBounds(b, { padding: { top: 150, bottom: hud + 40, left: 50, right: 80 }, maxZoom: 17, duration: 800 });
  }

  function endRoute() {
    route = null;
    routeSeq++;
    document.body.classList.remove('routing');
    $('#routeHud').classList.add('hidden');
    if (map?.getSource('route')) map.getSource('route').setData({ type: 'FeatureCollection', features: [] });
  }

  // called on every GPS fix while a route is active
  function updateRoute() {
    const m = routeMission();
    if (!route || !m || !myPos) return;
    const left = distM(myPos, m);
    if (!route.arrived && left < 35) {
      route.arrived = true;
      fx('arrive', 'heavy');
      renderRouteHud();
    }
    if (!route.loading && route.from && distM(route.from, myPos) > 25 && Date.now() - route.t > 8000) fetchRoute(false);
  }

  const fmtDur = (s) => {
    const min = Math.max(1, Math.round(s / 60));
    return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;
  };

  function renderRouteHud() {
    const m = routeMission();
    const el = $('#routeHud');
    if (!route || !m) return el.classList.add('hidden');
    el.classList.remove('hidden');
    const stats = route.loading && !route.coords ? 'Plotting route…'
      : route.arrived ? 'You’ve arrived'
      : `<b>${fmtDist(route.dist)}</b>${route.dur ? ` · ${fmtDur(route.dur)}` : ''}${route.straight ? ' · straight line' : ''}`;
    el.innerHTML = `
      <div class="rh-top">
        <span class="cat-ic">${icon(m.category)}</span>
        <button class="rh-info" id="rhOpen"><div class="rh-label">GPS · ${esc(m.title)}</div><div class="rh-stats">${stats}</div></button>
        <button class="rh-x" id="rhEnd" aria-label="End route">${icon('x')}</button>
      </div>
      <div class="rh-row">
        <div class="seg">
          <button data-mode="walk" class="${route.mode === 'walk' ? 'on' : ''}">Walk</button>
          <button data-mode="drive" class="${route.mode === 'drive' ? 'on' : ''}">Drive</button>
        </div>
        ${route.arrived
          ? `<button class="btn ok" id="rhDone">${icon('check')} Complete</button>`
          : `<button class="btn ghost" id="rhFit">${icon('nav')} Overview</button>`}
      </div>`;
    $('#rhEnd').addEventListener('click', () => { fx('close', 'light'); endRoute(); });
    $('#rhOpen').addEventListener('click', () => { fx('open', 'light'); openQuest(m.id); });
    $('#rhFit')?.addEventListener('click', () => { fx('tap', 'light'); fitRoute(); });
    $('#rhDone')?.addEventListener('click', async () => {
      if (await op({ type: 'completeMission', id: m.id })) { celebrate(m.title, me, m.personal ? 0 : m.hearts); endRoute(); }
    });
    el.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      if (route.mode === b.dataset.mode) return;
      fx('select', 'select');
      route.mode = store.routeMode = b.dataset.mode;
      persist();
      fetchRoute(true);
    }));
  }

  // ---------- mission list ----------
  // ---------- crew ----------
  // ---------- chat ----------
  // Texts, photos, GIFs, voice memos, short videos and one-tap "pings". Firebase only (hidden on the local server).
  let chatMsgs = [], chatUnsub = null;
  const hasChat = () => !!backend.chat;
  const readAt = () => (store.read || {})[store.code] || 0;
  const unread = () => (S ? chatMsgs.filter((m) => m.by !== me && m.at > readAt()).length : 0);
  function markRead() {
    store.read = store.read || {};
    store.read[store.code] = Math.max(Date.now(), ...chatMsgs.map((m) => m.at || 0));
    persist();
  }
  function chatOn() {
    chatOff();
    if (!hasChat() || !store.code) return;
    const code = store.code;
    chatUnsub = backend.chat.listen(code, (m) => {
      if (code !== store.code) return;
      chatMsgs.push(m);
      if (sheetKind === 'chat') { appendMsg(m, true); markRead(); }
      if (S) renderTop();
    });
  }
  function chatOff() { chatUnsub?.(); chatUnsub = null; chatMsgs = []; recCancel(); }

  function openChat() {
    closeQuest();
    if (sheetKind === 'form') clearDraft();
    openId = null;
    showSheet('chat');
    renderChat();
    markRead();
    renderTop();
  }
  const hhmm = (t) => new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const dayOf = (t) => new Date(t).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' });
  const fmtSec = (x) => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`;
  function renderChat() {
    const p = partner();
    $('#sheetBody').innerHTML = `
      ${head(esc(nameOf(p).toUpperCase()), S.players[p].online ? 'Online' : 'Offline')}
      <div class="chat-log" id="chatLog">${chatMsgs.length ? '' : `<p class="chat-empty">Say hi.</p>`}</div>
      <div class="composer" id="composer">
        <label class="c-btn" for="chatFile" aria-label="Photo, GIF or video">${icon('image')}</label>
        <input type="file" id="chatFile" accept="image/*,video/*" hidden />
        <div class="c-field"><input id="chatIn" maxlength="1000" placeholder="Message" enterkeyhint="send" autocomplete="off" /></div>
        <button class="c-btn" id="chatMic" aria-label="Voice memo">${icon('mic')}</button>
        <button class="c-btn send hidden" id="chatSend" aria-label="Send">${icon('send')}</button>
      </div>`;
    document.body.classList.add('chatting');
    lastDay = null;
    chatMsgs.forEach((m) => appendMsg(m, false));
    const log = $('#chatLog');
    log.scrollTop = log.scrollHeight;
    const inp = $('#chatIn');
    const sync = () => { const t = !!inp.value.trim(); $('#chatSend').classList.toggle('hidden', !t); $('#chatMic').classList.toggle('hidden', t); };
    inp.addEventListener('input', sync);
    const sendText = () => { const t = inp.value.trim(); if (!t) return; inp.value = ''; sync(); sendMsg({ type: 'text', text: t }); };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendText(); } });
    $('#chatSend').addEventListener('click', sendText);
    $('#chatMic').addEventListener('click', recStart);
    $('#chatFile').addEventListener('change', async (e) => {
      const f = e.target.files?.[0]; e.target.value = '';
      if (!f) return;
      try {
        if (f.type.startsWith('video/')) await sendVideo(f);
        else if (f.type.startsWith('image/')) { const r = await prepImage(f); await sendMsg({ type: r.type, w: r.w, h: r.h }, r.data); }
      } catch (er) { toast(esc(er.message), 'err'); fx('error', 'error'); setSending(''); }
    });
  }

  let lastDay = null;
  function appendMsg(m, live) {
    const log = $('#chatLog');
    if (!log) return;
    $('.chat-empty', log)?.remove();
    const nearBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 120;
    const day = dayOf(m.at || Date.now());
    if (day !== lastDay) { lastDay = day; log.insertAdjacentHTML('beforeend', `<div class="day">${esc(day)}</div>`); }
    const mine = m.by === me;
    const ratio = m.w && m.h ? `style="aspect-ratio:${m.w}/${m.h}"` : '';
    const body = {
      text: () => `<div class="b">${esc(m.text)}</div>`,
      ping: () => `<div class="b ping">${icon('heartFill')}<span>${esc(m.text)}</span></div>`,
      image: () => `<div class="b media" ${ratio}>${m.drop ? '<span class="dd-tag">DAILY DROP</span>' : ''}<img data-media="${m.mediaId}" alt="Photo" /></div>`,
      gif: () => `<div class="b media" ${ratio}><img data-media="${m.mediaId}" alt="GIF" /></div>`,
      video: () => `<div class="b media vid"><video data-media="${m.mediaId}" playsinline controls preload="metadata"></video></div>`,
      audio: () => `<div class="b voice" data-voice="${m.mediaId}"><button class="vplay" aria-label="Play">${icon('play')}</button><i class="vbar"><b></b></i><span>${fmtSec(m.dur || 0)}</span></div>`,
    }[m.type]?.() || '';
    log.insertAdjacentHTML('beforeend', `<div class="msg ${mine ? 'me' : ''} t-${m.type}">${body}<time>${m.at ? hhmm(m.at) : ''}</time></div>`);
    const el = log.lastElementChild;
    el.querySelectorAll('[data-media]').forEach(async (x) => {
      const d = await backend.chat.media(store.code, x.dataset.media);
      if (d) { x.src = d; x.addEventListener('load', () => { if (nearBottom || !live) log.scrollTop = log.scrollHeight; }, { once: true }); }
    });
    const v = $('[data-voice]', el);
    if (v) v.querySelector('.vplay').addEventListener('click', () => playVoice(v));
    if (live && m.type === 'ping' && !mine) el.classList.add('pop');
    if (nearBottom || mine || !live) log.scrollTop = log.scrollHeight;
  }

  let voiceAudio = null, voiceEl = null;
  async function playVoice(el) {
    if (voiceEl === el && voiceAudio) { voiceAudio.paused ? voiceAudio.play() : voiceAudio.pause(); return; }
    voiceAudio?.pause();
    voiceEl?.querySelector('.vplay') && (voiceEl.querySelector('.vplay').innerHTML = icon('play'));
    const d = await backend.chat.media(store.code, el.dataset.voice);
    if (!d) return;
    voiceEl = el; voiceAudio = new Audio(d);
    const btn = el.querySelector('.vplay'), bar = el.querySelector('.vbar b');
    voiceAudio.addEventListener('play', () => { btn.innerHTML = icon('pause'); AU.music.duck(true); });
    voiceAudio.addEventListener('pause', () => { btn.innerHTML = icon('play'); });
    voiceAudio.addEventListener('ended', () => { btn.innerHTML = icon('play'); bar.style.width = '0'; });
    voiceAudio.addEventListener('timeupdate', () => { if (voiceAudio.duration) bar.style.width = `${(voiceAudio.currentTime / voiceAudio.duration) * 100}%`; });
    voiceAudio.play().catch(() => {});
  }

  function setSending(text) {
    const c = $('#composer');
    if (!c) return;
    c.classList.toggle('busy', !!text);
    let n = $('.sending', c);
    if (!text) { n?.remove(); return; }
    if (!n) { n = document.createElement('div'); n.className = 'sending'; c.appendChild(n); }
    n.textContent = text;
  }
  async function sendMsg(msg, data) {
    if (!hasChat()) return;
    if (data) setSending('Sending…');
    try {
      await backend.chat.send(store.code, msg, data);
      fx(msg.type === 'ping' ? 'notify' : 'tap', msg.type === 'ping' ? 'success' : 'light');
    } catch (e) { toast(esc(e.message || 'Couldn’t send'), 'err'); fx('error', 'error'); }
    setSending('');
  }

  const fileToDataURL = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('Couldn’t read that file')); r.readAsDataURL(f); });
  async function prepImage(f) {
    if (f.type === 'image/gif') {
      if (f.size > 3e6) throw new Error('That GIF is too big (3 MB max)');
      const d = await fileToDataURL(f);
      const img = new Image(); img.src = d; await img.decode().catch(() => {});
      return { type: 'gif', data: d, w: img.naturalWidth, h: img.naturalHeight };
    }
    const bmp = await createImageBitmap(f).catch(() => { throw new Error('That photo format isn’t supported'); });
    const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return { type: 'image', data: c.toDataURL('image/jpeg', 0.82), w: c.width, h: c.height };
  }

  // Videos: up to 20 s. Small files go as-is; bigger ones are re-recorded at 480p on the phone first.
  async function sendVideo(f) {
    const url = URL.createObjectURL(f);
    const v = document.createElement('video');
    v.src = url; v.playsInline = true; v.preload = 'auto';
    await new Promise((res, rej) => { v.onloadedmetadata = res; v.onerror = () => rej(new Error('That video format isn’t supported')); });
    const dur = v.duration;
    if (!(dur > 0) || dur > 20.5) { URL.revokeObjectURL(url); throw new Error('Keep videos under 20 seconds'); }
    let data;
    if (f.size <= 4.5e6) data = (await fileToDataURL(f)).replace(/^data:video\/quicktime/, 'data:video/mp4');
    else {
      const blob = await shrinkVideo(v, dur);
      if (blob.size > 7e6) throw new Error('That video is too big to send');
      data = await fileToDataURL(blob);
    }
    URL.revokeObjectURL(url);
    await sendMsg({ type: 'video', w: v.videoWidth, h: v.videoHeight, dur }, data);
  }
  let shrinkCtx = null;
  async function shrinkVideo(v, dur) {
    const k = Math.min(1, 480 / Math.min(v.videoWidth, v.videoHeight));
    const c = document.createElement('canvas');
    c.width = Math.round((v.videoWidth * k) / 2) * 2; c.height = Math.round((v.videoHeight * k) / 2) * 2;
    const g = c.getContext('2d');
    const stream = c.captureStream(30);
    try {
      shrinkCtx = shrinkCtx || new (window.AudioContext || window.webkitAudioContext)();
      await shrinkCtx.resume();
      const src = shrinkCtx.createMediaElementSource(v), dst = shrinkCtx.createMediaStreamDestination();
      src.connect(dst);
      dst.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
    } catch { v.muted = true; }
    const type = ['video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((t) => window.MediaRecorder?.isTypeSupported?.(t));
    if (!type) throw new Error('This phone can’t shrink videos — try a shorter one');
    const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 900_000, audioBitsPerSecond: 64_000 });
    const chunks = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const done = new Promise((res) => { rec.onstop = res; });
    let raf;
    const draw = () => { g.drawImage(v, 0, 0, c.width, c.height); setSending(`Preparing video… ${Math.ceil(Math.max(0, dur - v.currentTime))}s`); raf = requestAnimationFrame(draw); };
    v.currentTime = 0;
    await v.play();
    rec.start(500); draw();
    await new Promise((res) => { v.onended = res; });
    cancelAnimationFrame(raf); rec.stop(); await done;
    return new Blob(chunks, { type: type.split(';')[0] });
  }

  // Voice memos: tap the mic to record (60 s max), then send or cancel.
  let rec = null;
  function recCancel() { if (rec) { rec.cancelled = true; try { rec.mr.stop(); } catch {} } }
  async function recStart() {
    if (rec) return;
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { toast('Microphone access was blocked', 'err'); return; }
    const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || '';
    const mr = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 48_000 } : undefined);
    const chunks = [];
    rec = { mr, t0: Date.now(), cancelled: false };
    mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    mr.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      clearInterval(rec.timer);
      const r = rec; rec = null;
      if (sheetKind === 'chat') renderComposerIdle();
      AU.music.duck(sheetKind != null);
      if (r.cancelled) return;
      const dur = (Date.now() - r.t0) / 1000;
      if (dur < 0.6) return;
      const blob = new Blob(chunks, { type: mr.mimeType || type || 'audio/webm' });
      await sendMsg({ type: 'audio', dur }, await fileToDataURL(blob));
    };
    mr.start(250);
    fx('tap', 'medium');
    AU.music.duck(true);
    const c = $('#composer');
    c.classList.add('recording');
    c.insertAdjacentHTML('beforeend', `<div class="rec"><button class="c-btn" id="recX" aria-label="Cancel">${icon('x')}</button><span class="rec-dot"></span><span id="recT">0:00</span><span class="rec-max">/ 1:00</span><button class="c-btn send" id="recSend" aria-label="Send">${icon('send')}</button></div>`);
    $('#recX').addEventListener('click', () => { fx('close', 'light'); recCancel(); });
    $('#recSend').addEventListener('click', () => { try { mr.stop(); } catch {} });
    rec.timer = setInterval(() => {
      const t = (Date.now() - rec.t0) / 1000;
      if ($('#recT')) $('#recT').textContent = fmtSec(t);
      if (t >= 60) { try { mr.stop(); } catch {} }
    }, 250);
  }
  function renderComposerIdle() { const c = $('#composer'); if (!c) return; c.classList.remove('recording'); $('.rec', c)?.remove(); }

  // ---------- notifications when the app is closed (Web Push) ----------
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function pushState() {
    if (!window.DUO_PUSH?.url || !backend.savePush) return 'unavailable';
    if (isIOS && !standalone()) return 'install';
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return 'unsupported';
    if (Notification.permission === 'denied') return 'denied';
    return store.push && Notification.permission === 'granted' ? 'on' : 'off';
  }
  const b64uBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4)), (c) => c.charCodeAt(0));
  async function pushSubscription() {
    const reg = await navigator.serviceWorker.ready;
    return (await reg.pushManager.getSubscription())
      || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(window.DUO_PUSH.vapidPublicKey) });
  }
  async function enablePush() {
    if (Notification.permission !== 'granted' && (await Notification.requestPermission()) !== 'granted') throw new Error('Notifications weren’t allowed');
    const sub = await pushSubscription();
    await backend.savePush(store.code, store.device, sub.toJSON());
    store.push = true; persist();
    toast(`${icon('bell')}<span>Notifications on</span>`);
  }
  async function disablePush() {
    store.push = false; persist();
    try { await backend.removePush(store.code, store.device); } catch {}
    try { await (await (await navigator.serviceWorker.ready).pushManager.getSubscription())?.unsubscribe(); } catch {}
  }
  // keep the saved subscription fresh (browsers rotate them now and then)
  async function refreshPush() {
    if (pushState() !== 'on') return;
    try { await backend.savePush(store.code, store.device, (await pushSubscription()).toJSON()); } catch {}
  }

  function openCrew() {
    closeQuest();
    if (sheetKind === 'form') clearDraft();
    openId = null;
    showSheet('crew');
    renderCrew();
  }

  function score(slot) {
    return S.missions.filter((m) => m.status === 'done' && m.doneBy === slot && !m.personal).reduce((a, m) => a + m.hearts, 0);
  }

  function renderCrew() {
    const p = partner();
    const pj = S.players[p].joined;
    const b = bond();
    const row = (slot) => {
      const pl = S.players[slot];
      const isMe = slot === me;
      const loc = pl.loc;
      const status = !pl.joined ? 'Hasn’t joined yet'
        : `${pl.online ? 'Online' : 'Offline'}${!isMe && loc && myPos ? ` · ${fmtDist(distM(myPos, loc))} away` : ''}`;
      return `<div class="player-row">
        ${avatar(slot, 'lg', true)}
        <div class="info">
          <div class="field"><input data-name="${slot}" maxlength="24" value="${esc(pl.joined ? pl.name : '')}" placeholder="${slot === 'p1' ? 'Player 1' : 'Player 2'} name" /></div>
          <div class="sub">${isMe ? '<span class="tag">YOU</span>' : ''}<span>${esc(status)}</span><span class="pts">${icon('heartFill')} ${score(slot)}</span></div>
          <div class="swatches">${PALETTE.map((c) => `<button class="sw ${c === colorOf(slot) ? 'on' : ''}" data-sw="${slot}" data-c="${c}" style="--c:${c}" aria-label="Colour"></button>`).join('')}</div>
        </div>
      </div>`;
    };
    const link = `${location.origin}${location.pathname}?join=${S.code}`;
    const ps = pushState();
    const pushText = {
      unavailable: 'Not switched on for this app yet.',
      install: 'On iPhone: add Duo to your Home Screen first, then open it from there.',
      unsupported: 'This browser can’t show notifications.',
      denied: 'Blocked — allow notifications for this site in your phone’s settings.',
      on: `You’ll get a ping when ${esc(nameOf(p))} posts or finishes a mission.`,
      off: 'Get pinged even when the app is closed.',
    }[ps];
    const song = AU.music.songName;
    $('#sheetBody').innerHTML = `
      ${head('YOUR CREW', '')}
      <div class="crew-tabs">
        ${store.crews.map((c) => `<button class="${c.code === store.code ? 'on' : ''}" data-crew="${c.code}">${esc(c.label || c.code)}</button>`).join('')}
        <button class="add" id="addCrew" aria-label="Join or create another crew">${icon('plus')}</button>
      </div>
      <div class="panel">${row(me)}${row(p)}</div>
      <div class="panel bond">
        <div class="bond-top"><span class="bond-lv">LV ${b.level}</span><b>${esc(b.title)}</b><span class="bond-xp">${icon('heartFill')} ${b.xp}</span></div>
        <div class="bond-track"><i style="width:${Math.round((b.into / b.span) * 100)}%"></i></div>
        <p>${b.span - b.into} ♥ to <b>${esc(b.nextTitle)}</b> · take turns finishing missions for a bonus ♥${b.turnBonusNext ? ` — it’s ${esc(nameOf(p))}’s turn` : ''}</p>
      </div>
      <div class="panel">
        ${pj ? `<div class="invite-mini"><span>Crew code <b>${esc(S.code)}</b></span><button class="btn ghost sm" id="shareInv">${icon('share')} Invite</button></div>`
          : `<label class="lbl">Crew code</label><div class="code">${esc(S.code)}</div><p class="waiting">Send this to your partner so they can join.</p><button class="btn" style="width:100%" id="shareInv">${icon('share')} Share invite</button>`}
      </div>
      <div class="panel settings">
        <div class="switch"><div><b>Share my live location</b><p>${geoError ? esc(geoError) : `${esc(nameOf(p))} sees you on the map while the app is open.`}</p></div><button class="toggle ${store.shareLoc ? 'on' : ''}" id="locTog" aria-label="Share location"></button></div>
        <div class="switch"><div><b>Notifications</b><p>${pushText}</p></div>${['on', 'off'].includes(ps) ? `<button class="toggle ${ps === 'on' ? 'on' : ''}" id="pushTog" aria-label="Notifications"></button>` : ''}</div>
        <div class="switch"><div><b>Map music</b><p>${song ? `Your song: ${esc(song)}` : 'Duo Missions soundtrack'}</p></div><button class="toggle ${AU.music.on ? 'on' : ''}" id="musTog" aria-label="Map music"></button></div>
        <div class="song-row"><label class="btn ghost sm" for="songIn">${icon('music')} ${song ? 'Change song' : 'Choose a song from your phone'}</label>${song ? '<button class="btn ghost sm" id="songClr">Use soundtrack</button>' : ''}<input type="file" id="songIn" accept="audio/*" hidden></div>
        <div class="switch"><div><b>Sounds &amp; haptics</b><p>Little clicks and buzzes when you tap things.</p></div><button class="toggle ${AU.sfxOn ? 'on' : ''}" id="sfxTog" aria-label="Sounds"></button></div>
      </div>
      <button class="leave" id="leave">Leave crew on this phone</button>`;
    const body = $('#sheetBody');
    body.querySelectorAll('[data-name]').forEach((inp) => {
      const commit = () => {
        const v = inp.value.trim();
        const slot = inp.dataset.name;
        if (v && v !== S.players[slot].name) op({ type: 'rename', slot, name: v });
      };
      inp.addEventListener('change', commit);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
    });
    body.querySelectorAll('[data-crew]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.crew === store.code) return;
      fx('select', 'select');
      switchCrew(b.dataset.crew);
      toast(`Switched to ${esc(store.crews.find((c) => c.code === b.dataset.crew)?.label || 'crew')}`);
    }));
    $('#addCrew').addEventListener('click', () => { fx('open', 'light'); closeSheet(); showOnboard(); });
    body.querySelectorAll('[data-sw]').forEach((btn) => btn.addEventListener('click', () => {
      if (colorOf(btn.dataset.sw) === btn.dataset.c) return;
      fx('select', 'select');
      op({ type: 'recolor', slot: btn.dataset.sw, color: btn.dataset.c });
    }));
    $('#shareInv').addEventListener('click', async () => {
      fx('tap', 'light');
      const text = `Join my Duo Missions crew — code ${S.code}`;
      if (navigator.share) { try { await navigator.share({ title: 'Duo Missions', text, url: link }); } catch {} }
      else copy(link);
    });
    const toggle = (id, fn) => $(id)?.addEventListener('click', (e) => { fx('select', 'select'); fn(e.currentTarget); });
    toggle('#locTog', (el) => {
      store.shareLoc = !store.shareLoc; persist();
      el.classList.toggle('on', store.shareLoc);
      if (store.shareLoc) { startGeo(); sendLoc(true); } else op({ type: 'loc', off: true }, { quiet: true });
    });
    toggle('#pushTog', async () => {
      try { if (pushState() === 'on') await disablePush(); else await enablePush(); }
      catch (e) { toast(esc(e.message || 'Couldn’t change notifications'), 'err'); }
      renderCrew();
    });
    toggle('#musTog', () => { AU.music.setOn(!AU.music.on); renderMusicFab(); renderCrew(); });
    toggle('#sfxTog', () => { AU.setSfx(!AU.sfxOn); renderCrew(); });
    $('#songIn').addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      await AU.music.setSong(f);
      if (!AU.music.on) { AU.music.setOn(true); renderMusicFab(); }
      fx('post', 'success');
      toast(`${icon('music')}<span>Now playing on your map: <b>${esc(AU.music.songName)}</b></span>`);
      renderCrew();
    });
    $('#songClr')?.addEventListener('click', async () => { fx('tap', 'light'); await AU.music.clearSong(); renderCrew(); });
    $('#leave').addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) { fx('tap', 'medium'); b.dataset.sure = 1; b.textContent = `Tap again to leave — rejoin anytime with ${S.code}`; return; }
      leave();
    });
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast('Invite link copied'); }
    catch { prompt('Copy this link:', text); }
  }

  // ---------- location ----------
  function startGeo() {
    if (geoWatch != null) return;
    if (!('geolocation' in navigator)) { geoError = 'This browser has no location support.'; return; }
    if (!window.isSecureContext) { geoError = 'Location needs HTTPS — open the app through its https:// link.'; return; }
    geoWatch = navigator.geolocation.watchPosition((p) => {
      geoError = '';
      myPos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy };
      renderPlayers();
      if (focusId) renderMissionMarkers();
      sendLoc();
      updateRoute();
      if (!centeredOnMe && map && !store.view) map.jumpTo({ center: [myPos.lng, myPos.lat], zoom: 15 });
      centeredOnMe = true;
    }, (err) => {
      geoError = err.code === 1 ? 'Location permission is off — enable it in your browser settings.' : 'Couldn’t get your location.';
      if (err.code === 1) { navigator.geolocation.clearWatch(geoWatch); geoWatch = null; }
    }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 });
  }

  let lastSent = null;
  function sendLoc(force) {
    if (!store.shareLoc || !myPos || !S) return;
    const now = Date.now();
    if (!force && lastSent) {
      const moved = distM(lastSent, myPos), dt = now - lastSent.t;
      if (!((moved > 12 && dt > 4000) || dt > 45000)) return;
    }
    lastSent = { ...myPos, t: now };
    op({ type: 'loc', lat: myPos.lat, lng: myPos.lng, acc: myPos.acc }, { quiet: true });
  }

  // ---------- toasts & celebration ----------
  function toast(html, kind = '', missionId) {
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.innerHTML = html;
    if (missionId) el.addEventListener('click', () => { if (S.missions.some((m) => m.id === missionId)) openQuest(missionId); });
    $('#toasts').prepend(el);
    while ($('#toasts').children.length > 3) $('#toasts').lastChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 350); }, 3800);
    return el;
  }

  // A calm "mission complete" strip: fades in, the Bond bar fills a little, fades out.
  function celebrate(title, by, n) {
    const c = $('#celebrate');
    const b = bond();
    const to = Math.round((b.into / b.span) * 100);
    const from = Math.max(0, Math.round(((b.into - n) / b.span) * 100));
    c.innerHTML = `<div class="cel">
      <div class="big">MISSION COMPLETE</div>
      <div class="what">${esc(title)}</div>
      ${n ? `<div class="rew"><span class="hs">+${hearts(n)}</span><span>${esc(nameOf(by))}</span><span class="lv-mini">LV ${b.level}</span><i class="lv-track"><b style="width:${from}%"></b></i></div>` : `<div class="rew"><span>Personal mission</span></div>`}
    </div>`;
    c.classList.remove('hidden', 'out');
    requestAnimationFrame(() => requestAnimationFrame(() => { const bar = $('.lv-track b', c); if (bar) bar.style.width = `${to}%`; }));
    fx('complete', 'complete');
    AU.music.duck(true);
    clearTimeout(celebrate.t);
    celebrate.t = setTimeout(() => { c.classList.add('out'); setTimeout(() => c.classList.add('hidden'), 700); if (!sheetKind) AU.music.duck(false); }, 3400);
  }


  // ---------- Daily Drop ----------
  // Each of you sends one photo a day. It starts as a blurry smudge and gets clearer with every one
  // of the sender's missions the other person completes. The goal is set by the sender (1–3, never
  // more than they've posted), and it opens anyway in the evening so nobody is ever stuck.
  // Only missions done after the photo arrives count, and a mission reopened after that doesn't.
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const DROP_LIFE = 30 * 3600e3; // a drop stays on screen for a day and a bit
  const recentDrop = (d) => d && d.at && Date.now() - d.at < DROP_LIFE ? d : null;
  const openFor = (sender) => S.missions.filter((m) => m.createdBy === sender && !m.personal && m.status === 'open');
  function dropState(sender) {
    const d = recentDrop(S?.drops?.[sender]);
    if (!d) return null;
    const recv = sender === 'p1' ? 'p2' : 'p1';
    const counted = S.missions.filter((m) => m.createdBy === sender && !m.personal && m.status === 'done' && m.doneBy === recv
      && m.doneAt >= d.at && !(m.reopenedAt >= d.at));
    const n = Math.min(d.goal, counted.length);
    const timeUp = Date.now() >= d.fallbackAt;
    const open = !!d.unlockedAt || n >= d.goal || timeUp;
    const how = d.how || (n >= d.goal ? 'missions' : timeUp ? 'time' : null);
    const tier = open ? 3 : Math.min(2, Math.floor((n / d.goal) * 3));
    return { d, n, goal: d.goal, open, how, tier };
  }
  const BLUR = [9, 5, 2.5];
  const dropSeen = {}; // drop id (mediaId) -> last progress shown, for "getting clearer" toasts
  const unlocking = new Set();

  function renderDropBtn() {
    const btn = $('#dropBtn');
    if (!S || !S.players[partner()].joined) { btn.classList.add('hidden'); return; }
    btn.classList.remove('hidden');
    const ps = dropState(partner()), mine = recentDrop(S.drops?.[me]);
    const C = 2 * Math.PI * 21;
    if (ps) {
      const frac = ps.open ? 1 : ps.n / ps.goal;
      const src = ps.open ? ps.d.t2 : ps.d[`t${ps.tier}`];
      btn.innerHTML = `<span class="db-ph" style="background-image:url('${src}');filter:blur(${ps.open ? 0 : BLUR[ps.tier] / 3}px)"></span>
        <svg class="db-ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="3"/><circle cx="24" cy="24" r="21" fill="none" stroke="#f5c26b" stroke-width="3" stroke-dasharray="${(C * frac).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 24 24)"/></svg>
        ${ps.open ? '' : `<span class="db-lk">${icon('lock')}</span>`}<small>${ps.open ? 'OPEN' : `${ps.n}/${ps.goal}`}</small>`;
      btn.classList.toggle('fresh', !ps.open && ps.n === 0);
    } else {
      btn.innerHTML = `<span class="db-ph empty">${icon(mine ? 'check' : 'camera')}</span><small>${mine ? 'SENT' : 'DROP'}</small>`;
      btn.classList.remove('fresh');
    }
  }

  // receiver side: unlock when earned (or when the evening time passes), and say when it gets clearer
  function checkDrops() {
    if (!S || !S.players[partner()].joined) return;
    const ps = dropState(partner());
    if (!ps) return;
    const id = ps.d.mediaId;
    if (ps.open && !ps.d.unlockedAt && !unlocking.has(id)) {
      unlocking.add(id);
      backend.drop.unlock(store.code, ps.how).then(() => {
        setTimeout(() => { fx('reveal', 'success'); openDrop(true); }, sheetKind || document.querySelector('#celebrate:not(.hidden)') ? 3600 : 300);
      }).catch(() => unlocking.delete(id));
    } else if (!ps.open && dropSeen[id] != null && ps.n > dropSeen[id]) {
      const n = ps.n, g = ps.goal;
      setTimeout(() => {
        const el = toast(`${icon('image')}<span>Daily Drop ${n}/${g} — ${esc(nameOf(partner()))} is getting clearer</span>`, 'remind');
        el?.addEventListener('click', () => openDrop());
      }, 3600);
    }
    dropSeen[id] = ps.n;
  }

  let dropRevealing = false;
  function openDrop(reveal = false) {
    if (reveal) { dropRevealing = true; setTimeout(() => { dropRevealing = false; }, 3000); }
    closeQuest();
    if (sheetKind === 'form') clearDraft();
    openId = null;
    showSheet('drop');
    renderDrop(reveal);
  }

  function renderDrop(reveal = false) {
    if (sheetKind !== 'drop' || !S) return;
    const p = partner(), P = esc(nameOf(p));
    const ps = dropState(p), mine = recentDrop(S.drops?.[me]), myState = dropState(me);
    const ratio = (d) => `style="aspect-ratio:${d.w || 3}/${d.h || 4}"`;
    let theirs;
    if (!ps) theirs = `<p class="dd-empty">${P} hasn’t sent one today.</p>`;
    else {
      const left = ps.goal - ps.n;
      const todo = openFor(p).filter((m) => !isLocked(m)).slice(0, 4);
      theirs = `
        <div class="dd-photo ${ps.open ? 'open' : ''} ${reveal ? 'reveal' : ''}" ${ratio(ps.d)}>
          <img ${ps.open ? `data-full="${ps.d.mediaId}" src="${ps.d.t2}"` : `src="${ps.d[`t${ps.tier}`]}" style="filter:blur(${BLUR[ps.tier]}px)"`} alt="Daily Drop from ${P}" />
          ${ps.open ? '' : `<div class="dd-lock">${icon('lock')}<b>${ps.n} / ${ps.goal}</b></div>`}
        </div>
        <div class="dd-dots">${Array.from({ length: ps.goal }, (_, i) => `<i class="${i < ps.n || ps.open ? 'on' : ''}"></i>`).join('')}</div>
        ${ps.open
          ? `<p class="dd-line">${ps.how === 'gift' ? `${P} let this one go early ♥` : ps.how === 'time' ? 'Opened for the evening' : 'Unlocked — you earned it'} · ${esc(hhmm(ps.d.at))}</p>`
          : `<p class="dd-line">Finish <b>${left}</b> more of ${P}’s missions to see it clearer<br><span>or it opens at ${esc(hhmm(ps.d.fallbackAt))}</span></p>
             ${todo.length ? `<div class="dd-todo">${todo.map((m) => `<button data-mid="${m.id}">${pinHtml(m, 'mini')}<span>${esc(m.title)}</span>${icon('chevR')}</button>`).join('')}</div>`
               : `<p class="dd-hint">${P} hasn’t posted a mission for you yet — it’ll open at ${esc(hhmm(ps.d.fallbackAt))}.</p>`}`}`;
    }

    let yours;
    if (mine && myState) {
      yours = `
        <div class="dd-mine">
          <img data-full="${mine.mediaId}" src="${mine.t2}" alt="Your Daily Drop" />
          <div>
            <b>${myState.open ? `${P} can see it` : `${P}: ${myState.n}/${myState.goal}`}</b>
            <span>${myState.open ? (myState.how === 'gift' ? 'You let it go early' : myState.how === 'time' ? 'Opened for the evening' : `${P} earned it`) : `opens at ${esc(hhmm(mine.fallbackAt))} if not`}</span>
            <div class="dd-dots sm">${Array.from({ length: myState.goal }, (_, i) => `<i class="${i < myState.n || myState.open ? 'on' : ''}"></i>`).join('')}</div>
          </div>
        </div>
        ${myState.open ? '' : `<div class="dd-acts">
          <button class="btn ghost" id="ddGift">${icon('heartFill')} Unlock now</button>
          ${myState.n === 0 ? `<button class="btn ghost" id="ddRetake">${icon('camera')} Retake</button>` : ''}
        </div>`}`;
    } else {
      const posted = openFor(me).length;
      const g = dropGoal();
      yours = `
        <p class="dd-sub">Send ${P} a photo. It stays blurry until ${P} finishes your missions.</p>
        <label class="lbl">Missions to unlock it</label>
        <div class="seg dd-goal">${[1, 2, 3].map((n) => `<button data-goal="${n}" class="${g === n ? 'on' : ''}" ${n > Math.max(1, posted) ? 'disabled' : ''}>${n}</button>`).join('')}</div>
        <p class="hint-sm ${posted ? 'ok' : ''}" id="ddPosted">${posted >= 3 ? `You’ve posted ${posted} missions for ${P}.` : posted ? `You’ve posted ${posted} for ${P} — post more to ask for more.` : `Post a mission for ${P} first — that’s how ${P} unlocks it. (It still opens at 9 PM.)`}</p>
        <div class="dd-send">
          <button class="cta" id="ddCam">${icon('camera')} TAKE SELFIE</button>
          <button class="btn ghost" id="ddLib">${icon('image')} Choose a photo</button>
        </div>
        ${posted < 3 ? `<button class="note-btn" id="ddAdd">${icon('plus')} Post a mission for ${P}</button>` : ''}`;
    }

    $('#sheetBody').innerHTML = `
      ${head('DAILY DROP', 'A photo a day — missions make it clearer')}
      <div class="dd">
        <section><h4>From ${P}</h4>${theirs}</section>
        <section><h4>Yours</h4>${yours}</section>
      </div>`;
    const body = $('#sheetBody');
    body.querySelectorAll('img[data-full]').forEach(async (img) => {
      const full = await backend.chat.media(store.code, img.dataset.full).catch(() => null);
      if (full && img.isConnected) { img.src = full; if (reveal) requestAnimationFrame(() => img.closest('.dd-photo')?.classList.add('go')); }
    });
    body.querySelectorAll('[data-mid]').forEach((b) => b.addEventListener('click', () => { fx('open', 'light'); closeSheet(); openQuest(b.dataset.mid); }));
    body.querySelectorAll('[data-goal]').forEach((b) => b.addEventListener('click', () => { store.dropGoal = Number(b.dataset.goal); persist(); fx('select', 'select'); renderDrop(); }));
    $('#ddCam')?.addEventListener('click', () => $('#dropCam').click());
    $('#ddLib')?.addEventListener('click', () => $('#dropLib').click());
    $('#ddRetake')?.addEventListener('click', () => $('#dropCam').click());
    $('#ddAdd')?.addEventListener('click', () => { closeSheet(); fx('open', 'light'); $('#newBtn').click(); });
    $('#ddGift')?.addEventListener('click', async (e) => {
      e.target.disabled = true;
      try { await backend.drop.gift(store.code); fx('post', 'success'); toast(`<span>Unlocked for ${P} ♥</span>`); } catch (er) { toast(esc(er.message), 'err'); e.target.disabled = false; }
    });
  }
  // never ask for more missions than you've actually posted for them (at least 1)
  function dropGoal() {
    const cap = Math.max(1, Math.min(3, openFor(me).length));
    return Math.min(store.dropGoal || 3, cap);
  }

  // three tiny previews (so nobody can peek) + the full photo, which is only fetched once unlocked
  function tierOf(bmp, side, q) {
    const k = side / Math.max(bmp.width, bmp.height);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', q);
  }
  async function sendDrop(f) {
    if (!f) return;
    if (!/^image\//.test(f.type) && !/\.(heic|heif|jpe?g|png|webp)$/i.test(f.name)) { toast('Pick a photo', 'err'); return; }
    const P = nameOf(partner());
    toast(`<span>Sending your Daily Drop…</span>`);
    try {
      const bmp = await createImageBitmap(f).catch(() => { throw new Error('That photo format isn’t supported'); });
      const full = await prepImage(f.type === 'image/gif' ? new File([f], 'x.jpg', { type: 'image/jpeg' }) : f);
      const now = new Date(), nine = new Date(now); nine.setHours(21, 0, 0, 0);
      const fallbackAt = Math.max(nine.getTime(), now.getTime() + 3 * 3600e3);
      await backend.drop.send(store.code, {
        data: full.data, w: full.w, h: full.h, goal: dropGoal(), day: dayKey(), fallbackAt,
        t0: tierOf(bmp, 16, 0.6), t1: tierOf(bmp, 48, 0.6), t2: tierOf(bmp, 160, 0.7),
      });
      fx('post', 'success');
      toast(`<span>Daily Drop sent — ${esc(P)} unlocks it with ${dropGoal()} of your missions</span>`);
    } catch (er) { toast(esc(er.message || 'Couldn’t send that'), 'err'); }
  }
  ['#dropCam', '#dropLib'].forEach((id) => $(id).addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; sendDrop(f); }));
  $('#dropBtn').addEventListener('click', () => { if (sheetKind === 'drop') { fx('close', null); closeSheet(); } else { fx('open', 'light'); openDrop(); } });

  // ---------- home screen ----------
  // Logo, then Create / Join underneath (GTA-menu style). Saved crews are listed so you can hop between them.
  function showOnboard(err = '', pick = null, mode = null) {
    const params = new URLSearchParams(location.search);
    const joinCode = (params.get('join') || store.pendingCode || '').toUpperCase();
    if (mode == null && !pick && joinCode && !S) mode = 'join'; // (not while asking "which one are you?")
    const ob = $('#onboard');
    ob.classList.remove('hidden');
    const logo = `<div class="logo"><b>DUO</b><span>MISSIONS</span></div>`;
    const back = (label = 'Back') => `<button class="mi back" data-go="">${icon('chevL')}${label}</button>`;
    let body;
    if (pick) {
      body = `<p class="home-msg">Both players are already set up. Who are you?</p>
        <div class="menu">${['p1', 'p2'].map((sl) => `<button class="mi" data-slot="${sl}"><span class="av" style="--c:${COLOR[sl]}">${esc((pick.players[sl][0] || '?').toUpperCase())}</span>${esc(pick.players[sl])}</button>`).join('')}
        ${back()}</div>`;
    } else if (mode === 'create') {
      body = `<div class="menu">
        <div class="field"><input id="cName" maxlength="24" placeholder="Your name" autocomplete="given-name" /></div>
        <button class="mi primary" id="cBtn">Create crew</button>
        ${back()}</div>`;
    } else if (mode === 'join') {
      body = `<div class="menu">
        <div class="field code-in"><input id="jCode" maxlength="6" placeholder="CREW CODE" value="${esc(joinCode)}" autocapitalize="characters" autocomplete="off" /></div>
        <div class="field"><input id="jName" maxlength="24" placeholder="Your name" autocomplete="given-name" /></div>
        <button class="mi primary" id="jBtn">Join crew</button>
        ${back()}</div>`;
    } else {
      const saved = store.crews.filter((c) => c.code !== store.code || !S);
      body = `<div class="menu">
        <button class="mi primary" data-go="create">Create crew</button>
        <button class="mi" data-go="join">Join crew</button>
        ${saved.length ? `<div class="menu-lbl">Your crews</div>${saved.map((c) => `<button class="mi" data-crew="${c.code}">${esc(c.label || 'Crew')}<small>${c.code}</small></button>`).join('')}` : ''}
        ${S ? back('Back to map') : ''}</div>`;
    }
    ob.innerHTML = `<div class="home">${logo}${err ? `<p class="err-msg">${esc(err)}</p>` : ''}${body}</div>`;
    ob.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
      fx('tap', 'select');
      if (b.dataset.go === '' && S && !mode && !pick) { ob.classList.add('hidden'); return; }
      showOnboard('', null, b.dataset.go || null);
    }));
    ob.querySelectorAll('[data-crew]').forEach((b) => b.addEventListener('click', () => { fx('select', 'select'); switchCrew(b.dataset.crew); }));
    ob.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => doJoin(pick.code, '', b.dataset.slot)));
    if (mode === 'join') {
      (joinCode ? $('#jName') : $('#jCode')).focus();
      const go = () => doJoin($('#jCode').value.trim().toUpperCase(), $('#jName').value.trim());
      $('#jBtn').addEventListener('click', go);
      $('#jName').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    }
    if (mode === 'create') {
      $('#cName').focus();
      const go = async () => {
        const name = $('#cName').value.trim();
        if (!name) return $('#cName').focus();
        $('#cBtn').disabled = true;
        try {
          const r = await backend.createCrew(name, store.device);
          fx('post', 'success');
          switchCrew(r.code);
          setTimeout(openCrew, 400);
        } catch (e) { showOnboard(e.message, null, 'create'); }
      };
      $('#cBtn').addEventListener('click', go);
      $('#cName').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    }
  }

  async function doJoin(code, name, slot) {
    if (!/^[A-Z0-9]{6}$/.test(code)) return showOnboard('Crew codes are 6 letters/numbers.', null, 'join');
    try {
      const r = await backend.joinCrew(code, name, store.device, slot);
      if (r.needSlot) return showOnboard('', { code, players: r.players });
      if (S && r.code === store.code) { $('#onboard').classList.add('hidden'); return; }
      delete store.pendingCode;
      history.replaceState(null, '', location.pathname);
      switchCrew(r.code);
    } catch (e) { showOnboard(e.message, null, 'join'); }
  }

  function start() {
    $('#onboard').classList.add('hidden');
    connect();
    chatOn();
    startGeo();
    AU.music.play();
  }

  // tear down whatever crew is on screen
  function unload() {
    es?.close(); es = null;
    chatOff();
    if (route) endRoute();
    closeQuest();
    closeSheet();
    S = null; me = null;
    seenEvents.clear();
    lastBondLevel = null;
    applyState.pushed = false;
    filter = 'open';
    for (const mk of missionMarkers.values()) mk.remove();
    missionMarkers.clear();
    for (const k of Object.keys(playerMarkers)) { playerMarkers[k].remove(); delete playerMarkers[k]; }
  }
  function switchCrew(code) {
    if (S && store.code === code) { $('#onboard').classList.add('hidden'); return; }
    unload();
    store.code = code;
    rememberCrew(code);
    start();
  }
  // leave the crew on screen; hop to another saved crew if there is one
  function leave(msg = '') {
    const code = store.code;
    unload();
    store.crews = store.crews.filter((c) => c.code !== code);
    delete store.code;
    if (msg) store.pendingCode = code;
    persist();
    if (!msg && store.crews.length) return switchCrew(store.crews[0].code);
    AU.music.stop();
    showOnboard(msg);
  }

  // ---------- wire up chrome ----------
  $('#newBtn i').innerHTML = icon('plus');
  $('#locateMe i').innerHTML = icon('locate');
  $('#findPartner i').innerHTML = icon('users');
  const renderMusicFab = () => { const on = AU.music.on; const b = $('#musicFab'); $('i', b).innerHTML = icon(on ? 'music' : 'musicOff'); b.classList.toggle('off', !on); };
  renderMusicFab();
  $('#musicFab').addEventListener('click', () => { AU.music.setOn(!AU.music.on); fx('tap', 'light'); renderMusicFab(); if (sheetKind === 'crew') renderCrew(); });
  $('#newBtn').addEventListener('click', () => {
    if (!S) return;
    fx('drop', 'medium');
    if (window.innerWidth < 900) setSide(false);
    const c = myPos || (map && { lat: map.getCenter().lat, lng: map.getCenter().lng });
    startDraft(c ? { lat: c.lat, lng: c.lng } : null);
  });
  $('#locateMe').addEventListener('click', () => {
    fx('tap', 'light');
    startGeo();
    if (myPos) map.flyTo({ center: [myPos.lng, myPos.lat], zoom: Math.max(map.getZoom(), 15) });
    else toast(geoError || 'Finding you…', geoError ? 'err' : '');
  });
  $('#findPartner').addEventListener('click', () => {
    fx('tap', 'light');
    const p = partner();
    const loc = S?.players[p]?.loc;
    if (loc) map.flyTo({ center: [loc.lng, loc.lat], zoom: Math.max(map.getZoom(), 15) });
    else toast(S?.players[p]?.joined ? `${esc(nameOf(p))} isn’t sharing location right now` : 'Your partner hasn’t joined yet', 'err');
  });
  document.querySelectorAll('.rail button').forEach((b) => b.addEventListener('click', () => {
    const t = b.dataset.tab;
    if (t === 'crew' || t === 'chat') {
      fx(sheetKind === t ? 'close' : 'open', 'light');
      if (sheetKind === t) closeSheet(); else { if (window.innerWidth < 900) sideOpen = false; (t === 'crew' ? openCrew : openChat)(); }
      return;
    }
    fx('tap', 'select');
    if (sheetKind === 'crew' || sheetKind === 'chat') closeSheet();
    setSide(!(sideOpen && filter === t), t);
  }));
  $('#stats').addEventListener('click', () => { fx('open', 'light'); openCrew(); });
  document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (focusId) closeQuest(); else if (sheetKind) closeSheet(); });
  // tick timed missions: refresh countdowns, chime when one unlocks
  let lockedIds = new Set();
  setInterval(() => {
    if (!S) return;
    const now = new Set(S.missions.filter(isLocked).map((m) => m.id));
    for (const id of lockedIds) if (!now.has(id)) {
      const m = S.missions.find((x) => x.id === id);
      if (m && m.status === 'open') { fx('arrive', 'success'); toast(`${icon('lock')}<span>Unlocked: <b>${esc(m.title)}</b></span>`, '', m.id); }
    }
    lockedIds = now;
    renderDropBtn(); checkDrops();
    if (now.size || focusId) { renderMissionMarkers(); if (sideOpen) renderSideList(); }
  }, 15000);
  setInterval(() => { if (S) { renderPlayers(); if (sheetKind === 'crew' && !$('#sheetBody').contains(document.activeElement)) renderCrew(); } }, 30000);

  if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});

  // ---------- boot ----------
  initMap();
  (async () => {
    if (window.DUO_FIREBASE) {
      // backend-firebase.js is a module that loads the Firebase SDK; wait for it (or give up after 15 s)
      const ok = window.DuoBackend || await Promise.race([
        new Promise((r) => window.addEventListener('duo-backend-ready', () => r(true), { once: true })),
        new Promise((r) => setTimeout(() => r(false), 15000)),
      ]);
      if (!ok) return showOnboard('Couldn’t reach the sync service — check your connection and reload.');
      backend = window.DuoBackend;
    }
    const joinParam = new URLSearchParams(location.search).get('join');
    if (store.code && !(joinParam && joinParam.toUpperCase() !== store.code)) start();
    else showOnboard();
  })();
})();
