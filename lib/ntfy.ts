// lib/ntfy.ts
// Best-effort ntfy.sh notifications for new form submissions.
//
// FREE — uses ntfy.sh, no account, no server, no webhook setup. The user
// only installs the free ntfy app on their phone and subscribes to one
// secret topic. Configure with one env var (Vercel → Project →
// Settings → Environment Variables, or .env.local for local dev):
//   NTFY_TOPIC — the secret topic name. Anyone who knows the topic can
//     read the messages, so it must stay secret and unguessable.
//
// PRIVACY RULE (user, Dec 9): the ntfy message carries ONLY the brand,
// the lead type, and the time — e.g. "New lead — DezignLoop — Contact
// form — 21:05". NEVER put a name, email, phone, service, or message
// text in an ntfy message. The full lead details go by EMAIL to Kelley
// Jackson and the seller Ryan (see lib/notify.ts and the form routes).
//
// No-ops (with a console.warn, never logging the value) when the var is
// unset or invalid, logs delivery on success, and NEVER throws — an ntfy
// problem must never fail (or delay) a form submission.
// Call it after the existing save/email work, on the success path only.
export interface LeadNotification {
  /** Brand the lead came in under, e.g. 'DezignLoop'. */
  brand: string;
  /** Form the lead came from: 'Contact' | 'Questionnaire' | 'Booking' | 'Popup'. */
  type: string;
  // Accepted for call-site compatibility only. These personal fields are
  // NEVER sent to ntfy (privacy rule above) — the helper ignores them.
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  service?: string | null;
  message?: string | null;
}

const NTFY_TIMEOUT_MS = 8000;

// Lead-type label as the user wants it shown in the ping.
const TYPE_LABELS: Record<string, string> = {
  Contact: 'Contact form',
  'Contact form': 'Contact form',
  Questionnaire: 'Questionnaire',
  Booking: 'Booking',
  Popup: 'Popup',
  Chat: 'Chat',
  'Chat Lead': 'Chat Lead',
  'Suspicious chat': 'Suspicious chat activity',
  Security: 'Security alert',
};

// Time in the user's local clock (Pakistan) — the phone ping reads e.g. 21:05.
function pkTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

/** Send one minimal ntfy ping about a new lead. Returns true on delivery, false otherwise. Never throws. */
export async function sendLeadNotification(
  notification: LeadNotification
): Promise<boolean> {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) {
    console.warn(
      'ntfy notification skipped: NTFY_TOPIC is not set — lead ping not sent'
    );
    return false;
  }
  // Only a plain topic slug is ever used — never a full URL or weird value.
  // Warn without ever logging the value itself (it is a secret).
  if (!/^[A-Za-z0-9_-]+$/.test(topic)) {
    console.warn(
      'ntfy notification skipped: NTFY_TOPIC is set but invalid (expected a plain topic slug) — lead ping not sent'
    );
    return false;
  }

  try {
    const typeLabel = TYPE_LABELS[notification.type] ?? notification.type;
    const title = notification.type.startsWith('Suspicious')
      ? `Suspicious activity — ${notification.brand}`
      : `New lead — ${notification.brand}`;
    const body = `${typeLabel} — ${pkTime()}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), NTFY_TIMEOUT_MS);
    try {
      const res = await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: 'POST',
        headers: {
          Title: title,
          Priority: 'high',
          Tags: 'briefcase',
        },
        body,
        signal: controller.signal,
      });
      if (!res.ok) {
        console.error(
          'ntfy notification failed:',
          res.status,
          await res.text().catch(() => '')
        );
        return false;
      }
      console.log(
        `ntfy notification delivered: ${notification.brand} — ${typeLabel}`
      );
      return true;
    } finally {
      clearTimeout(timeout);
    }
  } catch (err) {
    // Never let a notification problem break the form flow.
    console.error('ntfy notification error:', err);
    return false;
  }
}
