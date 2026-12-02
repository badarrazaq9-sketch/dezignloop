// app/api/contact/route.ts
// Plain message-form submissions from the contact page → contact_messages
// table. Mirrors the book-session route: the message is saved to the
// database FIRST; the notification email to Kelley is best-effort
// afterwards, so a mail problem can never lose a message.
import { insertRow } from '@/lib/supabase-rest';
import { sendAdminEmail } from '@/lib/notify';

function clean(value: unknown, maxLength = 2000): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : null;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: 'Invalid request body' },
      { status: 400 }
    );
  }

  const name = clean(body.name, 200);
  const email = clean(body.email, 320);
  const phone = clean(body.phone, 100);
  const service = clean(body.service, 200) || 'Web Design';
  const message = clean(body.message);

  if (!name || !email || !isValidEmail(email) || !message) {
    return Response.json(
      {
        success: false,
        message: 'Name, email, and message are required',
      },
      { status: 400 }
    );
  }

  const result = await insertRow('contact_messages', {
    name,
    email,
    phone,
    service,
    message,
  });

  // Best-effort email to Kelley (ADMIN_NOTIFY_EMAIL when set, otherwise
  // kelleyjackson004@gmail.com — same as the questionnaire route).
  const emailSent = await sendAdminEmail(
    `New Contact Message - ${name}`,
    `New Contact Message\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nService: ${service}\n\nMessage:\n${message}\n\nFull details are in the admin dashboard.`
  );

  if (!result.ok) {
    // Database save failed. If the notification email reached Kelley the
    // lead is still captured; otherwise fail honestly so the visitor
    // can retry.
    if (result.configured || !emailSent) {
      return Response.json(
        {
          success: false,
          message: 'Something went wrong. Please try again later.',
        },
        { status: 500 }
      );
    }
    console.error('Contact message captured by email only — database not configured');
  }

  return Response.json({
    success: true,
    message: 'Message sent successfully. We will get back to you shortly.',
  });
}
