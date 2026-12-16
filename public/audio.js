/* v2 */
/* Duo Missions — sound effects, haptics and map music. Everything is synthesized here
   (no audio files shipped), except an optional song each player picks from their own phone,
   which is kept on that phone only (IndexedDB) and never uploaded. */
(() => {
  'use strict';
  const LS = 'duo.audio.v1';
  const prefs = Object.assign({ music: true, sfx: true }, (() => { try { return JSON.parse(localStorage.getItem(LS)); } catch { return null; } })());
  const save = () => localStorage.setItem(LS, JSON.stringify(prefs));

  let ctx = null, master, musicBus, sfxBus;
  function ac() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(master);
    return ctx;
  }
  const midi = (m) => 440 * 2 ** ((m - 69) / 12);

  // ---------- haptics ----------
  // Android: Vibration API. iPhone (iOS 18+): toggling a hidden <input switch> gives a system haptic tick.
  let hapticLabel = null;
  function iosTick() {
    if (!hapticLabel) {
      const i = document.createElement('input');
      i.type = 'checkbox'; i.setAttribute('switch', ''); i.id = 'duo-haptic'; i.tabIndex = -1;
      i.style.cssText = 'position:fixed;opacity:0;pointer-events:none;width:0;height:0';
      hapticLabel = document.createElement('label');
      hapticLabel.htmlFor = 'duo-haptic'; hapticLabel.style.display = 'none';
      document.body.append(i, hapticLabel);
    }
    hapticLabel.click();
  }
  const PATTERNS = { light: 6, select: 8, medium: 14, heavy: [18, 40, 24], success: [14, 50, 24], complete: [18, 90, 36], error: [40, 40, 40], notify: [20, 60, 20], remind: [30, 80, 30, 80, 60] };
  function haptic(kind = 'light') {
    const p = PATTERNS[kind] ?? 10;
    if (navigator.vibrate) { try { navigator.vibrate(p); return; } catch { /* fall through */ } }
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) { try { iosTick(); } catch { /* not in a gesture */ } }
  }

  // ---------- sound effects ----------
  function tone(f, t, dur, { type = 'sine', gain = 0.2, attack = 0.004, to = null, q = null, cut = null, bus = sfxBus } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (cut) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cut; if (q) fl.Q.value = q; o.connect(fl); node = fl; }
    node.connect(g); g.connect(bus);
    o.start(t); o.stop(t + dur + 0.05);
  }
  // Soft, warm sounds: sine "glass" plucks with a gentle low-pass and a small room reverb.
  let room = null;
  function roomBus() {
    if (room) return room;
    const len = Math.floor(ctx.sampleRate * 1.6), buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
    const conv = ctx.createConvolver(); conv.buffer = buf;
    const wet = ctx.createGain(); wet.gain.value = 0.35;
    conv.connect(wet); wet.connect(sfxBus);
    room = conv;
    return room;
  }
  function pluck(f, t, { gain = 0.08, dur = 0.6, attack = 0.008, glide = null, cut = 2400 } = {}) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(), fl = ctx.createBiquadFilter();
    o.type = 'sine'; o2.type = 'sine';
    o.frequency.setValueAtTime(f, t); o2.frequency.setValueAtTime(f * 2, t);
    if (glide) { o.frequency.exponentialRampToValueAtTime(glide, t + dur * 0.6); o2.frequency.exponentialRampToValueAtTime(glide * 2, t + dur * 0.6); }
    g2.gain.value = 0.18; // a faint octave gives it a glassy edge
    fl.type = 'lowpass'; fl.frequency.value = cut;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(fl);
    fl.connect(sfxBus); fl.connect(roomBus());
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  const SFX = {
    tap(t) { pluck(1046, t, { gain: 0.035, dur: 0.18, cut: 3200 }); },
    select(t) { pluck(784, t, { gain: 0.045, dur: 0.35 }); },
    open(t) { pluck(587, t, { gain: 0.04, dur: 0.4, cut: 1800 }); pluck(880, t + 0.05, { gain: 0.03, dur: 0.45, cut: 1800 }); },
    close(t) { pluck(659, t, { gain: 0.035, dur: 0.35, cut: 1600 }); pluck(494, t + 0.05, { gain: 0.03, dur: 0.4, cut: 1600 }); },
    drop(t) { pluck(392, t, { gain: 0.08, dur: 0.5, glide: 330, cut: 1200 }); },
    post(t) { [587, 740, 880].forEach((f, i) => pluck(f, t + i * 0.09, { gain: 0.05, dur: 0.8 })); },
    notify(t) { pluck(880, t, { gain: 0.05, dur: 1 }); pluck(1109, t + 0.16, { gain: 0.045, dur: 1.2 }); },
    // reminder: its own sound — a soft two-tone "knock knock" then a high bell, so it never sounds like a normal alert
    remind(t) {
      pluck(523, t, { gain: 0.07, dur: 0.22, cut: 1400 }); pluck(523, t + 0.2, { gain: 0.07, dur: 0.22, cut: 1400 });
      pluck(1568, t + 0.48, { gain: 0.04, dur: 1.4, cut: 4200 }); pluck(1175, t + 0.6, { gain: 0.035, dur: 1.6, cut: 3000 });
    },
    // Daily Drop reveal: a slow shimmer that opens up
    reveal(t) {
      [660, 880, 1109, 1319, 1760].forEach((f, i) => pluck(f, t + i * 0.09, { gain: 0.035, dur: 1.4, cut: 4200 }));
      [220, 330].forEach((f) => pluck(f, t, { gain: 0.04, dur: 2.2, attack: 0.25, cut: 800 }));
    },
    error(t) { pluck(330, t, { gain: 0.05, dur: 0.4, cut: 900 }); pluck(311, t + 0.12, { gain: 0.045, dur: 0.5, cut: 900 }); },
    route(t) { pluck(659, t, { gain: 0.045, dur: 0.6 }); pluck(988, t + 0.12, { gain: 0.04, dur: 0.9 }); },
    arrive(t) { [523, 659, 784, 1047].forEach((f, i) => pluck(f, t + i * 0.11, { gain: 0.045, dur: 1.2 })); },
    complete(t) {
      // a soft original "job done" bloom: slow arpeggio over a warm low chord
      [392, 494, 587, 740, 988].forEach((f, i) => pluck(f, t + i * 0.13, { gain: 0.045, dur: 1.6 }));
      [196, 294, 370].forEach((f) => pluck(f, t + 0.05, { gain: 0.04, dur: 2.4, attack: 0.3, cut: 900 }));
    },
  };
  function sfx(name) {
    if (!prefs.sfx || !ac() || !SFX[name]) return;
    if (ctx.state === 'suspended') ctx.resume();
    SFX[name](ctx.currentTime + 0.01);
  }

  // ---------- music ----------
  // Built-in: an original slow synthwave loop ("Night Drive"), generated live.
  const PROG = [ // [pad voicing], bass root — Am · F · C · G
    [[57, 60, 64], 45], [[57, 60, 65], 41], [[55, 60, 64], 48], [[55, 59, 62], 43],
  ];
  const BPM = 88, STEP = 60 / BPM / 2; // eighth notes
  let seqTimer = null, nextT = 0, step = 0, delay = null;
  function synthBus() {
    if (delay) return delay;
    delay = ctx.createDelay(1); delay.delayTime.value = STEP * 3;
    const fb = ctx.createGain(); fb.gain.value = 0.35;
    const wet = ctx.createGain(); wet.gain.value = 0.5;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(musicBus);
    return delay;
  }
  function scheduleStep(t, s) {
    const bar = Math.floor(s / 8) % PROG.length, beat = s % 8;
    const [chord, root] = PROG[bar];
    if (beat === 0) {
      for (const m of chord) for (const det of [-6, 6]) {
        const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = 'sawtooth'; o.frequency.value = midi(m); o.detune.value = det;
        f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1100, t + STEP * 4); f.frequency.linearRampToValueAtTime(600, t + STEP * 8);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.022, t + 0.6); g.gain.setValueAtTime(0.022, t + STEP * 7); g.gain.linearRampToValueAtTime(0.0001, t + STEP * 8 + 0.4);
        o.connect(f); f.connect(g); g.connect(musicBus); o.start(t); o.stop(t + STEP * 8 + 0.5);
      }
    }
    if (beat % 2 === 0) tone(midi(root - 12), t, STEP * 1.8, { type: 'sine', gain: beat === 0 ? 0.16 : 0.1, attack: 0.01, bus: musicBus });
    if (beat === 0 || beat === 4) tone(140, t, 0.22, { type: 'sine', gain: 0.16, to: 42, bus: musicBus });
    const arp = [0, 1, 2, 1, 0, 2, 1, 2][beat];
    tone(midi(chord[arp] + 12), t, STEP * 0.9, { type: 'triangle', gain: 0.03, attack: 0.005, bus: synthBus() });
    if (beat === 6 && bar % 2 === 1) tone(midi(chord[2] + 24), t, STEP * 2, { type: 'sine', gain: 0.018, bus: synthBus() });
  }
  function startBuiltIn() {
    if (seqTimer) return;
    nextT = ctx.currentTime + 0.1;
    seqTimer = setInterval(() => {
      while (nextT < ctx.currentTime + 0.25) { scheduleStep(nextT, step++); nextT += STEP; }
    }, 50);
  }
  function stopBuiltIn() { clearInterval(seqTimer); seqTimer = null; }

  // Custom song: picked by the player, stored on this device only.
  const DB = 'duo-audio', STORE = 'files';
  const idb = () => new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  async function idbDo(mode, fn) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE, mode); const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => res(req?.result); tx.onerror = () => rej(tx.error);
    });
  }
  const DEFAULT_SONG = 'music/map.m4a'; // the crew's map soundtrack (royalty-free)
  let defaultFailed = false;
  let song = null; // { name, url } — a player's own pick overrides the default
  let audioEl = null, audioSrc = null;
  async function loadSong() {
    try {
      const rec = await idbDo('readonly', (s) => s.get('song'));
      if (rec?.blob) song = { name: rec.name, url: URL.createObjectURL(rec.blob) };
    } catch { /* private mode etc. */ }
  }
  const songLoaded = loadSong();
  function ensureAudioEl() {
    if (!audioEl) {
      audioEl = new Audio(); audioEl.loop = true; audioEl.preload = 'none'; audioEl.playsInline = true;
      audioEl.addEventListener('error', () => { if (!song && !defaultFailed) { defaultFailed = true; playing = false; sync(); } });
      audioEl.setAttribute('playsinline', '');
    }
    if (ac() && !audioSrc) { audioSrc = ctx.createMediaElementSource(audioEl); audioSrc.connect(musicBus); }
    const want = song ? song.url : new URL(DEFAULT_SONG, location.href).href;
    if (audioEl.src !== want) audioEl.src = want;
    return audioEl;
  }

  let want = false, ducked = false, playing = false;
  const LEVEL = 0.32, DUCK = 0.08;
  function applyLevel() {
    if (!ctx) return;
    const v = !playing ? 0 : ducked ? DUCK : LEVEL;
    musicBus.gain.cancelScheduledValues(ctx.currentTime);
    musicBus.gain.setTargetAtTime(v, ctx.currentTime, 0.35);
  }
  async function sync() {
    await songLoaded;
    const should = want && prefs.music && document.visibilityState === 'visible' && ctx && ctx.state === 'running';
    if (should && !playing) {
      playing = true;
      if (song || !defaultFailed) { stopBuiltIn(); ensureAudioEl().play().catch(() => { playing = false; }); }
      else startBuiltIn();
      applyLevel();
    } else if (!should && playing) {
      playing = false; applyLevel();
      setTimeout(() => { if (!playing) { stopBuiltIn(); audioEl?.pause(); } }, 900);
    }
  }

  // Browsers only allow audio after a tap: unlock on the first one.
  function unlock() {
    if (!ac()) return;
    if (ctx.state !== 'running') ctx.resume().then(sync).catch(() => {});
    else sync();
  }
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ctx?.state === 'suspended') ctx.resume().catch(() => {}); sync(); });

  window.DuoAudio = {
    sfx, haptic,
    fx(name, hap) { sfx(name); if (hap !== null) haptic(hap || 'light'); },
    get sfxOn() { return prefs.sfx; },
    setSfx(on) { prefs.sfx = !!on; save(); },
    music: {
      get on() { return prefs.music; },
      setOn(on) { prefs.music = !!on; save(); sync(); },
      play() { want = true; sync(); },       // the map is on screen
      stop() { want = false; sync(); },
      duck(d) { ducked = !!d; applyLevel(); }, // a sheet is covering the map
      get songName() { return song?.name || null; },
      async setSong(file) {
        if (!file) return;
        await idbDo('readwrite', (s) => s.put({ name: file.name.replace(/\.[^.]+$/, ''), blob: file }, 'song'));
        if (song?.url) URL.revokeObjectURL(song.url);
        song = { name: file.name.replace(/\.[^.]+$/, ''), url: URL.createObjectURL(file) };
        const was = playing; playing = false; stopBuiltIn(); audioEl?.pause();
        if (was || want) sync();
      },
      async clearSong() {
        await idbDo('readwrite', (s) => s.delete('song'));
        if (song?.url) URL.revokeObjectURL(song.url);
        song = null; audioEl?.pause();
        const was = playing; playing = false; if (was || want) sync();
      },
    },
  };
})();
