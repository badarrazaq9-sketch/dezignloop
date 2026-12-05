// lib/admin-login-rate-limit.ts
// Dictionary / brute-force protection for the single-admin login.
//
// Rules (per IP address AND per email, independently):
//   * 5 failed attempts within a 15-minute window locks that key out
//     for 15 minutes. A successful login clears both keys.
//   * The login route returns the same generic "Invalid email or
//     password" for wrong credentials either way (no user enumeration);
//     only a locked-out key gets a 429 with a "try again later" message.
//
// Store: a small Supabase table (admin_login_attempts, see
// dezignloop-supabase-schema.sql) so the counters survive across
// Vercel serverless invocations. When the table is missing or the
// database is unreachable, an in-memory Map is the fallback — best
// effort within one warm instance — and the limiter NEVER throws:
// a store failure means the attempt is allowed through (the login
// itself still fails closed on wrong credentials). No passwords,
// tokens or emails are ever logged — only lockout events, without
// values.

import { getSupabaseConfig } from '@/lib/supabase-rest';

export const LOGIN_MAX_FAILED_ATTEMPTS = 5;
export const LOGIN_ATTEMPT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const LOGIN_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

const ATTEMPTS_TABLE = 'admin_login_attempts';

type AttemptState = {
  attempts: number;
  firstAttemptAt: number;
  lockedUntil: number | null;
};

const memoryStore = new Map<string, AttemptState>();

function restHeaders(key: string): Record<string, string> {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
  };
}

function toState(row: Record<string, unknown>): AttemptState {
  return {
    attempts: typeof row.attempts === 'number' ? row.attempts : 0,
    firstAttemptAt:
      typeof row.first_attempt_at === 'string'
        ? Date.parse(row.first_attempt_at) || 0
        : 0,
    lockedUntil:
      typeof row.locked_until === 'string'
        ? Date.parse(row.locked_until) || null
        : null,
  };
}

async function readState(key: string): Promise<AttemptState | null> {
  const { url, serviceKey } = getSupabaseConfig();
  if (url && serviceKey) {
    try {
      const res = await fetch(
        `${url}/rest/v1/${ATTEMPTS_TABLE}?select=attempts,first_attempt_at,locked_until&key=eq.${encodeURIComponent(key)}&limit=1`,
        { headers: restHeaders(serviceKey), cache: 'no-store' }
      );
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          return toState(data[0] as Record<string, unknown>);
        }
        return null;
      }
      // Non-OK (e.g. table not created yet) — fall through to memory.
    } catch {
      // Database unreachable — fall through to memory.
    }
  }
  return memoryStore.get(key) ?? null;
}

async function writeState(key: string, state: AttemptState): Promise<void> {
  memoryStore.set(key, state);
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) return;
  try {
    const res = await fetch(`${url}/rest/v1/${ATTEMPTS_TABLE}?on_conflict=key`, {
      method: 'POST',
      headers: {
        ...restHeaders(serviceKey),
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        key,
        attempts: state.attempts,
        first_attempt_at: new Date(state.firstAttemptAt).toISOString(),
        last_attempt_at: new Date().toISOString(),
        locked_until: state.lockedUntil
          ? new Date(state.lockedUntil).toISOString()
          : null,
      }),
      cache: 'no-store',
    });
    if (!res.ok) {
      console.error(
        `Login rate-limit store write failed (status ${res.status})`
      );
    }
  } catch (err) {
    console.error('Login rate-limit store write failed', err);
  }
}

async function deleteState(key: string): Promise<void> {
  memoryStore.delete(key);
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) return;
  try {
    await fetch(
      `${url}/rest/v1/${ATTEMPTS_TABLE}?key=eq.${encodeURIComponent(key)}`,
      { method: 'DELETE', headers: restHeaders(serviceKey), cache: 'no-store' }
    );
  } catch {
    // Best effort — a stale row simply expires by its own window.
  }
}

function keysFor(ip: string, email: string): string[] {
  return [`ip:${ip}`, `email:${email.trim().toLowerCase()}`];
}

/**
 * True when either the IP or the email is currently locked out.
 * Never throws — on any store failure the attempt is allowed through.
 */
export async function isLoginBlocked(
  ip: string,
  email: string
): Promise<{ blocked: boolean; retryAfterSeconds: number }> {
  const now = Date.now();
  try {
    for (const key of keysFor(ip, email)) {
      const state = await readState(key);
      if (!state) continue;
      if (state.lockedUntil && state.lockedUntil > now) {
        return {
          blocked: true,
          retryAfterSeconds: Math.ceil((state.lockedUntil - now) / 1000),
        };
      }
    }
  } catch {
    // Store failure: allow the attempt (auth itself still fails closed).
  }
  return { blocked: false, retryAfterSeconds: 0 };
}

/**
 * Record one failed login attempt for both the IP and the email.
 * Locks a key out once it reaches the limit inside the window.
 * Never throws.
 */
export async function recordLoginFailure(
  ip: string,
  email: string
): Promise<void> {
  const now = Date.now();
  for (const key of keysFor(ip, email)) {
    try {
      const prev = await readState(key);
      let attempts = 1;
      let firstAttemptAt = now;
      if (prev && now - prev.firstAttemptAt < LOGIN_ATTEMPT_WINDOW_MS) {
        attempts = prev.attempts + 1;
        firstAttemptAt = prev.firstAttemptAt;
      }
      let lockedUntil: number | null =
        prev?.lockedUntil && prev.lockedUntil > now ? prev.lockedUntil : null;
      if (attempts >= LOGIN_MAX_FAILED_ATTEMPTS) {
        lockedUntil = now + LOGIN_LOCKOUT_MS;
      }
      await writeState(key, { attempts, firstAttemptAt, lockedUntil });
      if (lockedUntil) {
        console.warn('Admin login locked out after repeated failures');
      }
    } catch {
      // Never let the limiter break the login flow.
    }
  }
}

/** Clear the counters for an IP + email after a successful login. */
export async function clearLoginAttempts(
  ip: string,
  email: string
): Promise<void> {
  for (const key of keysFor(ip, email)) {
    try {
      await deleteState(key);
    } catch {
      // Best effort.
    }
  }
}
