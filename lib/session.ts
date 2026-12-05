// Signed admin session, edge-safe (Web Crypto only): used by middleware and server code.
// Cookie value = "<expiry ms>.<HMAC-SHA256(expiry) base64url>". Needs SESSION_SECRET (32+ random chars).

export const SESSION_COOKIE = "admin_session";
export const SESSION_DAYS = 30;

const enc = new TextEncoder();

async function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be set (32+ characters)");
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

const b64url = (buf: ArrayBuffer) =>
  btoa(Array.from(new Uint8Array(buf), (b) => String.fromCharCode(b)).join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function fromB64url(s: string): Uint8Array | null {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

export async function createSession(): Promise<{ value: string; expires: Date }> {
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  const exp = String(expires.getTime());
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(exp));
  return { value: `${exp}.${b64url(sig)}`, expires };
}

export async function verifySession(value: string | undefined): Promise<boolean> {
  if (!value) return false;
  const [exp, sig] = value.split(".");
  const bytes = sig ? fromB64url(sig) : null;
  if (!exp || !bytes || !(Number(exp) > Date.now())) return false;
  try {
    return await crypto.subtle.verify("HMAC", await key(), bytes, enc.encode(exp)); // constant-time
  } catch {
    return false;
  }
}

// Constant-time password check: compare HMACs of both strings, never the strings themselves.
export async function passwordMatches(input: string): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !input) return false;
  const k = await key();
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(expected));
  return crypto.subtle.verify("HMAC", k, sig, enc.encode(input));
}
