'use client';

// components/ClickHook.tsx
// Invisible visitor click hook: listens (capture) for high-intent clicks
// only — WhatsApp, call, email, pricing, contact, questionnaire, chat and
// quote CTAs — plus one page_view per path per session, and beacons them
// to /api/click-hook so they land in the visitor_clicks table and show on
// the dashboard (which pages a visitor saw, where interest was, and where
// they left without ordering). All other clicks are ignored. Renders
// null: no UI, no design change.
//
// Privacy: for tel:/mailto:/WhatsApp targets only the kind is sent
// ('tel' / 'mailto' / 'whatsapp'), never the actual number or address.
// Other targets send the URL path only, never query strings.

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

type ClickType =
  | 'whatsapp'
  | 'call'
  | 'email'
  | 'pricing'
  | 'contact'
  | 'questionnaire'
  | 'chat'
  | 'quote'
  | 'page_view';

const QUOTE_PHRASES = [
  'get a quote',
  'start your project',
  'book',
  'free quote',
  'get started',
];

function sessionId(): string {
  try {
    let id = window.sessionStorage.getItem('dl-click-session');
    if (!id) {
      id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      window.sessionStorage.setItem('dl-click-session', id);
    }
    return id;
  } catch {
    return 'unknown';
  }
}

function referrerValue(): string {
  if (!document.referrer) return '';
  try {
    const ref = new URL(document.referrer);
    return `${ref.origin}${ref.pathname}`.slice(0, 200);
  } catch {
    return '';
  }
}

function sendEvent(payload: Record<string, string>): void {
  const body = JSON.stringify(payload);
  const sent =
    typeof navigator !== 'undefined' &&
    typeof navigator.sendBeacon === 'function' &&
    navigator.sendBeacon(
      '/api/click-hook',
      new Blob([body], { type: 'application/json' })
    );
  if (!sent) {
    void fetch('/api/click-hook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => undefined);
  }
}

function classify(
  el: HTMLElement
): { clickType: ClickType; target: string } | null {
  const anchor = el.closest('a') as HTMLAnchorElement | null;
  const href = anchor?.getAttribute('href') || '';
  const lowerHref = href.toLowerCase();

  if (lowerHref.includes('wa.me/') || lowerHref.includes('whatsapp')) {
    return { clickType: 'whatsapp', target: 'whatsapp' };
  }
  if (lowerHref.startsWith('tel:')) return { clickType: 'call', target: 'tel' };
  if (lowerHref.startsWith('mailto:')) {
    return { clickType: 'email', target: 'mailto' };
  }

  let path = '';
  if (href) {
    try {
      path = new URL(href, window.location.origin).pathname;
    } catch {
      path = '';
    }
  }
  if (path === '/pricing' || path.startsWith('/pricing/')) {
    return { clickType: 'pricing', target: path };
  }
  if (path === '/contact' || path.startsWith('/contact/')) {
    return { clickType: 'contact', target: path };
  }
  if (path === '/questionnaire' || path.startsWith('/questionnaire/')) {
    return { clickType: 'questionnaire', target: path };
  }

  const label = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const aria = (el.getAttribute('aria-label') || '').toLowerCase();
  const className =
    typeof el.className === 'string' ? el.className.toLowerCase() : '';
  if (
    label.includes('chat') ||
    aria.includes('chat') ||
    className.includes('chat')
  ) {
    return { clickType: 'chat', target: path || 'chat' };
  }
  if (QUOTE_PHRASES.some((phrase) => label.includes(phrase))) {
    return { clickType: 'quote', target: path || 'quote' };
  }
  return null;
}

export default function ClickHook() {
  const pathname = usePathname();

  // One page_view per path per session (mount + client-side navigation).
  useEffect(() => {
    if (!pathname) return;
    const timer = window.setTimeout(() => {
      try {
        const key = 'dl-pageviews';
        let seen: string[] = [];
        try {
          const parsed: unknown = JSON.parse(
            window.sessionStorage.getItem(key) || '[]'
          );
          if (Array.isArray(parsed)) {
            seen = parsed.filter((v): v is string => typeof v === 'string');
          }
        } catch {
          seen = [];
        }
        if (seen.includes(pathname)) return;
        seen.push(pathname);
        try {
          window.sessionStorage.setItem(key, JSON.stringify(seen.slice(-100)));
        } catch {
          // Storage unavailable: still send this one view.
        }
        sendEvent({
          click_type: 'page_view',
          label: (document.title || '').replace(/\s+/g, ' ').trim().slice(0, 80),
          page_path: pathname.slice(0, 200),
          target: pathname.slice(0, 200),
          referrer: referrerValue(),
          session_id: sessionId().slice(0, 80),
        });
      } catch {
        // Tracking must never break the page.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    let lastKey = '';
    let lastAt = 0;

    function onClick(event: MouseEvent) {
      try {
        const origin = event.target as HTMLElement | null;
        if (!origin || typeof origin.closest !== 'function') return;
        const el = origin.closest('a, button') as HTMLElement | null;
        if (!el) return;

        const hit = classify(el);
        if (!hit) return;

        const label = (el.textContent || '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 80);

        // Same click repeated within 2 seconds is sent only once.
        const key = `${hit.clickType}|${hit.target}|${label}|${window.location.pathname}`;
        const now = Date.now();
        if (key === lastKey && now - lastAt < 2000) return;
        lastKey = key;
        lastAt = now;

        sendEvent({
          click_type: hit.clickType,
          label,
          page_path: window.location.pathname.slice(0, 200),
          target: hit.target.slice(0, 200),
          referrer: referrerValue(),
          session_id: sessionId().slice(0, 80),
        });
      } catch {
        // Tracking must never break the visitor's click.
      }
    }

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
