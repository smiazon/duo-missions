const good = (r) => r && r.ok && r.headers.get('content-length') !== '0';
// Network-first app shell so updates land immediately; cached copy if offline.
const CACHE = 'duo-v14';
const SHELL = ['./', 'index.html', 'styles.css?v=14', 'app.js?v=14', 'map-style.js?v=14', 'audio.js?v=14', 'firebase-config.js?v=14', 'backend-firebase.js?v=14', 'manifest.webmanifest', 'icons/icon.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((f) => fetch(f, { cache: 'reload' }).then((r) => good(r) && c.put(f, r)).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || u.pathname.includes('/music/')) return;
  const cached = () => caches.match(e.request).then((r) => r || caches.match('./'));
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => {
    // Never keep (or show) a blank/failed copy: fall back to the last good one.
    if (!good(r)) return caches.match(e.request).then((c) => c || r);
    const copy = r.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return r;
  }).catch(cached));
});

// Notifications from the push worker while the app is closed.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Duo Missions', {
    body: d.body || '', tag: d.tag || 'duo', renotify: true,
    // reminders buzz differently (Android; iPhone uses its standard sound)
    vibrate: d.kind === 'remind' ? [300, 120, 300, 120, 600] : [120, 60, 120],
    requireInteraction: d.kind === 'remind',
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: d.url || './' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) if ('focus' in w) return w.focus();
    return self.clients.openWindow(new URL(e.notification.data?.url || './', self.registration.scope).href);
  })());
});
