// lib/discord.ts
// Best-effort Discord notifications for new form submissions.
//
// FREE — uses a Discord channel webhook, no paid service or account.
// Discord works in Pakistan (Telegram is blocked there). Configure with
// one env var (Vercel → Project → Settings → Environment Variables, or
// .env.local for local dev):
//   DISCORD_WEBHOOK_URL — webhook URL from a private Discord server
//     channel (Server Settings → Integrations → Webhooks → New Webhook).
//     The user creates the server + webhook on their phone and pastes
//     the URL into Vercel.
//
// Silently no-ops when the var is unset, and NEVER throws — a Discord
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

const DISCORD_TIMEOUT_MS = 8000;
const MAX_MESSAGE_CHARS = 1800; // Discord message content limit is 2000.

function firstLines(value: string | null | undefined, maxLines = 5): string {
  if (!value) return '—';
  const lines = value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, maxLines);
  return lines.length ? lines.join('\n') : '—';
}

/** Send one Discord message about a new lead. Returns true on delivery, false otherwise. Never throws. */
export async function sendLeadNotification(
  notification: LeadNotification
): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return false;
  if (
    !webhookUrl.startsWith('https://discord.com/api/webhooks/') &&
    !webhookUrl.startsWith('https://discordapp.com/api/webhooks/')
  ) {
    return false;
  }

  try {
    const text = [
      `New ${notification.type} lead — ${notification.brand}`,
      '',
      `Name: ${notification.name ?? '—'}`,
      `Email: ${notification.email ?? '—'}`,
      `Phone: ${notification.phone ?? '—'}`,
      `Service: ${notification.service ?? '—'}`,
      `Message: ${firstLines(notification.message)}`,
    ]
      .join('\n')
      .slice(0, MAX_MESSAGE_CHARS);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DISCORD_TIMEOUT_MS);
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text }),
        signal: controller.signal,
      });
      if (!res.ok) {
        console.error(
          'Discord notification failed:',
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
    console.error('Discord notification error:', err);
    return false;
  }
}
