import { NextResponse } from 'next/server';
import {
  createSessionToken,
  getAdminCredentials,
  SESSION_COOKIE,
} from '@/lib/auth';

export async function POST(req: Request) {
  const body = (await req.json()) as { username?: string; password?: string };
  const creds = getAdminCredentials();

  if (
    body.username?.trim() !== creds.username ||
    body.password !== creds.password
  ) {
    return NextResponse.json(
      { error: 'Invalid username or password.' },
      { status: 401 }
    );
  }

  const token = await createSessionToken(creds.username);
  const res = NextResponse.json({ ok: true, username: creds.username });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
