// lib/admin-login-log.ts
// Login history for the single-admin login: every attempt (success and
// failure) is recorded with the IP address, the device (browser + OS
// parsed from the user-agent) and the location (city + country resolved
// from the IP). Shown in the admin dashboard as "Recent logins".
//
// Best effort only — logging NEVER breaks the login flow: a missing
// table, an unreachable database or a failed location lookup simply
// means the attempt is not recorded. No passwords or tokens are ever
// stored or logged here.

import { fetchTableRowsSafe, insertRow } from '@/lib/supabase-rest';

const LOGS_TABLE = 'admin_login_logs';

export type LoginLogEntry = {
  created_at?: string;
  email?: string | null;
  ip?: string | null;
  city?: string | null;
  country?: string | null;
  device?: string | null;
  user_agent?: string | null;
  success?: boolean;
};

/** "Chrome on Windows", "Safari on iPhone" — plain words, no raw UA. */
export function parseDevice(userAgent: string | null | undefined): string {
  if (!userAgent) return 'Unknown device';
  const ua = userAgent;

  let browser = 'Unknown browser';
  if (/Edg\//.test(ua)) browser = 'Edge';
  else if (/OPR\//.test(ua)) browser = 'Opera';
  else if (/SamsungBrowser\//.test(ua)) browser = 'Samsung Internet';
  else if (/Chrome\//.test(ua)) browser = 'Chrome';
  else if (/Firefox\//.test(ua)) browser = 'Firefox';
  else if (/Version\/[\d.]+.*Safari\//.test(ua)) browser = 'Safari';
  else if (/Safari\//.test(ua)) browser = 'Safari';

  let os = 'Unknown OS';
  if (/iPhone/.test(ua)) os = 'iPhone';
  else if (/iPad/.test(ua)) os = 'iPad';
  else if (/Android/.test(ua)) os = 'Android';
  else if (/Windows NT 10/.test(ua)) os = 'Windows';
  else if (/Windows NT/.test(ua)) os = 'Windows';
  else if (/Mac OS X/.test(ua)) os = 'macOS';
  else if (/Linux/.test(ua)) os = 'Linux';

  return `${browser} on ${os}`;
}

function isPublicIp(ip: string): boolean {
  if (!ip || ip === 'unknown') return false;
  if (ip === '::1' || ip === '127.0.0.1') return false;
  if (/^(10|192\.168)\./.test(ip)) return false;
  const m = /^172\.(1[6-9]|2\d|3[01])\./.exec(ip);
  if (m) return false;
  return true;
}

/**
 * City + country for an IP, best effort. Free ipapi.co lookup, no key,
 * short timeout — any failure just means no location is recorded.
 */
async function lookupLocation(
  ip: string
): Promise<{ city: string | null; country: string | null }> {
  const none = { city: null, country: null };
  if (!isPublicIp(ip)) return none;
  try {
    const res = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/json/`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(1500),
      cache: 'no-store',
    });
    if (!res.ok) return none;
    const data = (await res.json()) as Record<string, unknown>;
    if (data.error) return none;
    const city = typeof data.city === 'string' && data.city ? data.city : null;
    const country =
      typeof data.country_name === 'string' && data.country_name
        ? data.country_name
        : null;
    return { city, country };
  } catch {
    return none;
  }
}

/**
 * Record one login attempt. Never throws and never blocks the caller
 * for long — the location lookup has a short timeout and every failure
 * is swallowed.
 */
export async function recordLoginAttempt(input: {
  ip: string;
  email: string;
  userAgent: string | null;
  success: boolean;
}): Promise<void> {
  try {
    const { city, country } = await lookupLocation(input.ip);
    await insertRow(LOGS_TABLE, {
      email: input.email || null,
      ip: input.ip || null,
      city,
      country,
      device: parseDevice(input.userAgent),
      user_agent: input.userAgent || null,
      success: input.success,
    });
  } catch {
    // Logging must never break the login flow.
  }
}

/** Newest login attempts for the admin dashboard. Never throws. */
export async function fetchRecentLogins(
  limit = 20
): Promise<{ rows: LoginLogEntry[]; error: string | null }> {
  const { rows, error } = await fetchTableRowsSafe(LOGS_TABLE, limit);
  return { rows: rows as LoginLogEntry[], error };
}
