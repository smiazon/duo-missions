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
    heartFill: '<path fill="currentColor" stroke="none" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
  const hearts = (n) => icon('heartFill').repeat(n);

  const CATS = [
    ['errands', 'Errands'], ['fitness', 'Fitness'], ['driving', 'Driving'], ['shopping', 'Shopping'],
    ['food', 'Food'], ['dates', 'Dates'], ['gifts', 'Gifts'], ['home', 'Home'],
  ];
  const CAT_NAME = Object.fromEntries(CATS);
  const COLOR = { p1: '#f06aaa', p2: '#4cc9f0' };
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
  persist();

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
  const avatar = (slot, cls = '', dot = false) =>
    `<span class="av ${cls}" style="--c:${COLOR[slot]}">${esc(initial(slot))}${dot ? `<i class="dot ${S?.players[slot]?.online ? 'on' : ''}"></i>` : ''}</span>`;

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
      if (!quiet) toast(esc(e.message), 'err');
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
    S = state;
    me = state.you;
    render();
    if (event && !seenEvents.has(event.id)) {
      seenEvents.add(event.id);
      if (event.by !== me) onPartnerEvent(event);
    }
  }

  function onPartnerEvent(ev) {
    if (navigator.vibrate) navigator.vibrate(ev.type === 'complete' ? [60, 40, 120] : 40);
    if (ev.type === 'complete') celebrate(ev.title, ev.by, ev.hearts);
    else toast(`${avatar(ev.by)}<span>${esc(ev.text)}</span>`, '', ev.missionId);
  }

  // ---------- map ----------
  async function initMap() {
    let style;
    try { style = await window.buildGameStyle(); } catch { style = window.DUO_MAP_STYLE_URL; }
    const v = store.view || DEFAULT_VIEW;
    map = new maplibregl.Map({
      container: 'map', style, center: v.c, zoom: v.z, maxPitch: 60,
      attributionControl: { compact: true }, dragRotate: true,
    });
    map.on('click', onMapClick);
    map.on('moveend', () => { store.view = { c: map.getCenter().toArray(), z: map.getZoom() }; persist(); });
    render();
  }

  function onMapClick(e) {
    if (!S) return;
    if (e.originalEvent?.target?.closest?.('.mk')) return;
    if (sheetKind && sheetKind !== 'form') { closeSheet(); return; }
    startDraft({ lat: e.lngLat.lat, lng: e.lngLat.lng });
  }

  function missionEl(m, extra = '') {
    const el = document.createElement('div');
    el.className = 'mk';
    el.innerHTML = `<div class="mission-pin ${extra}"><div class="drop"></div><div class="glyph">${icon(m.category)}</div>${m.hearts ? `<div class="badge">${m.hearts}♥</div>` : ''}</div>`;
    return el;
  }

  function renderMissionMarkers() {
    if (!map || !S) return;
    const want = new Map();
    for (const m of S.missions) if (m.status === 'open' || filter === 'done') want.set(m.id, m);
    for (const [id, mk] of missionMarkers) if (!want.has(id)) { mk.remove(); missionMarkers.delete(id); }
    for (const m of want.values()) {
      const sig = `${m.category}|${m.hearts}|${m.status}|${m.lat}|${m.lng}|${openId === m.id}`;
      const cur = missionMarkers.get(m.id);
      if (cur && cur._sig === sig) continue;
      cur?.remove();
      const el = missionEl(m, `${m.status === 'done' ? 'done' : ''} ${openId === m.id ? 'sel' : ''}`);
      el.addEventListener('click', (ev) => { ev.stopPropagation(); openCard(m.id); });
      const mk = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, 6] }).setLngLat([m.lng, m.lat]).addTo(map);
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
      el.style.setProperty('--c', COLOR[slot]);
      el.classList.toggle('stale', stale);
      el.innerHTML = `<div class="ring"><div class="face">${esc(initial(slot))}</div></div><div class="tagname">${esc(label)}</div>`;
      mk.setLngLat([pos.lng, pos.lat]);
    }
  }

  // ---------- top bar & floating controls ----------
  function renderTop() {
    if (!S) return;
    const open = S.missions.filter((m) => m.status === 'open').length;
    $('#nOpen').textContent = `(${open})`;
    $('#nDone').textContent = `(${S.missions.length - open})`;
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === filter));
    const p = partner();
    $('#crewChip').innerHTML = `<span class="avatars">${avatar(me, '', true)}${avatar(p, '', true)}</span><span class="names">${esc(nameOf(me))} &amp; ${esc(S.players[p].joined ? nameOf(p) : '…')}</span>`;
  }

  function render() {
    if (route) { const rm = routeMission(); if (!rm || rm.status === 'done') endRoute(); }
    renderTop();
    renderMissionMarkers();
    renderPlayers();
    if (sheetKind === 'list') renderList();
    else if (sheetKind === 'card') {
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
  }
  function closeSheet() {
    if (sheetKind === 'form') clearDraft();
    const was = openId;
    sheetKind = null;
    openId = null;
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-open', 'drafting');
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
      if (dy > 80 || Math.abs(dy) < 5) closeSheet();
    });
  })();

  const head = (title, sub) =>
    `<div class="sheet-head"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-close aria-label="Close">${icon('x')}</button></div>`;
  $('#sheetBody').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeSheet(); });

  // ---------- new / edit mission ----------
  function startDraft(at, existing) {
    if (!draft) {
      draft = existing
        ? { id: existing.id, title: existing.title, category: existing.category, hearts: existing.hearts, note: existing.note, address: existing.address, lat: existing.lat, lng: existing.lng }
        : { title: '', category: 'errands', hearts: 1, note: '', address: '', lat: null, lng: null };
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
      draftMarker.on('dragend', () => { const p = draftMarker.getLngLat(); setDraftLocation(p.lat, p.lng); });
    } else draftMarker.setLngLat([lng, lat]);
    updateWhere();
    if (!address) reverseGeocode(lat, lng);
    if (map) {
      const pad = window.innerWidth >= 900 ? { left: 420 } : { bottom: Math.min(sheet.offsetHeight, window.innerHeight * 0.55) };
      map.easeTo({ center: [lng, lat], padding: pad, duration: 500 });
    }
  }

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
        <label class="lbl">How much ${esc(nameOf(me))} will appreciate it</label>
        <div class="hearts-row">
          ${[[1, 'Nice'], [2, 'Sweet'], [3, 'Legendary']].map(([n, w]) => `<button class="heart ${d.hearts === n ? 'on' : ''}" data-h="${n}" aria-label="${n} hearts, ${w}"><span class="hs">${hearts(n)}</span><small>${w}</small></button>`).join('')}
        </div>
        <button class="note-btn ${d.note ? 'hidden' : ''}" id="noteBtn">${icon('plus')} Add a note</button>
        <textarea id="noteIn" class="${d.note ? '' : 'hidden'}" maxlength="280" placeholder="Details, brand, size, the exact flowers…">${esc(d.note)}</textarea>
      </div>
      <div class="form-foot"><button class="cta" id="postBtn">${icon('share')} ${d.id ? 'SAVE MISSION' : 'SHARE MISSION'}</button></div>`;
    updateWhere();
    const body = $('#sheetBody');
    $('#questIn').addEventListener('input', (e) => { draft.title = e.target.value; updatePost(); });
    $('#noteIn').addEventListener('input', (e) => { draft.note = e.target.value; });
    $('#noteBtn').addEventListener('click', (e) => { e.currentTarget.classList.add('hidden'); $('#noteIn').classList.remove('hidden'); $('#noteIn').focus(); });
    body.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      draft.category = b.dataset.cat;
      body.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('on', x === b));
      if (draftMarker) $('.glyph', draftMarker.getElement()).innerHTML = icon(draft.category);
    }));
    body.querySelectorAll('[data-h]').forEach((b) => b.addEventListener('click', () => {
      draft.hearts = Number(b.dataset.h);
      body.querySelectorAll('[data-h]').forEach((x) => x.classList.toggle('on', x === b));
    }));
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
    const mission = { title: d.title, category: d.category, hearts: d.hearts, note: d.note, address: d.address, lat: d.lat, lng: d.lng };
    $('#postBtn').disabled = true;
    const ok = await op(d.id ? { type: 'updateMission', id: d.id, mission } : { type: 'addMission', mission });
    if (!ok) { updatePost(); return; }
    toast(d.id ? 'Mission updated' : `Mission sent to ${esc(nameOf(partner()))}`);
    closeSheet();
  }

  // ---------- mission card ----------
  function openCard(id) {
    if (sheetKind === 'form') clearDraft();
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
      ${head(done ? 'MISSION LOG' : 'MISSION', '')}
      <div class="card">
        <div class="eyebrow ${done ? 'done' : ''}">${done ? 'Mission complete' : 'Active mission'} · ${CAT_NAME[m.category]}</div>
        <div class="card-title">${avatar(m.createdBy, 'lg')}<h3>${esc(m.title)}</h3></div>
        <div class="appreciate"><span class="hs">${hearts(m.hearts)}</span><span><b>${esc(nameOf(m.createdBy))}</b> will appreciate this</span></div>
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
        : `<button class="cta" id="cDone">${icon('check')} MISSION COMPLETE</button>`}`;
    $('#cNav').addEventListener('click', () => startRoute(m));
    $('#cEdit').addEventListener('click', () => { closeSheet(); startDraft({ lat: m.lat, lng: m.lng, address: m.address }, m); });
    $('#cDel').addEventListener('click', async (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) { b.dataset.sure = 1; b.innerHTML = 'Sure?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.innerHTML = `${icon('trash')} Delete`; } }, 2500); return; }
      if (await op({ type: 'deleteMission', id: m.id })) { toast('Mission removed'); closeSheet(); }
    });
    $('#cReopen')?.addEventListener('click', () => op({ type: 'reopenMission', id: m.id }));
    $('#cDone')?.addEventListener('click', async () => {
      if (await op({ type: 'completeMission', id: m.id })) { celebrate(m.title, me, m.hearts); closeSheet(); }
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
      if (navigator.vibrate) navigator.vibrate([80, 60, 80]);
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
    $('#rhEnd').addEventListener('click', endRoute);
    $('#rhOpen').addEventListener('click', () => openCard(m.id));
    $('#rhFit')?.addEventListener('click', fitRoute);
    $('#rhDone')?.addEventListener('click', async () => {
      if (await op({ type: 'completeMission', id: m.id })) { celebrate(m.title, me, m.hearts); endRoute(); }
    });
    el.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      if (route.mode === b.dataset.mode) return;
      route.mode = store.routeMode = b.dataset.mode;
      persist();
      fetchRoute(true);
    }));
  }

  // ---------- mission list ----------
  function openList(which) {
    filter = which;
    renderTop();
    renderMissionMarkers();
    if (sheetKind === 'form') clearDraft();
    openId = null;
    showSheet('list');
    renderList();
  }

  function renderList() {
    const done = filter === 'done';
    let items = S.missions.filter((m) => (done ? m.status === 'done' : m.status === 'open'));
    if (done) items.sort((a, b) => b.doneAt - a.doneAt);
    else if (myPos) items.sort((a, b) => distM(myPos, a) - distM(myPos, b));
    else items.sort((a, b) => b.createdAt - a.createdAt);
    $('#sheetBody').innerHTML = `
      ${head(done ? 'COMPLETED' : 'ACTIVE MISSIONS', done ? `${items.length} done together` : 'Closest first')}
      <div class="list">${items.map((m) => `
        <button class="item ${done ? 'done' : ''}" data-id="${m.id}">
          <span class="cat-ic">${icon(done ? 'check' : m.category)}</span>
          <span><div class="t">${esc(m.title)}</div><div class="s">${done ? `${esc(nameOf(m.doneBy))} · ${ago(m.doneAt)}` : `For ${esc(nameOf(m.createdBy))} · ${esc(m.address || '')}`}</div></span>
          <span class="r"><span>${hearts(m.hearts)}</span>${!done && myPos ? `<span class="d">${distTo(m)}</span>` : ''}</span>
        </button>`).join('') || `<div class="empty"><b>${done ? 'NOTHING YET' : 'ALL CLEAR'}</b>${done ? 'Finished missions land here.' : 'Tap the map to drop a pin and post a mission.'}</div>`}
      </div>`;
    $('#sheetBody').querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => openCard(b.dataset.id)));
  }

  // ---------- crew ----------
  function openCrew() {
    if (sheetKind === 'form') clearDraft();
    openId = null;
    showSheet('crew');
    renderCrew();
  }

  function score(slot) {
    return S.missions.filter((m) => m.status === 'done' && m.doneBy === slot).reduce((a, m) => a + m.hearts, 0);
  }

  function renderCrew() {
    const p = partner();
    const pj = S.players[p].joined;
    const row = (slot) => {
      const pl = S.players[slot];
      const isMe = slot === me;
      const loc = pl.loc;
      const status = !pl.joined ? 'Hasn’t joined yet'
        : `${pl.online ? 'Online' : 'Offline'}${loc ? ` · seen ${ago(loc.t)}` : isMe ? '' : ' · location hidden'}${!isMe && loc && myPos ? ` · ${fmtDist(distM(myPos, loc))} away` : ''}`;
      return `<div class="player-row">
        ${avatar(slot, 'lg', true)}
        <div class="info">
          <div class="field"><input data-name="${slot}" maxlength="24" value="${esc(pl.joined ? pl.name : '')}" placeholder="${slot === 'p1' ? 'Player 1' : 'Player 2'} name" /></div>
          <div class="sub">${isMe ? '<span class="tag">YOU</span>' : ''}<span>${esc(status)}</span></div>
        </div>
        <div class="score">${score(slot)}<small>HEARTS</small></div>
      </div>`;
    };
    const link = `${location.origin}${location.pathname}?join=${S.code}`;
    $('#sheetBody').innerHTML = `
      ${head('YOUR CREW', 'Either of you can rename either player')}
      <div class="panel">${row(me)}${row(p)}</div>
      <div class="panel">
        <label class="lbl">Crew code</label>
        <div class="code">${esc(S.code)}</div>
        ${pj ? '' : `<p class="waiting">Waiting for your partner — send them the invite.</p>`}
        <div class="row">
          <button class="btn" id="shareInv">${icon('share')} Share invite</button>
          <button class="btn ghost" id="copyInv">Copy link</button>
        </div>
      </div>
      <div class="panel switch">
        <div><b>Share my live location</b><p>${geoError ? esc(geoError) : `${esc(nameOf(p))} sees you on the map while the app is open.`}</p></div>
        <button class="toggle ${store.shareLoc ? 'on' : ''}" id="locTog" aria-label="Share location"></button>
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
    $('#shareInv').addEventListener('click', async () => {
      const text = `Join my Duo Missions crew — code ${S.code}`;
      if (navigator.share) { try { await navigator.share({ title: 'Duo Missions', text, url: link }); } catch {} }
      else copy(link);
    });
    $('#copyInv').addEventListener('click', () => copy(link));
    $('#locTog').addEventListener('click', (e) => {
      store.shareLoc = !store.shareLoc; persist();
      e.currentTarget.classList.toggle('on', store.shareLoc);
      if (store.shareLoc) { startGeo(); sendLoc(true); } else op({ type: 'loc', off: true }, { quiet: true });
    });
    $('#leave').addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Tap again to leave — rejoin anytime with ${S.code}`; return; }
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
    if (missionId) el.addEventListener('click', () => { if (S.missions.some((m) => m.id === missionId)) openCard(missionId); });
    $('#toasts').prepend(el);
    while ($('#toasts').children.length > 3) $('#toasts').lastChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 350); }, 3800);
  }

  function celebrate(title, by, n) {
    const c = $('#celebrate');
    c.innerHTML = `<div class="cel"><div class="big">MISSION<br>COMPLETE</div><div class="what">${esc(title)}</div><div class="rew">${hearts(n)} +${n} FOR ${esc(nameOf(by).toUpperCase())}</div></div>`;
    c.classList.remove('hidden', 'out');
    for (let i = 0; i < 14; i++) {
      const h = document.createElement('div');
      h.className = 'floatheart';
      h.innerHTML = icon('heartFill');
      h.style.left = `${10 + Math.random() * 80}vw`;
      h.style.top = `${60 + Math.random() * 30}vh`;
      h.style.animationDelay = `${Math.random() * 0.6}s`;
      c.appendChild(h);
    }
    clearTimeout(celebrate.t);
    celebrate.t = setTimeout(() => { c.classList.add('out'); setTimeout(() => c.classList.add('hidden'), 400); }, 2800);
  }

  // ---------- onboarding ----------
  function showOnboard(err = '', pick = null) {
    const params = new URLSearchParams(location.search);
    const joinCode = (params.get('join') || store.pendingCode || '').toUpperCase();
    const ob = $('#onboard');
    ob.classList.remove('hidden');
    if (pick) {
      ob.innerHTML = `<div class="inner">
        <div class="logo">WHO<small>ARE YOU?</small></div>
        <p class="tagline">Both players are already set up. Pick yourself to connect this phone.</p>
        <div class="who">
          ${['p1', 'p2'].map((s) => `<button data-slot="${s}"><span class="av lg" style="--c:${COLOR[s]}">${esc((pick.players[s][0] || '?').toUpperCase())}</span>${esc(pick.players[s])}</button>`).join('')}
        </div>
        <button class="btn ghost" style="width:100%;margin-top:14px" id="back">Back</button></div>`;
      ob.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => doJoin(pick.code, '', b.dataset.slot)));
      $('#back').addEventListener('click', () => showOnboard());
      return;
    }
    ob.innerHTML = `<div class="inner">
      <div class="logo">DUO<small>MISSIONS</small></div>
      <p class="tagline">Drop pins, post quests, watch each other on the map. Two phones, one live game.</p>
      ${err ? `<p class="err-msg">${esc(err)}</p>` : ''}
      <div class="panel" id="joinPanel">
        <h3>JOIN YOUR PARTNER</h3>
        <div class="field code-in"><input id="jCode" maxlength="6" placeholder="CODE" value="${esc(joinCode)}" autocapitalize="characters" autocomplete="off" /></div>
        <div class="field"><input id="jName" maxlength="24" placeholder="Your name" autocomplete="given-name" /></div>
        <button class="cta" id="jBtn">JOIN CREW</button>
      </div>
      <div class="or">— OR —</div>
      <div class="panel">
        <h3>START A NEW CREW</h3>
        <div class="field"><input id="cName" maxlength="24" placeholder="Your name" autocomplete="given-name" /></div>
        <button class="cta soft" id="cBtn">CREATE CREW</button>
      </div></div>`;
    if (joinCode) $('#jName').focus();
    $('#jBtn').addEventListener('click', () => doJoin($('#jCode').value.trim().toUpperCase(), $('#jName').value.trim()));
    $('#cBtn').addEventListener('click', async () => {
      const name = $('#cName').value.trim();
      if (!name) return $('#cName').focus();
      try {
        const r = await backend.createCrew(name, store.device);
        store.code = r.code; persist();
        start();
        setTimeout(openCrew, 400);
      } catch (e) { showOnboard(e.message); }
    });
  }

  async function doJoin(code, name, slot) {
    if (!/^[A-Z0-9]{6}$/.test(code)) return showOnboard('Crew codes are 6 letters/numbers.');
    try {
      const r = await backend.joinCrew(code, name, store.device, slot);
      if (r.needSlot) return showOnboard('', { code, players: r.players });
      store.code = r.code; delete store.pendingCode; persist();
      history.replaceState(null, '', location.pathname);
      start();
    } catch (e) { showOnboard(e.message); }
  }

  function start() {
    $('#onboard').classList.add('hidden');
    connect();
    startGeo();
  }

  function leave(msg = '') {
    es?.close(); es = null;
    const code = store.code;
    delete store.code; persist();
    if (msg) store.pendingCode = code;
    S = null; me = null;
    closeSheet();
    for (const mk of missionMarkers.values()) mk.remove();
    missionMarkers.clear();
    for (const k of Object.keys(playerMarkers)) { playerMarkers[k].remove(); delete playerMarkers[k]; }
    showOnboard(msg);
  }

  // ---------- wire up chrome ----------
  $('#newBtn').innerHTML = `${icon('plus')} NEW MISSION`;
  $('#locateMe').innerHTML = icon('locate');
  $('#findPartner').innerHTML = icon('users');
  $('#newBtn').addEventListener('click', () => {
    if (!S) return;
    const c = myPos || (map && { lat: map.getCenter().lat, lng: map.getCenter().lng });
    startDraft(c ? { lat: c.lat, lng: c.lng } : null);
  });
  $('#locateMe').addEventListener('click', () => {
    startGeo();
    if (myPos) map.flyTo({ center: [myPos.lng, myPos.lat], zoom: Math.max(map.getZoom(), 15) });
    else toast(geoError || 'Finding you…', geoError ? 'err' : '');
  });
  $('#findPartner').addEventListener('click', () => {
    const p = partner();
    const loc = S?.players[p]?.loc;
    if (loc) map.flyTo({ center: [loc.lng, loc.lat], zoom: Math.max(map.getZoom(), 15) });
    else toast(S?.players[p]?.joined ? `${esc(nameOf(p))} isn’t sharing location right now` : 'Your partner hasn’t joined yet', 'err');
  });
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => openList(b.dataset.tab)));
  $('#crewChip').addEventListener('click', () => (sheetKind === 'crew' ? closeSheet() : openCrew()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetKind) closeSheet(); });
  setInterval(() => { if (S) { renderPlayers(); if (sheetKind === 'crew' && !$('#sheetBody').contains(document.activeElement)) renderCrew(); } }, 30000);

  if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});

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
