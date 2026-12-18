# DezignLoop security runbook (18 Dec 2026)

## Why DezignLoop will not repeat the Blossom scenario
Blossom = WordPress on shared InMotion hosting: bot flood -> bandwidth/
CPU limits -> host suspended the account, site + admin both dead.
DezignLoop = Next.js on Vercel: static pages served from CDN cache
(bot traffic mostly never reaches a function), no WordPress/login/plugin
surface, no shared-hosting resource suspension. Worst realistic case is
function-invocation cost, blunted by the limits below.

## Live layers
- CDN cache for pages; security headers (HSTS, nosniff, frame, referrer,
  permissions, COOP, CSP report-only); /api no-store + noindex.
- Middleware probe shield: wp-*, .env, .git, *.php etc -> flat 404 + log.
- Public APIs: honeypot fake-success, strict Origin/Referer on POST,
  50KB cap, per-IP burst (per-minute) + hourly limits
  (forms 5/hr, chat 20/hr, chat poll 1200/hr, NDA view 120/hr, sign 10/hr).
- Decoy /api/bot-trap + throttled ntfy "Security" alert (brand/type/time).
- Health probe: GET /api/health (200 = up).

## User-only steps (dashboard, cannot be done in code)
1. Vercel project -> Firewall: enable Bot Protection / managed rules;
   during an attack turn on Attack Challenge Mode. Add rate-limit rule
   for /api/* if plan allows.
2. Rotate EMAIL_PASSWORD + SUPABASE_SECRET_KEY (were in git history
   before PR #53 untracked .env): new values in Vercel env, redeploy.
3. Uptime monitor on https://www.dezignloop.com/api/health (5-min),
   alert to phone; plus watch ntfy Security alerts.
4. Optional later: Cloudflare in front (DNS change — user decision only).

## Rollback
Vercel -> Deployments -> previous production deployment -> Promote.
Code rollback: revert the security merge commit; no DB/schema changes.
