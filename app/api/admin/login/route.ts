// app/api/admin/login/route.ts
// Single-admin login. Compares the submitted email + password against the
// ADMIN_EMAIL / ADMIN_PASSWORD environment variables on the server only.
// FAILS CLOSED: when either env var is unset, every login is rejected.
//
// Brute-force protection (lib/admin-login-rate-limit.ts): 5 failed
// attempts per IP or per email inside 15 minutes locks that key out for
// 15 minutes. Wrong credentials always return the same generic message
// (no user enumeration); only a locked-out key gets a 429.
import { createHash, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isAdminAuthConfigured,
} from '@/lib/admin-auth';
import {
  clearLoginAttempts,
  isLoginBlocked,
  recordLoginFailure,
} from '@/lib/admin-login-rate-limit';

export const runtime = 'nodejs';

function digest(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

/** Timing-safe comparison that also hides the expected value's length. */
function safeCompare(submitted: string, expected: string): boolean {
  return timingSafeEqual(digest(submitted), digest(expected));
}

/** Best-effort client IP behind Vercel's proxy (first entry wins). */
function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

const REJECTED = { success: false, message: 'Invalid email or password' };

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return Response.json(REJECTED, { status: 401 });
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: 'Invalid request' },
      { status: 400 }
    );
  }

  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';
  const ip = clientIp(request);

  // Locked out? Answer before checking credentials, so the lockout
  // itself reveals nothing about whether the email or password is right.
  const { blocked, retryAfterSeconds } = await isLoginBlocked(ip, email);
  if (blocked) {
    return Response.json(
      {
        success: false,
        message:
          'Too many failed login attempts. Please wait a few minutes and try again.',
        retryAfterSeconds,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfterSeconds) },
      }
    );
  }

  const expectedEmail = process.env.ADMIN_EMAIL!.trim().toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD!;

  const emailOk = safeCompare(email, expectedEmail);
  const passwordOk = safeCompare(password, expectedPassword);
  if (!emailOk || !passwordOk) {
    // Same generic error either way — no user enumeration.
    await recordLoginFailure(ip, email);
    return Response.json(REJECTED, { status: 401 });
  }

  const token = await createSessionToken(expectedEmail);
  if (!token) {
    return Response.json(REJECTED, { status: 401 });
  }

  await clearLoginAttempts(ip, email);

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });

  return Response.json({ success: true });
}
