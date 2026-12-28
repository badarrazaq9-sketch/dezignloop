// app/api/click-hook/route.ts
// Receives high-intent visitor clicks from components/ClickHook.tsx and
// saves them to the visitor_clicks table (DezignLoop Supabase) via the
// service-role REST insert, so they show on the dashboard.
//
// Brand is fixed server-side ('DezignLoop'); anything the client sends
// for it is ignored. Country/IP/user-agent come from request headers,
// never from the body. A database failure still returns 200 {ok:false}
// so tracking can never disturb the visitor; the error is logged here.

import { getSupabaseConfig, insertRow } from '@/lib/supabase-rest';
import { clientIp, payloadTooLarge, rateLimit } from '@/lib/security';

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

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  // Strip control characters, collapse whitespace, cap length.
  return value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export async function POST(request: Request) {
  if (payloadTooLarge(request, 4096)) {
    return Response.json({ ok: false }, { status: 413 });
  }
  // 60 events per minute per IP (clicks + page views) is far above
  // real visitor behaviour.
  if (!rateLimit(request, 'click-hook', 60, 60 * 1000)) {
    return Response.json({ ok: false }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return Response.json({ ok: false }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const clickType = clean(body.click_type, 32).toLowerCase();
  if (!ALLOWED_CLICK_TYPES.has(clickType)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const row = {
    brand: 'DezignLoop',
    click_type: clickType,
    label: clean(body.label, 80) || null,
    page_path: clean(body.page_path, 200) || null,
    target: clean(body.target, 200) || null,
    referrer: clean(body.referrer, 200) || null,
    session_id: clean(body.session_id, 80) || null,
    country: clean(request.headers.get('x-vercel-ip-country'), 8) || null,
    ip: clean(clientIp(request), 64) || null,
    user_agent: clean(request.headers.get('user-agent'), 200) || null,
  };

  // Service-role insert only; never fall back to the public key here.
  if (!getSupabaseConfig().serviceKey) {
    console.error('[click-hook] Supabase service key is not configured');
    return Response.json({ ok: false });
  }
  const result = await insertRow('visitor_clicks', row);
  if (!result.ok) {
    console.error(
      `[click-hook] visitor_clicks insert failed (configured=${result.configured})`
    );
    return Response.json({ ok: false });
  }
  return Response.json({ ok: true });
}
