// lib/security.ts
// Lightweight bot/abuse protection for public form + chat APIs.
// In-memory per-instance rate limiting (serverless: each warm instance
// keeps its own counters, so this blunts floods rather than being a
// hard global quota), honeypot detection, same-origin check, payload
// size cap, and bot-trap logging with a throttled ntfy alert.
// Alert privacy: only brand + event type + time leave the server.
import { sendLeadNotification } from '@/lib/ntfy';

const buckets = new Map<string, { count: number; resetAt: number }>();
let lastAlertAt = 0;

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

export function rateLimit(
  request: Request,
  scope: string,
  limit: number,
  windowMs = 60 * 60 * 1000
): boolean {
  const key = `${scope}:${clientIp(request)}`;
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    logBotTrap(scope, request, 'rate-limit');
    return false;
  }
  return true;
}

export function isHoneypotFilled(body: Record<string, unknown>): boolean {
  const value = body.company_website ?? body.website_url ?? body.hp_field;
  return typeof value === 'string' && value.trim().length > 0;
}

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin') || request.headers.get('referer');
  // Strict: browser POSTs always send Origin (or Referer). No header =
  // script/bot, not a visitor using the site. GET polling is exempt.
  if (!origin) return request.method === 'GET';
  try {
    const host = new URL(origin).hostname;
    return (
      host === 'dezignloop.com' ||
      host === 'www.dezignloop.com' ||
      host === 'localhost' ||
      (host.startsWith('dezignloop') && host.endsWith('.vercel.app'))
    );
  } catch {
    return false;
  }
}

export function payloadTooLarge(request: Request, maxBytes = 51200): boolean {
  const length = Number(request.headers.get('content-length') || 0);
  return length > maxBytes;
}

export function logBotTrap(scope: string, request: Request, reason: string): void {
  // Server log only: scope, reason, IP, user-agent. No lead data.
  console.warn(
    `[bot-trap] scope=${scope} reason=${reason} ip=${clientIp(request)} ua=${(request.headers.get('user-agent') || '').slice(0, 160)}`
  );
  const now = Date.now();
  if (now - lastAlertAt > 15 * 60 * 1000) {
    lastAlertAt = now;
    void sendLeadNotification({ brand: 'DezignLoop', type: 'Security' });
  }
}

export function guardPublicApi(
  request: Request,
  scope: string,
  limit: number
): Response | null {
  if (payloadTooLarge(request)) {
    logBotTrap(scope, request, 'oversized-payload');
    return Response.json({ success: false, message: 'Request too large' }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    logBotTrap(scope, request, 'bad-origin');
    return Response.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }
  if (!rateLimit(request, `${scope}-burst`, Math.max(3, Math.ceil(limit / 2)), 60 * 1000)) {
    return Response.json(
      { success: false, message: 'Too many requests. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': '60' } }
    );
  }
  if (!rateLimit(request, scope, limit)) {
    return Response.json(
      { success: false, message: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': '3600' } }
    );
  }
  return null;
}

export function honeypotResponse(
  body: Record<string, unknown>,
  scope: string,
  request: Request
): Response | null {
  if (!isHoneypotFilled(body)) return null;
  logBotTrap(scope, request, 'honeypot');
  // Pretend success so bots do not learn they were caught; nothing saved.
  return Response.json({ success: true, message: 'Received' });
}
