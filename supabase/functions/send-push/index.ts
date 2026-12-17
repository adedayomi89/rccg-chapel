// @ts-nocheck
// Supabase Edge Function "send-push": sends a Web Push notification to everyone who subscribed. Only the admin can call it.
// Secrets (Supabase > Edge Functions > Secrets):
//   browsers: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (mailto:you@example.com)
//   Android:  FCM_SERVICE_ACCOUNT (the whole Firebase service-account JSON file, pasted as text)
//   always:   ADMIN_EMAIL
import { createClient } from "npm:@supabase/supabase-js@2";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const enc = new TextEncoder();
const b64u = {
  to: (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  from: (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4)), (c) => c.charCodeAt(0)),
};
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, len * 8));
}
// RFC 8291 message encryption (aes128gcm, one record)
export async function encrypt(payload, p256dh, auth) {
  const ua = b64u.from(p256dh), authSecret = b64u.from(auth), salt = crypto.getRandomValues(new Uint8Array(16));
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(authSecret, secret, cat(enc.encode("WebPush: info\0"), ua, asPub), 32);
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const data = cat(enc.encode(payload), new Uint8Array([2]));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, data));
  return cat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([asPub.length]), asPub, ct);
}
// RFC 8292 VAPID authorisation header
export async function vapidHeader(endpoint, pub, priv, subject) {
  const x = b64u.from(pub);
  const key = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", d: priv, x: b64u.to(x.slice(1, 33)), y: b64u.to(x.slice(33, 65)) }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const h = b64u.to(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const c = b64u.to(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(h + "." + c)));
  return `vapid t=${h}.${c}.${b64u.to(sig)}, k=${pub}`;
}
// ---- Android (Firebase Cloud Messaging, HTTP v1) ----
const pemBytes = (s) => Uint8Array.from(atob(s.replace(/-----[^-]+-----/g, "").replace(/\s/g, "")), (c) => c.charCodeAt(0));
export function parseServiceAccount(raw) {
  try { const t = String(raw || "").trim(); if (!t) return null; const j = JSON.parse(t.startsWith("{") ? t : atob(t)); return j.client_email && j.private_key && j.project_id ? j : null; } catch { return null; }
}
export async function fcmAccessToken(sa) {
  const aud = sa.token_uri || "https://oauth2.googleapis.com/token", now = Math.floor(Date.now() / 1000);
  const h = b64u.to(enc.encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const c = b64u.to(enc.encode(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud, iat: now, exp: now + 3300 })));
  const key = await crypto.subtle.importKey("pkcs8", pemBytes(sa.private_key), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, enc.encode(h + "." + c)));
  const r = await fetch(aud, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") + "&assertion=" + h + "." + c + "." + b64u.to(sig) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error("Google sign-in failed: " + (j.error_description || j.error || r.status));
  return j.access_token;
}
export async function fcmSend(sa, access, token, m) {
  const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, { method: "POST", headers: { Authorization: "Bearer " + access, "Content-Type": "application/json" },
    body: JSON.stringify({ message: { token, notification: { title: m.title, body: m.body, ...(m.image ? { image: m.image } : {}) }, data: { url: m.url }, android: { priority: "HIGH", notification: { channel_id: "announcements", icon: "ic_stat_notify", color: "#4C1D95" } } } }) });
  if (r.ok) return "sent";
  const j = await r.json().catch(() => ({}));
  return r.status === 404 || (j.error?.details || []).some((d) => d.errorCode === "UNREGISTERED") ? "dead" : "failed";
}
export async function handle(req, env, mk) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const db = mk(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u } = await db.auth.getUser(token);
    const email = (u?.user?.email || "").toLowerCase();
    if (!email || email !== (env.ADMIN_EMAIL || "").toLowerCase()) return json({ error: "Not allowed" }, 403);
    const body = await req.json().catch(() => ({}));
    const pub = env.VAPID_PUBLIC_KEY, priv = env.VAPID_PRIVATE_KEY, subj = env.VAPID_SUBJECT, ready = !!(pub && priv && subj);
    const sa = parseServiceAccount(env.FCM_SERVICE_ACCOUNT);
    if (body.ping) return json({ ok: true, vapid: ready, fcm: !!sa });
    if (!ready && !sa) return json({ error: "No notification keys are set in Supabase yet." }, 500);
    const title = String(body.title || "").slice(0, 80), msg = String(body.body || "").slice(0, 200);
    if (!title) return json({ error: "A title is required." }, 400);
    const url = /^(#\/|\.\/#\/)/.test(body.url || "") ? body.url : "./#/news"; // links stay inside the site
    const image = /^https:\/\//.test(body.image || "") ? body.image : undefined;
    const payload = JSON.stringify({ title, body: msg, url, image });
    const web = { total: 0, sent: 0, failed: 0, removed: 0 }, android = { total: 0, sent: 0, failed: 0, removed: 0 };
    if (ready) {
      const { data: subs, error } = await db.from("push_subscriptions").select("id,endpoint,p256dh,auth");
      if (error) return json({ error: error.message }, 500);
      web.total = subs.length; const dead = [];
      for (let i = 0; i < subs.length; i += 25) {
        await Promise.all(subs.slice(i, i + 25).map(async (s) => {
          try {
            const r = await fetch(s.endpoint, { method: "POST", headers: { Authorization: await vapidHeader(s.endpoint, pub, priv, subj), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "normal" }, body: await encrypt(payload, s.p256dh, s.auth) });
            if (r.status >= 200 && r.status < 300) web.sent++; else if (r.status === 404 || r.status === 410) dead.push(s.id); else web.failed++;
          } catch { web.failed++; }
        }));
      }
      if (dead.length) { await db.from("push_subscriptions").delete().in("id", dead); web.removed = dead.length; }
    }
    if (sa) {
      const { data: toks } = await db.from("device_tokens").select("id,token");
      android.total = (toks || []).length;
      if (android.total) {
        try {
          const access = await fcmAccessToken(sa), dead = [];
          for (let i = 0; i < toks.length; i += 25) {
            await Promise.all(toks.slice(i, i + 25).map(async (t) => {
              try { const r = await fcmSend(sa, access, t.token, { title, body: msg, url, image }); if (r === "sent") android.sent++; else if (r === "dead") dead.push(t.id); else android.failed++; } catch { android.failed++; }
            }));
          }
          if (dead.length) { await db.from("device_tokens").delete().in("id", dead); android.removed = dead.length; }
        } catch (e) { android.failed = android.total; android.error = String((e && e.message) || e); }
      }
    }
    const sent = web.sent + android.sent, failed = web.failed + android.failed, removed = web.removed + android.removed;
    await db.from("push_log").insert({ title, body: msg, sent, failed, removed });
    return json({ total: web.total + android.total, sent, failed, removed, web, android });
  } catch (e) { return json({ error: String((e && e.message) || e) }, 500); }
}
Deno.serve((req) => handle(req, Deno.env.toObject(), createClient));
