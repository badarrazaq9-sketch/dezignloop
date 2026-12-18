// app/api/admin/nda/[token]/route.ts
// Public NDA signing API — no admin session required (the token is the
// only credential, same as TechCore Studio). GET loads the NDA + lead +
// company details for the signing page; POST records the client's typed
// signature. Only a pending NDA can be signed, and only once — the update
// is conditional on the status still being "pending".
import { NextRequest, NextResponse } from 'next/server';
import {
  fetchRowById,
  fetchRowsWhere,
  missingTableFromError,
  updateRows,
} from '@/lib/supabase-rest';

export const runtime = 'nodejs';
import { guardPublicApi, rateLimit } from '@/lib/security';

/**
 * The NDA table has not been created yet (schema never run): the signing
 * service is down for setup, not "link invalid". Public-facing, so no
 * schema details leak — the admin dashboard names the table instead.
 */
function serviceUnavailable() {
  return NextResponse.json(
    {
      error:
        'The signing service is temporarily unavailable. Please try again later or contact support@dezignloop.com.',
    },
    { status: 503 }
  );
}

const LEAD_TABLES: Record<string, string> = {
  popup: 'popup_leads',
  booking: 'book_sessions',
  contact: 'contact_messages',
  questionnaire: 'questionnaire_submissions',
};

const COMPANY = {
  name: 'DezignLoop',
  website: 'https://www.dezignloop.com',
  email: 'support@dezignloop.com',
  representative: 'Authorized Representative',
  title: 'Authorized Representative',
};

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  if (!rateLimit(_request, 'nda-view', 120)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }
  try {
    const { token } = await context.params;
    if (!token) {
      return NextResponse.json(
        { error: 'NDA token is required' },
        { status: 400 }
      );
    }

    const ndas = await fetchRowsWhere('website_ndas', { token }, 1);
    const nda = ndas.length > 0 ? ndas[0] : null;
    if (!nda) {
      return NextResponse.json(
        { error: 'NDA not found or link is invalid' },
        { status: 404 }
      );
    }

    let lead: Record<string, unknown> | null = null;
    const leadId = nda.lead_id;
    const leadType =
      typeof nda.lead_type === 'string' ? nda.lead_type : '';
    if (leadId !== null && leadId !== undefined && LEAD_TABLES[leadType]) {
      try {
        lead = await fetchRowById(LEAD_TABLES[leadType], Number(leadId));
      } catch (err) {
        console.error('Lead lookup error:', err);
      }
    }

    return NextResponse.json({
      nda: {
        id: nda.id,
        createdAt: nda.created_at,
        status: nda.status,
        clientName: nda.client_name,
        clientEmail: nda.client_email,
        ndaVersion: nda.nda_version,
        signedAt: nda.signed_at,
      },
      lead: lead
        ? {
            name: lead.name ?? null,
            business_name: lead.business ?? null,
            service: lead.service ?? null,
          }
        : null,
      company: COMPANY,
    });
  } catch (error) {
    console.error('Public NDA API error:', error);
    if (missingTableFromError(error) === 'website_ndas') {
      return serviceUnavailable();
    }
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const guard = guardPublicApi(request, 'nda-sign', 10);
  if (guard) return guard;
  try {
    const { token } = await context.params;
    if (!token) {
      return NextResponse.json(
        { error: 'NDA token is required' },
        { status: 400 }
      );
    }

    let body: { signature?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid request' },
        { status: 400 }
      );
    }

    const signature =
      typeof body?.signature === 'string' ? body.signature.trim() : '';
    if (!signature) {
      return NextResponse.json(
        { error: 'Please type your full name to sign.' },
        { status: 400 }
      );
    }

    const ndas = await fetchRowsWhere('website_ndas', { token }, 1);
    const nda = ndas.length > 0 ? ndas[0] : null;
    if (!nda) {
      return NextResponse.json(
        { error: 'NDA not found or link is invalid' },
        { status: 404 }
      );
    }
    if (nda.status !== 'pending') {
      return NextResponse.json(
        { error: 'This NDA has already been signed.' },
        { status: 409 }
      );
    }

    const signedAt = new Date().toISOString();
    const updated = await updateRows(
      'website_ndas',
      { token, status: 'pending' },
      { status: 'signed', signed_at: signedAt }
    );
    if (!updated) {
      return NextResponse.json(
        { error: 'This NDA has already been signed.' },
        { status: 409 }
      );
    }

    console.log(
      `NDA signed: id=${nda.id} client="${nda.client_name}" signature="${signature}"`
    );

    return NextResponse.json({
      success: true,
      status: 'signed',
      signedAt,
    });
  } catch (error) {
    console.error('Public NDA sign error:', error);
    if (missingTableFromError(error) === 'website_ndas') {
      return serviceUnavailable();
    }
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}
