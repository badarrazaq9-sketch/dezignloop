// Scanner-probe shield: bots hunt WordPress/PHP/config paths on every
// site (the Blossom pattern). DezignLoop is Next.js — none of these
// paths can ever be legitimate here, so they get a flat 404 before
// they cost a function invocation, and the hit is logged.
import { NextRequest, NextResponse } from 'next/server';

const PROBE =
  /(^|\/)(\.env|\.git|\.aws|\.ssh|wp-admin|wp-login|wp-content|wp-includes|xmlrpc|phpmyadmin|adminer|cgi-bin|vendor\/phpunit|config\.php|backup|dump\.sql)/i;
const PHP = /\.php($|\/)/i;

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (PROBE.test(path) || PHP.test(path)) {
    console.warn(
      `[bot-trap] scope=probe path=${path.slice(0, 120)} ip=${req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'}`
    );
    return new NextResponse(
      'Access denied. This attempt has been logged. This is a protected system and not an easy target. Stop now. Further attempts will be blocked and reported.',
      { status: 403 }
    );
  }
  return NextResponse.next();
}

export const config = {
  // Everything except Next static assets and images.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
