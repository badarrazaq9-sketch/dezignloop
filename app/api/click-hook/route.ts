// app/api/click-hook/route.ts
// Receives high-intent visitor clicks from components/ClickHook.tsx and
// saves them to the visitor_clicks table (DezignLoop Supabase) via the
// service-role REST insert, so they show on the dashboard.
//
// It also accepts Blossom Kids Store (WordPress) visitor clicks
// cross-origin: Blossom has no server of its own in our stack, and the
// dashboard project's Bot Protection challenges cross-origin posts, so
// its WPCode snippet beacons here instead. Those rows land in the same
// visitor_clicks table with brand='Blossom'.
//
// Brand is fixed server-side from the Origin header ('DezignLoop' for
// same-origin / no-Origin posts, 'Blossom' only for the two
// blossomkidsstore.com origins); anything the client sends for it is
// ignored. Unknown cross-origins are refused. Country/IP/user-agent
// come from request headers, never from the body. A database failure
// still returns 200 {ok:false} so tracking can never disturb the
// visitor; the error is logged here.

import { getSupabaseConfig, insertRow } from '@/lib/supabase-rest';
import { clientIp, payloadTooLarge, rateLimit } from '@/lib/security';

const BLOSSOM_ORIGINS = new Set([
  'https://blossomkidsstore.com',
  'https://www.blossomkidsstore.com',
]);

const DEZIGNLOOP_HOSTS = new Set([
  'dezignloop.com',
  'www.dezignloop.com',
  'localhost',
]);

const ALLOWED_CLICK_TYPES = new Set([
  'whatsapp',
  'call',
  'email',
  'pricing',
  'contact',
  'questionnaire',
  'chat',
  'quote',
  'page_view',
]);

// Extra shop-funnel types only Blossom posts may use; same-origin
// DezignLoop posts keep accepting exactly the types above.
const BLOSSOM_CLICK_TYPES = new Set([
  ...ALLOWED_CLICK_TYPES,
  'shop',
  'product',
  'add_to_cart',
  'cart',
  'checkout',
  'facebook',
  'click',
]);

function corsHeaders(origin: string | null): Record<string, string> {
  if (!origin || !BLOSSOM_ORIGINS.has(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function isDezignLoopOrigin(origin: string): boolean {
  try {
    const host = new URL(origin).hostname;
    return (
      DEZIGNLOOP_HOSTS.has(host) ||
      (host.startsWith('dezignloop') && host.endsWith('.vercel.app'))
    );
  } catch {
    return false;
  }
}

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  // Strip control characters, collapse whitespace, cap length.
  return value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/** Path only, never query strings (no search terms / personal data). */
function cleanPath(value: unknown): string {
  const raw = clean(value, 300);
  if (!raw) return '';
  try {
    return new URL(raw, 'https://blossomkidsstore.com').pathname.slice(0, 200);
  } catch {
    return raw.split(/[?#]/)[0].slice(0, 200);
  }
}

export async function OPTIONS(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || !BLOSSOM_ORIGINS.has(origin)) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const isBlossom = !!origin && BLOSSOM_ORIGINS.has(origin);
  // No Origin (server-side / same-origin beacon) and DezignLoop origins
  // keep the original behaviour; any other cross-origin is refused.
  if (origin && !isBlossom && !isDezignLoopOrigin(origin)) {
    return Response.json({ ok: false }, { status: 403 });
  }
  const headers = corsHeaders(origin);

  if (payloadTooLarge(request, 4096)) {
    return Response.json({ ok: false }, { status: 413, headers });
  }
  // 60 events per minute per IP (clicks + page views) is far above
  // real visitor behaviour.
  if (!rateLimit(request, 'click-hook', 60, 60 * 1000)) {
    return Response.json({ ok: false }, { status: 429, headers });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return Response.json({ ok: false }, { status: 400, headers });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false }, { status: 400, headers });
  }

  const clickType = clean(body.click_type, 32).toLowerCase();
  const allowedTypes = isBlossom ? BLOSSOM_CLICK_TYPES : ALLOWED_CLICK_TYPES;
  if (!allowedTypes.has(clickType)) {
    return Response.json({ ok: false }, { status: 400, headers });
  }

  // Blossom privacy: page_path/target keep only the path (no query
  // strings), and tel/mailto/WhatsApp targets keep only the kind.
  let target = clean(body.target, 200) || null;
  let pagePath = clean(body.page_path, 200) || null;
  let referrer = clean(body.referrer, 200) || null;
  if (isBlossom) {
    target = cleanPath(body.target) || null;
    if (clickType === 'whatsapp') target = 'whatsapp';
    if (clickType === 'call') target = 'tel';
    if (clickType === 'email') target = 'mailto';
    pagePath = cleanPath(body.page_path) || null;
    referrer = clean(body.referrer, 200).split('?')[0] || null;
  }

  const row = {
    brand: isBlossom ? 'Blossom' : 'DezignLoop',
    click_type: clickType,
    label: clean(body.label, 80) || null,
    page_path: pagePath,
    target,
    referrer,
    session_id: clean(body.session_id, 80) || null,
    country: clean(request.headers.get('x-vercel-ip-country'), 8) || null,
    ip: clean(clientIp(request), 64) || null,
    user_agent: clean(request.headers.get('user-agent'), 200) || null,
  };

  // Service-role insert only; never fall back to the public key here.
  if (!getSupabaseConfig().serviceKey) {
    console.error('[click-hook] Supabase service key is not configured');
    return Response.json({ ok: false }, { headers });
  }
  const result = await insertRow('visitor_clicks', row);
  if (!result.ok) {
    console.error(
      `[click-hook] visitor_clicks insert failed (configured=${result.configured})`
    );
    return Response.json({ ok: false }, { headers });
  }
  return Response.json({ ok: true }, { headers });
}
