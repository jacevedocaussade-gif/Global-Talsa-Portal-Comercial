// Sesión firmada con HMAC (Web Crypto: funciona en middleware y en rutas).
const enc = new TextEncoder();
export const COOKIE = "talsa_session";
const MAX_AGE = 60 * 60 * 12; // 12 horas

function b64url(buf) {
  let s = "";
  new Uint8Array(buf).forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function key() {
  const secret = process.env.AUTH_SECRET || "";
  if (secret.length < 32) throw new Error("AUTH_SECRET debe tener al menos 32 caracteres");
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload) {
  return b64url(await crypto.subtle.sign("HMAC", await key(), enc.encode(payload)));
}

export async function createSession(user) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `${encodeURIComponent(user)}|${exp}`;
  return { value: `${payload}|${await sign(payload)}`, maxAge: MAX_AGE };
}

export async function readSession(value) {
  if (!value) return null;
  const i = value.lastIndexOf("|");
  if (i < 0) return null;
  const payload = value.slice(0, i);
  const sig = value.slice(i + 1);
  let expected;
  try { expected = await sign(payload); } catch { return null; }
  if (expected.length !== sig.length) return null;
  let diff = 0;
  for (let k = 0; k < sig.length; k++) diff |= sig.charCodeAt(k) ^ expected.charCodeAt(k);
  if (diff) return null;
  const [u, exp] = payload.split("|");
  if (Number(exp) < Date.now() / 1000) return null;
  return decodeURIComponent(u);
}

export function checkUser(user, pass) {
  const list = (process.env.PORTAL_USERS || "").split(";").map((s) => s.trim()).filter(Boolean);
  return list.some((entry) => {
    const j = entry.indexOf(":");
    return j > 0 && entry.slice(0, j).trim().toLowerCase() === String(user).trim().toLowerCase() && entry.slice(j + 1) === pass;
  });
}
