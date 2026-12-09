// app/api/admin/leads/pdf/route.ts
// Generate a Project Requirements PDF for a questionnaire lead from the
// admin panel (same document as TechCore Studio's per-lead PDF, rebranded
// for DezignLoop). Admin-only: the HMAC-signed admin session cookie is
// required.
//
// The lead record is posted by the admin UI (it already has the row), so
// this works for both database rows (popup_leads) and questionnaire
// submissions stored as files (Vercel Blob), which have no database id.
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/admin-auth';
import { generateProjectPdf } from '@/lib/pdf/questionnaire';

export const runtime = 'nodejs';

function str(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function safeFileName(value: string) {
  return (
    value
      .replace(/[^a-zA-Z0-9-_ ]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 60) || 'Client'
  );
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE);
  if (!(await verifySessionToken(session?.value))) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  let body: { leadType?: unknown; record?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400 }
    );
  }

  const record =
    body.record && typeof body.record === 'object'
      ? (body.record as Record<string, unknown>)
      : {};
  const leadType = typeof body.leadType === 'string' ? body.leadType : '';

  const name = str(record.name);
  const email = str(record.email);
  if (!name || !email) {
    return NextResponse.json(
      { success: false, error: 'Lead name and email are required.' },
      { status: 400 }
    );
  }

  try {
    const pdfBuffer = await generateProjectPdf({
      id:
        typeof record.id === 'number' || typeof record.id === 'string'
          ? record.id
          : undefined,
      created_at: str(record.created_at) || str(record.received_at) || undefined,
      name,
      email,
      phone: str(record.phone) || undefined,
      business: str(record.business) || undefined,
      service: str(record.service) || undefined,
      budget: str(record.budget) || undefined,
      time_preference: str(record.time_preference) || undefined,
      notes: str(record.notes) || str(record.message) || undefined,
      source:
        leadType === 'questionnaire'
          ? 'Questionnaire submission (database)'
          : leadType === 'file'
            ? 'Questionnaire submission (file)'
            : 'Questionnaire lead',
    });

    const filename = `Website-Requirements-${safeFileName(name)}-${
      typeof record.id === 'number' || typeof record.id === 'string'
        ? record.id
        : 'file'
    }.pdf`;

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': String(pdfBuffer.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    // Log the detail server-side; the client gets a safe generic message.
    console.error('Project PDF generation failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate project PDF. Please try again.',
      },
      { status: 500 }
    );
  }
}
