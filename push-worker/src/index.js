// Duo Missions push worker (Cloudflare Workers, free tier).
// The app pings POST /notify {code} after it writes an event. This reads that crew's latest event
// from Firebase and, if the partner doesn't have the app on screen, sends them a Web Push.
// The message text always comes from the database, never from the request.
const enc = (s) => new TextEncoder().encode(s);
const b64e = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4)), (c) => c.charCodeAt(0));
const concat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };

async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}

// RFC 8291 (aes128gcm) payload encryption
export async function encryptPayload(sub, payload) {
  const uaPub = b64d(sub.p256dh), auth = b64d(sub.auth);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(auth, secret, concat(enc('WebPush: info\0'), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(enc(payload), new Uint8Array([2]))));
  const head = new Uint8Array(21 + asPub.length);
  head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = asPub.length; head.set(asPub, 21);
  return concat(head, ct);
}

export async function vapidHeader(endpoint, env) {
  const h = b64e(enc(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const p = b64e(enc(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.VAPID_SUBJECT })));
  const key = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_PRIVATE_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc(`${h}.${p}`));
  return `vapid t=${h}.${p}.${b64e(sig)}, k=${env.VAPID_PUBLIC}`;
}

export async function sendPush(sub, payload, env) {
  return fetch(sub.endpoint, {
    method: 'POST',
    headers: { Authorization: await vapidHeader(sub.endpoint, env), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'high' },
    body: await encryptPayload(sub, payload),
  });
}

const TITLES = { add: 'New quest', complete: 'Mission complete ♥', join: 'Your crew is complete', reopen: 'Mission reopened', chat: 'New message', remind: '🔔 Reminder', drop: '🔒 Daily Drop', dropOpen: 'Daily Drop unlocked', dropGift: '🎁 Daily Drop unlocked' };

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = origin === 'https://smiazon.github.io' || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const cors = { 'Access-Control-Allow-Origin': allowed ? origin : 'https://smiazon.github.io', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' };
    const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || new URL(req.url).pathname !== '/notify') return json({ ok: true, service: 'duo-push' });

    const { code } = await req.json().catch(() => ({}));
    if (!/^[A-Z0-9]{6}$/.test(code || '')) return json({ error: 'bad code' }, 400);
    const base = `${env.FIREBASE_DB}/crews/${code}`;
    const get = (path, qs = '') => fetch(`${base}/${path}.json${qs}`).then((r) => (r.ok ? r.json() : null));

    const evs = await get('events', '?orderBy=%22%24key%22&limitToLast=1');
    const [evId, ev] = Object.entries(evs || {})[0] || [];
    if (!ev || Math.abs(Date.now() - ev.at) > 60_000) return json({ sent: 0, why: 'no recent event' });
    const to = ev.by === 'p1' ? 'p2' : 'p1';
    const [online, subs] = await Promise.all([get(`online/${to}`), get(`push/${to}`)]);
    if (online && Object.keys(online).length) return json({ sent: 0, why: 'partner has the app open' });
    if (!subs) return json({ sent: 0, why: 'no subscriptions' });

    const payload = JSON.stringify({
      title: ev.kind === 'ping' ? '♥ Ping' : TITLES[ev.type] || 'Duo Missions',
      body: ev.text || '',
      tag: `duo-${evId}`,
      url: './',
      kind: ev.type,
    });
    let sent = 0;
    await Promise.all(Object.entries(subs).map(async ([device, sub]) => {
      try {
        const r = await sendPush(sub, payload, env);
        if (r.ok) sent++;
        else if (r.status === 404 || r.status === 410) await fetch(`${base}/push/${to}/${device}.json`, { method: 'DELETE' });
      } catch { /* one bad endpoint shouldn't stop the other */ }
    }));
    return json({ sent });
  },
};
