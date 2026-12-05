// app/api/admin/nda/route.ts
// Create an NDA signing link for a lead (same flow as TechCore Studio):
// a row in website_ndas with a random 64-hex token, and a public client
// URL /nda/<token> the client opens to read and sign. When a pending NDA
// already exists for the same lead, the existing link is returned instead
// of creating a duplicate.
//
// Lead types map to their Supabase tables; a leadId is optional — without
// one the NDA is a standalone record for the given client name/email
// (used for questionnaire submissions stored as files, which have no
// database row).
import { randomBytes } from 'crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  fetchRowById,
  fetchRowsWhere,
  insertRowReturning,
  missingTableFromError,
} from '@/lib/supabase-rest';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/admin-auth';

export const runtime = 'nodejs';

/** Admin-only guidance: the schema SQL creates this table. */
function tableSetupError(table: string): string {
  return `The ${table} table is not set up yet — run dezignloop-supabase-schema.sql in the Supabase SQL Editor.`;
}

/** Re-throw anything that is not a missing-table failure. */
function throwUnlessTableMissing(error: unknown): string {
  const missing = missingTableFromError(error);
  if (!missing) throw error;
  return missing;
}

const LEAD_TABLES: Record<string, string> = {
  popup: 'popup_leads',
  booking: 'book_sessions',
  contact: 'contact_messages',
  questionnaire: 'questionnaire_submissions',
};

function clean(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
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

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400 }
    );
  }

  const leadType = clean(body.leadType, 50) || 'popup';
  const leadIdRaw = body.leadId;
  const leadId =
    typeof leadIdRaw === 'number' && Number.isInteger(leadIdRaw) && leadIdRaw > 0
      ? leadIdRaw
      : null;
  const clientName = clean(body.clientName, 200);
  const clientEmail = clean(body.clientEmail, 320);

  if (!clientName || !clientEmail || !isValidEmail(clientEmail)) {
    return NextResponse.json(
      { success: false, error: 'A valid client name and email are required.' },
      { status: 400 }
    );
  }

  try {
    // When a lead row is given, confirm it exists before linking the NDA.
    // Each database step reports its own missing table, so a failure in
    // the lead lookup is never blamed on the NDA table (or vice versa).
    if (leadId !== null) {
      const table = LEAD_TABLES[leadType];
      if (!table) {
        return NextResponse.json(
          { success: false, error: 'Unknown lead type.' },
          { status: 400 }
        );
      }
      let lead: Record<string, unknown> | null;
      try {
        lead = await fetchRowById(table, leadId);
      } catch (err) {
        const missing = throwUnlessTableMissing(err);
        return NextResponse.json(
          { success: false, error: tableSetupError(missing) },
          { status: 500 }
        );
      }
      if (!lead) {
        return NextResponse.json(
          { success: false, error: 'Lead not found.' },
          { status: 404 }
        );
      }

      // Return the existing pending NDA instead of creating a duplicate.
      let existing: Record<string, unknown>[];
      try {
        existing = await fetchRowsWhere('website_ndas', {
          lead_id: leadId,
          status: 'pending',
        });
      } catch (err) {
        const missing = throwUnlessTableMissing(err);
        return NextResponse.json(
          { success: false, error: tableSetupError(missing) },
          { status: 500 }
        );
      }
      if (existing.length > 0) {
        const row = existing[0];
        const origin = new URL(request.url).origin;
        return NextResponse.json({
          success: true,
          existing: true,
          message: 'Existing pending NDA returned.',
          nda: {
            id: row.id,
            leadId,
            status: row.status,
            clientName: row.client_name,
            clientEmail: row.client_email,
            ndaVersion: row.nda_version,
            clientUrl: `${origin}/nda/${row.token}`,
          },
        });
      }
    }

    const token = randomBytes(32).toString('hex');
    let nda: Record<string, unknown>;
    try {
      nda = await insertRowReturning('website_ndas', {
        lead_id: leadId,
        lead_type: leadType,
        token,
        status: 'pending',
        client_name: clientName,
        client_email: clientEmail,
        nda_version: '1.0',
      });
    } catch (err) {
      const missing = throwUnlessTableMissing(err);
      return NextResponse.json(
        { success: false, error: tableSetupError(missing) },
        { status: 500 }
      );
    }

    const origin = new URL(request.url).origin;
    return NextResponse.json({
      success: true,
      existing: false,
      message: 'NDA created successfully.',
      nda: {
        id: nda.id,
        leadId,
        status: nda.status,
        clientName: nda.client_name,
        clientEmail: nda.client_email,
        ndaVersion: nda.nda_version,
        createdAt: nda.created_at,
        clientUrl: `${origin}/nda/${token}`,
      },
    });
  } catch (err) {
    // Anything else (network, auth, unexpected shape): log the detail
    // server-side and return a generic message — never leak internals.
    console.error('NDA creation failed:', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create the NDA signing link. Please try again.',
      },
      { status: 500 }
    );
  }
}
