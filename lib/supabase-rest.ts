// lib/supabase-rest.ts
// Server-only helpers for talking to Supabase over its REST API (PostgREST)
// with plain fetch. No client library and no import-time throws, so pages
// and API routes can degrade gracefully when the database is not configured.
//
// Env vars used:
//   NEXT_PUBLIC_SUPABASE_URL          - project URL
//   SUPABASE_SERVICE_ROLE_KEY         - service role key (reads, bypasses RLS)
//   SUPABASE_SECRET_KEY               - accepted as a fallback name for the
//                                       service key (older scaffold naming)
//   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / NEXT_PUBLIC_SUPABASE_ANON_KEY
//                                     - public key used for form inserts
//                                       (RLS allows anon INSERT only)

export interface SupabaseConfig {
  url: string | null;
  serviceKey: string | null;
  anonKey: string | null;
  /** Canonical names of the env vars that still need to be set. */
  missing: string[];
}

export function getSupabaseConfig(): SupabaseConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || null;
  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    null;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    null;

  const missing: string[] = [];
  if (!url) missing.push('NEXT_PUBLIC_SUPABASE_URL');
  if (!serviceKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');

  return { url, serviceKey, anonKey, missing };
}

function restHeaders(
  key: string,
  extra?: Record<string, string>
): Record<string, string> {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

/** Read rows from a table, newest first. Throws on any failure. */
export async function fetchTableRows(
  table: string,
  limit = 200
): Promise<Record<string, unknown>[]> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) throw new Error('Supabase is not configured');

  const endpoint = `${url}/rest/v1/${table}?select=*&order=created_at.desc&limit=${limit}`;
  const res = await fetch(endpoint, {
    headers: restHeaders(serviceKey),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Could not read ${table} (status ${res.status})`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

/** Exact row count for a table, optionally only rows created after `sinceIso`. */
export async function fetchTableCount(
  table: string,
  sinceIso?: string
): Promise<number> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) throw new Error('Supabase is not configured');

  let endpoint = `${url}/rest/v1/${table}?select=id&limit=1`;
  if (sinceIso) {
    endpoint += `&created_at=gte.${encodeURIComponent(sinceIso)}`;
  }
  const res = await fetch(endpoint, {
    headers: restHeaders(serviceKey, { Prefer: 'count=exact' }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Could not count ${table} (status ${res.status})`);

  // PostgREST reports the exact total in the content-range header, e.g. "0-0/42".
  const range = res.headers.get('content-range');
  const total = range?.split('/')[1];
  const parsed = total ? parseInt(total, 10) : NaN;
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Insert one row. Uses the service key when available, otherwise the public
 * key (RLS policy allows anon INSERT on the lead tables). Never throws and
 * never exposes database error details to callers.
 */
export async function insertRow(
  table: string,
  row: Record<string, unknown>
): Promise<{ ok: boolean; configured: boolean }> {
  const { url, serviceKey, anonKey } = getSupabaseConfig();
  const key = serviceKey || anonKey;
  if (!url || !key) return { ok: false, configured: false };

  try {
    const res = await fetch(`${url}/rest/v1/${table}`, {
      method: 'POST',
      headers: restHeaders(key, { Prefer: 'return=minimal' }),
      body: JSON.stringify(row),
      cache: 'no-store',
    });
    if (!res.ok) {
      console.error(`Supabase insert into ${table} failed (status ${res.status})`);
      return { ok: false, configured: true };
    }
    return { ok: true, configured: true };
  } catch (err) {
    console.error(`Supabase insert into ${table} failed`, err);
    return { ok: false, configured: true };
  }
}

/**
 * Insert one row including the source-tracking fields (source,
 * utm_source, utm_medium, utm_campaign, referrer, landing_page).
 * When those columns do not exist yet (the source-tracking migration
 * has not been run), PostgREST rejects the insert — retry once WITHOUT
 * the source fields so the lead is still saved. The retry only happens
 * when the first insert failed, so a row can never be inserted twice.
 */
export async function insertRowWithSourceFallback(
  table: string,
  row: Record<string, unknown>,
  source: Record<string, unknown>
): Promise<{ ok: boolean; configured: boolean }> {
  const withSource = await insertRow(table, { ...row, ...source });
  if (withSource.ok) return withSource;
  console.error(
    `Supabase insert into ${table} with source fields failed — retrying ` +
      'without them (source-tracking migration may not be run yet)'
  );
  return insertRow(table, row);
}

/**
 * Read rows without throwing: returns the rows (possibly empty) plus an
 * error message when the read failed, so the admin dashboard can show the
 * tables that did load and warn about the ones that did not (for example
 * a table whose schema has not been run yet).
 */
export async function fetchTableRowsSafe(
  table: string,
  limit = 200
): Promise<{ rows: Record<string, unknown>[]; error: string | null }> {
  try {
    const rows = await fetchTableRows(table, limit);
    return { rows, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error(`Supabase read of ${table} failed:`, message);
    return { rows: [], error: message };
  }
}

/**
 * PostgREST returns 404 when the requested relation does not exist. The
 * helpers above wrap that as "Could not read/insert into/update <table>
 * (status 404)". Extract the table name when that is the case, so API
 * routes can tell the admin exactly which table is missing (for example
 * a schema that has not been run yet) instead of blaming the wrong one.
 * Returns null for any other failure (not configured, network, auth).
 */
export function missingTableFromError(error: unknown): string | null {
  if (!(error instanceof Error)) return null;
  const match =
    /Could not (?:read|insert into|update) ([A-Za-z0-9_]+) \(status 404\)/.exec(
      error.message
    );
  return match ? match[1] : null;
}

/** Fetch one row by id. Returns null when no row matches. Throws on failure. */
export async function fetchRowById(
  table: string,
  id: number | string
): Promise<Record<string, unknown> | null> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) throw new Error('Supabase is not configured');

  const endpoint = `${url}/rest/v1/${table}?select=*&id=eq.${encodeURIComponent(
    String(id)
  )}&limit=1`;
  const res = await fetch(endpoint, {
    headers: restHeaders(serviceKey),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Could not read ${table} (status ${res.status})`);
  const data = await res.json();
  return Array.isArray(data) && data.length > 0 ? data[0] : null;
}

/**
 * Fetch rows matching exact column filters (e.g. { lead_id: 12, status:
 * 'pending' }). Throws on failure.
 */
export async function fetchRowsWhere(
  table: string,
  filters: Record<string, string | number>,
  limit = 50
): Promise<Record<string, unknown>[]> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) throw new Error('Supabase is not configured');

  const query = Object.entries(filters)
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=eq.${encodeURIComponent(String(value))}`
    )
    .join('&');
  const endpoint = `${url}/rest/v1/${table}?select=*&${query}&order=created_at.desc&limit=${limit}`;
  const res = await fetch(endpoint, {
    headers: restHeaders(serviceKey),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Could not read ${table} (status ${res.status})`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

/**
 * Insert one row and return the created row. Throws on failure. Uses the
 * service key when available (required for tables with no anon policy,
 * such as website_ndas).
 */
export async function insertRowReturning(
  table: string,
  row: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const { url, serviceKey, anonKey } = getSupabaseConfig();
  const key = serviceKey || anonKey;
  if (!url || !key) throw new Error('Supabase is not configured');

  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: restHeaders(key, { Prefer: 'return=representation' }),
    body: JSON.stringify(row),
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Could not insert into ${table} (status ${res.status})`);
  }
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error(`Could not insert into ${table} (no row returned)`);
  }
  return data[0];
}

/**
 * Update rows matching exact column filters. Returns true when at least
 * one row was updated. Throws on failure.
 */
export async function updateRows(
  table: string,
  filters: Record<string, string | number>,
  patch: Record<string, unknown>
): Promise<boolean> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) throw new Error('Supabase is not configured');

  const query = Object.entries(filters)
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=eq.${encodeURIComponent(String(value))}`
    )
    .join('&');
  const res = await fetch(`${url}/rest/v1/${table}?${query}`, {
    method: 'PATCH',
    headers: restHeaders(serviceKey, { Prefer: 'return=representation' }),
    body: JSON.stringify(patch),
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Could not update ${table} (status ${res.status})`);
  }
  const data = await res.json();
  return Array.isArray(data) && data.length > 0;
}
