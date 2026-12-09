// lib/ntfy.ts
// Best-effort ntfy.sh notifications for new form submissions.
//
// FREE — uses ntfy.sh, no account, no server, no webhook setup. The user
// only installs the free ntfy app on their phone and subscribes to one
// secret topic. Configure with one env var (Vercel → Project →
// Settings → Environment Variables, or .env.local for local dev):
//   NTFY_TOPIC — the secret topic name (a long random string, e.g.
//     agency-leads-<random>). Anyone who knows the topic can read the
//     messages, so it must stay secret and unguessable.
//
// Silently no-ops when the var is unset, and NEVER throws — an ntfy
// problem must never fail (or delay) a form submission.
// Call it after the existing save/email work, on the success path only.
export interface LeadNotification {
  /** Brand the lead came in under, e.g. 'DezignLoop'. */
  brand: string;
  /** Form the lead came from: 'Contact' | 'Questionnaire' | 'Booking'. */
  type: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  service?: string | null;
  /** Free-text message/notes from the submitter (first lines only). */
  message?: string | null;
}

const NTFY_TIMEOUT_MS = 8000;
const MAX_BODY_CHARS = 3500;

function firstLines(value: string | null | undefined, maxLines = 5): string {
  if (!value) return '—';
  const lines = value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, maxLines);
  return lines.length ? lines.join('\n') : '—';
}

/** Send one ntfy message about a new lead. Returns true on delivery, false otherwise. Never throws. */
export async function sendLeadNotification(
  notification: LeadNotification
): Promise<boolean> {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return false;
  // Only a plain topic slug is ever used — never a full URL or weird value.
  if (!/^[A-Za-z0-9_-]+$/.test(topic)) return false;

  try {
    const title = `New ${notification.type} lead — ${notification.brand}`;
    const body = [
      `Name: ${notification.name ?? '—'}`,
      `Email: ${notification.email ?? '—'}`,
      `Phone: ${notification.phone ?? '—'}`,
      `Service: ${notification.service ?? '—'}`,
      `Message: ${firstLines(notification.message)}`,
    ]
      .join('\n')
      .slice(0, MAX_BODY_CHARS);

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
