// app/api/questionnaire/route.ts
// Receives questionnaire submissions from /questionnaire.
//
// MODE (2026-12-05, TechCore-style): DATABASE FIRST with a graceful
// fallback. Submissions are saved to the `questionnaire_submissions`
// table in Supabase (same fields as the file-storage record), AND saved
// as a JSON file in Vercel Blob storage (lib/submission-store.ts), AND
// emailed to Kelley (ADMIN_NOTIFY_EMAIL when set, otherwise
// kelleyjackson004@gmail.com) with every answer listed one per line.
//
// The database save is best-effort on purpose: if the table does not
// exist yet (schema SQL not run) or the insert fails for any reason, the
// submission still goes through via email + file storage and returns
// success. A real lead is never 503'd and never lost because of the
// database. Only when ALL THREE captures fail does the submitter hear
// so (503) — exactly the previous behaviour.
//
// Per-service answers arrive in `message` as labeled lines (the form
// folds each service's questions into one text block); they are stored
// as-is in the `notes` column and shown in the admin detail view.
import { insertRowWithSourceFallback } from '@/lib/supabase-rest';
import { resolveSourceInfo } from '@/lib/source-tracking';
import { sendAdminEmail } from '@/lib/notify';
import { sendLeadNotification } from '@/lib/ntfy';
import { guardPublicApi, honeypotResponse } from '@/lib/security';
import {
  saveSubmission,
  type SubmissionRecord,
} from '@/lib/submission-store';

function clean(value: unknown, maxLength = 2000): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : null;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const guard = guardPublicApi(request, 'questionnaire', 5);
  if (guard) return guard;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: 'Invalid request body' },
      { status: 400 }
    );
  }

  const trap = honeypotResponse(body, 'questionnaire', request);
  if (trap) return trap;

  const name = clean(body.name ?? body.fullName, 200);
  const email = clean(body.email, 320);
  if (!name || !email || !isValidEmail(email)) {
    return Response.json(
      {
        success: false,
        message: 'Please provide your name and a valid email address.',
      },
      { status: 400 }
    );
  }

  const business = clean(body.business ?? body.businessName, 500);
  const service = clean(body.service, 500);
  const notes = clean(body.message ?? body.notes);

  const record: SubmissionRecord = {
    received_at: new Date().toISOString(),
    name,
    email,
    phone: clean(body.phone, 100),
    business,
    service,
    budget: clean(body.budget, 200),
    time_preference: clean(body.time_preference ?? body.timePreference, 200),
    notes,
  };

  // Source tracking (UTM + referrer, classified): frontend fields win,
  // Referer header fills the landing page + UTM when they are absent.
  const sourceInfo = resolveSourceInfo(body, request);

  // 1) Database first (TechCore-style). Best-effort by design: a missing
  // table or failed insert is logged server-side and the submission
  // continues to the captures below instead of failing the lead.
  let dbSaved = false;
  try {
    const result = await insertRowWithSourceFallback(
      'questionnaire_submissions',
      {
        name: record.name,
        email: record.email,
        phone: record.phone,
        business: record.business,
        service: record.service,
        budget: record.budget,
        time_preference: record.time_preference,
        notes: record.notes,
      },
      sourceInfo
    );
    dbSaved = result.ok;
    if (!result.ok) {
      console.error(
        'Questionnaire DB save failed (table may not exist yet — submission continues via email + file storage) for submitter:',
        email
      );
    }
  } catch (err) {
    console.error(
      'Questionnaire DB save threw (submission continues via email + file storage) for submitter:',
      email,
      err
    );
  }

  // 2) File storage (additional capture): save the submission as a JSON
  // file in Vercel Blob so it can be downloaded from the admin panel as
  // CSV. Silently skipped when the Blob token is not set yet — the email
  // below remains a capture either way.
  const stored = await saveSubmission(record);

  // 3) Email: send every submitted field to Kelley, one per line.
  const text = [
    'New questionnaire submission from dezignloop.com',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${record.phone ?? '—'}`,
    `Business: ${business ?? '—'}`,
    `Service needed: ${service ?? '—'}`,
    `Budget: ${record.budget ?? '—'}`,
    `Timeline: ${record.time_preference ?? '—'}`,
    `Notes: ${notes ?? '—'}`,
  ].join('\n');

  const sent = await sendAdminEmail(`New questionnaire lead: ${name}`, text);
  if (!sent) {
    console.error(
      'Questionnaire email failed for submitter:',
      email,
      dbSaved ? '(lead is safe in the database)' : stored ? '(lead is safe in file storage)' : '(no capture succeeded)'
    );
  }

  if (!dbSaved && !stored && !sent) {
    // Never fake a success: only when ALL captures failed (the database
    // insert, the email, and the file save) does the submitter hear so.
    console.error(
      'Questionnaire submission could not be captured anywhere (DB, email, file all failed) for submitter:',
      email
    );
    return Response.json(
      {
        success: false,
        message:
          'Submissions are temporarily unavailable. Please email support@dezignloop.com instead.',
      },
      { status: 503 }
    );
  }

  // Best-effort ntfy notification (free). Never throws and never
  // affects the response — see lib/ntfy.ts.
  await sendLeadNotification({
    brand: 'DezignLoop',
    type: 'Questionnaire',
    name,
    email,
    phone: record.phone,
    service,
    message: notes,
  });

  return Response.json({
    success: true,
    message: 'Thanks! Your answers are in — our team will reach out shortly.',
  });
}
