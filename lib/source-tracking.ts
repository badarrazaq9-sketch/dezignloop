// lib/source-tracking.ts
// Source tracking: where each lead came from (UTM + referrer).
//
// CAPTURE (two parts — both are needed):
//   1. Frontend — collectSourceInfo() runs at submit time and reads
//      document.referrer + window.location. The referrer is ONLY
//      available here: it is NOT sent in the POST Referer header, so an
//      API-only capture could never know it.
//   2. API fallback — resolveSourceInfo() merges the frontend fields
//      with the Referer request header (the page the form was submitted
//      from) for the landing page + UTM params, for submissions that
//      arrive without the frontend fields (old cached JS, non-browser
//      clients). Best effort only.
//
// CLASSIFICATION (same rules on every brand — see classifySource):
//   paid    — utm_medium is cpc / paid / ppc
//   organic — referrer host is google / bing / duckduckgo / yahoo
//   social  — referrer host is facebook / instagram / linkedin /
//             twitter / x / tiktok / youtube
//   referral — any other referrer
//   direct  — no referrer at all
//
// STORAGE: the API stores source + the raw fields in the lead tables
// (see supabase/migrations/001_add_source_tracking.sql — run it in the
// Supabase SQL Editor). Inserts retry without the source fields when
// the columns do not exist yet, so a lead is never lost because the
// migration has not been run (see insertRowWithSourceFallback in
// lib/supabase-rest.ts).

export type LeadSource =
  | 'paid'
  | 'organic'
  | 'social'
  | 'referral'
  | 'direct';

export interface SourceFields {
  source?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  referrer?: string | null;
  landing_page?: string | null;
}

const PAID_MEDIUMS = new Set(['cpc', 'paid', 'ppc']);

// Search-engine hosts (bare domain — subdomains match too).
const SEARCH_HOSTS = [
  'google.com',
  'google.co.uk',
  'bing.com',
  'duckduckgo.com',
  'yahoo.com',
  'yahoo.co.uk',
];

const SOCIAL_HOSTS = [
  'facebook.com',
  'instagram.com',
  'linkedin.com',
  'twitter.com',
  'x.com',
  'tiktok.com',
  'youtube.com',
];

function hostOf(value: string | null | undefined): string {
  if (!value) return '';
  try {
    return new URL(value).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function hostMatches(host: string, domains: string[]): boolean {
  return domains.some((d) => host === d || host.endsWith(`.${d}`));
}

/** Classify a lead's origin from its UTM medium + referrer. Pure. */
export function classifySource(
  utmMedium: string | null | undefined,
  referrer: string | null | undefined
): LeadSource {
  const medium = (utmMedium || '').trim().toLowerCase();
  if (PAID_MEDIUMS.has(medium)) return 'paid';
  const host = hostOf(referrer);
  if (host && hostMatches(host, SEARCH_HOSTS)) return 'organic';
  if (host && hostMatches(host, SOCIAL_HOSTS)) return 'social';
  if (host) return 'referral';
  return 'direct';
}

function cleanField(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : null;
}

/**
 * Frontend capture — call at submit time and spread the result into the
 * POST body. Safe to call during server rendering (returns {}).
 */
export function collectSourceInfo(): SourceFields {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {};
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    referrer: document.referrer || null,
    landing_page: window.location.href,
  };
}

/** Parse UTM params out of a URL string (best effort). */
function utmFromUrl(url: string | null | undefined): {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
} {
  const empty = { utm_source: null, utm_medium: null, utm_campaign: null };
  if (!url) return empty;
  try {
    const params = new URL(url).searchParams;
    return {
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
    };
  } catch {
    return empty;
  }
}

/**
 * Server-side merge: frontend fields win; the Referer request header
 * (the page the form was submitted from) fills in the landing page +
 * UTM params when the frontend did not send them. The referrer itself
 * can only come from the frontend — the header never carries it.
 * Returns the fields ready to store, with `source` classified.
 */
export function resolveSourceInfo(
  body: Record<string, unknown>,
  request: Request
): Required<Omit<SourceFields, 'source'>> & { source: LeadSource } {
  const refererHeader =
    typeof request.headers?.get === 'function'
      ? request.headers.get('referer')
      : null;
  const headerUtm = utmFromUrl(refererHeader);

  const utm_source = cleanField(body.utm_source, 200) ?? headerUtm.utm_source;
  const utm_medium = cleanField(body.utm_medium, 200) ?? headerUtm.utm_medium;
  const utm_campaign =
    cleanField(body.utm_campaign, 200) ?? headerUtm.utm_campaign;
  const referrer = cleanField(body.referrer, 500);
  const landing_page =
    cleanField(body.landing_page, 500) ?? cleanField(refererHeader, 500);

  return {
    source: classifySource(utm_medium, referrer),
    utm_source,
    utm_medium,
    utm_campaign,
    referrer,
    landing_page,
  };
}
