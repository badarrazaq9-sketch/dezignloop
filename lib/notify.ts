// lib/notify.ts
// Best-effort email notifications for new website leads.
// Uses EMAIL_USER / EMAIL_PASSWORD (Gmail) when configured; silently
// no-ops when they are not, and never throws — an email problem must
// never lose a lead that was already saved to the database.
import nodemailer from 'nodemailer';

/** Full lead-details email recipients (user rule, Dec 9): Kelley Jackson
 * and the seller Ryan get every lead email, alongside any existing
 * recipient. Brand-wise routing later; for now Kelley + Ryan for all forms. */
export const KELLEY_EMAIL = 'kelleyjackson004@gmail.com';
export const SELLER_EMAIL = 'ryan@dezignloop.com';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendEmail(options: {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
}): Promise<boolean> {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;
  if (!user || !pass) return false;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
      tls: { rejectUnauthorized: false },
    });
    await transporter.sendMail({
      from: `"DezignLoop Website" <${user}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    });
    return true;
  } catch (err) {
    console.error('Email send failed:', err);
    return false;
  }
}

/** Send a notification email to the site owner (EMAIL_USER inbox),
 * plus Kelley Jackson and the seller Ryan (user rule, Dec 9). */
export async function notifyAdmin(
  subject: string,
  html: string
): Promise<boolean> {
  const user = process.env.EMAIL_USER;
  if (!user) return false;
  // Keep the existing inbox recipient; add Kelley + Ryan (deduped).
  const to = [...new Set([user, KELLEY_EMAIL, SELLER_EMAIL])];
  return sendEmail({ to, subject, html });
}

/**
 * Send a plain-text email to the admin notification address:
 * ADMIN_NOTIFY_EMAIL when set, otherwise Kelley's inbox — plus Kelley
 * herself and the seller Ryan (user rule, Dec 9), deduped so nobody
 * gets the same email twice.
 * Returns false when email is not configured or the send fails.
 */
export async function sendAdminEmail(
  subject: string,
  text: string
): Promise<boolean> {
  const base = process.env.ADMIN_NOTIFY_EMAIL || 'kelleyjackson004@gmail.com';
  const to = [...new Set([base, KELLEY_EMAIL, SELLER_EMAIL])];
  return sendEmail({ to, subject, text });
}
