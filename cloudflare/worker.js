// Autohändler – Push-Benachrichtigungen (Cloudflare Worker)
// Braucht: KV-Namespace mit dem Binding-Namen PUSH und einen Cron-Trigger "* * * * *".
// Wird das GitHub-Repository direkt bei Cloudflare veröffentlicht, richtet wrangler.jsonc im Hauptordner das automatisch ein.
// Die VAPID-Schlüssel erzeugt der Worker beim ersten Aufruf selbst und legt sie im KV ab – kein Geheimnis zum Kopieren.
// Optional: Variable SUBJECT (z. B. "mailto:du@example.de"), sonst wird die GitHub-Seite verwendet.

const enc = new TextEncoder();
const b64u = buf => { const a = new Uint8Array(buf); let s = ''; for (const x of a) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const ub64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s); return Uint8Array.from(b, c => c.charCodeAt(0)); };
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });
const MAX_EVENTS = 40, MAX_AHEAD = 30 * 24 * 3600e3;

async function vapidKeys(env) {
  let k = await env.PUSH.get('vapid', { type: 'json' });
  if (!k) {
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    k = { priv: await crypto.subtle.exportKey('jwk', kp.privateKey), pub: b64u(await crypto.subtle.exportKey('raw', kp.publicKey)) };
    await env.PUSH.put('vapid', JSON.stringify(k));
  }
  return k;
}

async function vapidHeader(endpoint, k, subject) {
  const h = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const p = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject })));
  const key = await crypto.subtle.importKey('jwk', k.priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(h + '.' + p));
  return `vapid t=${h}.${p}.${b64u(sig)}, k=${k.pub}`;
}

async function hkdf(salt, ikm, info, len) {
  const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, len * 8));
}

// RFC 8291 (aes128gcm)
async function encryptPayload(sub, text) {
  const ua = ub64(sub.keys.p256dh), auth = ub64(sub.keys.auth);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(auth, shared, cat(enc.encode('WebPush: info\0'), ua, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(enc.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([asPub.length]), asPub, ct);
}

async function sendPush(env, sub, msg) {
  const k = await vapidKeys(env);
  const body = await encryptPayload(sub, JSON.stringify(msg));
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      Authorization: await vapidHeader(sub.endpoint, k, env.SUBJECT || 'https://github.com/dokangok-lab/Car-Dealer-Mobile'),
      TTL: '86400', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Urgency: 'high',
    },
    body,
  });
  return r.status;
}

const idOf = async endpoint => [...new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(endpoint)))].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
const validSub = s => s && typeof s.endpoint === 'string' && /^https:\/\//.test(s.endpoint) && s.keys && s.keys.p256dh && s.keys.auth;
const clean = (events, now) => (Array.isArray(events) ? events : [])
  .filter(e => e && typeof e.at === 'number' && e.at > now - 60e3 && e.at < now + MAX_AHEAD)
  .map(e => ({ at: e.at, title: String(e.title || 'Autohändler').slice(0, 80), body: String(e.body || '').slice(0, 200), tag: String(e.tag || '').slice(0, 40) }))
  .sort((a, b) => a.at - b.at).slice(0, MAX_EVENTS);

async function readIdx(env) { return (await env.PUSH.get('idx', { type: 'json' })) || {}; }

async function save(env, id, rec) {
  const idx = await readIdx(env);
  if (rec) { await env.PUSH.put('s:' + id, JSON.stringify(rec)); idx[id] = rec.ev.length ? rec.ev[0].at : 0; }
  else { await env.PUSH.delete('s:' + id); delete idx[id]; }
  await env.PUSH.put('idx', JSON.stringify(idx));
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url), now = Date.now();
    try {
      if (req.method === 'GET' && url.pathname === '/key') return json({ key: (await vapidKeys(env)).pub });
      const api = ['/key', '/sub', '/test', '/off'].includes(url.pathname);
      // Läuft der Worker zusammen mit dem Spiel (Deploy aus dem GitHub-Repository): alles andere sind Spieldateien
      if (!api && env.ASSETS) return env.ASSETS.fetch(req);
      if (req.method === 'GET' && url.pathname === '/') return json({ ok: true, app: 'Autohändler-Push' });
      if (req.method !== 'POST') return json({ error: 'not found' }, 404);
      const data = JSON.parse(await req.text() || '{}');
      if (!validSub(data.sub)) return json({ error: 'subscription fehlt' }, 400);
      const id = await idOf(data.sub.endpoint);
      if (url.pathname === '/sub') {
        const ev = clean(data.events, now);
        const old = await env.PUSH.get('s:' + id, { type: 'json' });
        // Nur schreiben, wenn sich etwas geändert hat (spart KV-Schreibzugriffe)
        if (!old || JSON.stringify(old.ev) !== JSON.stringify(ev)) await save(env, id, { sub: data.sub, ev });
        return json({ ok: true, n: ev.length });
      }
      if (url.pathname === '/test') {
        const st = await sendPush(env, data.sub, { title: '🔔 Autohändler', body: 'Benachrichtigungen funktionieren ✓', tag: 'test' });
        return json({ ok: st >= 200 && st < 300, status: st }, st >= 200 && st < 300 ? 200 : 502);
      }
      if (url.pathname === '/off') { await save(env, id, null); return json({ ok: true }); }
      return json({ error: 'not found' }, 404);
    } catch (e) { return json({ error: String(e && e.message || e) }, 500); }
  },

  async scheduled(event, env, ctx) {
    const now = Date.now(), idx = await readIdx(env);
    const due = Object.entries(idx).filter(([, at]) => at && at <= now).map(([id]) => id);
    for (const id of due) {
      const rec = await env.PUSH.get('s:' + id, { type: 'json' });
      if (!rec) { await save(env, id, null); continue; }
      const now2 = Date.now(), d = rec.ev.filter(e => e.at <= now2), rest = rec.ev.filter(e => e.at > now2);
      let gone = false;
      const msgs = d.length > 3 ? [{ title: '🚗 Autohändler', body: `${d.length} Dinge sind fertig: ` + d.map(e => e.body || e.title).join(', ').slice(0, 180), tag: 'sum' }] : d;
      for (const m of msgs) { const st = await sendPush(env, rec.sub, m); if (st === 404 || st === 410) { gone = true; break; } }
      await save(env, id, gone ? null : { sub: rec.sub, ev: rest });
    }
  },
};
