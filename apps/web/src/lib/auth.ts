export const SESSION_COOKIE = 'cricketx_admin_session';

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    'cx_super_secret_session_key_2026_9f8e7d6c5b4a'
  );
}

export function getAdminCredentials(): { username: string; password: string } {
  return {
    username: process.env.ADMIN_USERNAME || 'cricketx_admin_7492',
    password: process.env.ADMIN_PASSWORD || 'CX#9kP!mV4xQ8zL2',
  };
}

async function hmacSign(payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function createSessionToken(username: string): Promise<string> {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = `${username}:${exp}`;
  const sig = await hmacSign(payload);
  return `${btoa(payload)}.${sig}`;
}

export async function verifySessionToken(token?: string | null): Promise<string | null> {
  if (!token || !token.includes('.')) return null;
  try {
    const [b64, sig] = token.split('.');
    const payload = atob(b64);
    const expected = await hmacSign(payload);
    if (sig !== expected) return null;
    const [username, expStr] = payload.split(':');
    const exp = Number(expStr);
    if (!username || !exp || Date.now() > exp) return null;
    return username;
  } catch {
    return null;
  }
}
