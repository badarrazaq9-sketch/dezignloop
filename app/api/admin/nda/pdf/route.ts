// app/api/admin/nda/pdf/route.ts
// Generate a branded NDA PDF from the admin panel "Create NDA" modal
// (same document design as TechCore Studio, rebranded for DezignLoop).
// Admin-only: the HMAC-signed admin session cookie is required. The
// uploaded logo (if any) is embedded into the PDF and never stored.
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/admin-auth';
import { generateNdaPdf } from '@/lib/pdf/nda';

export const runtime = 'nodejs';

function clean(value: FormDataEntryValue | null): string {
  if (typeof value !== 'string') return '';
  return value.trim();
}

function safeFileName(value: string) {
  return (
    value.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() ||
    'client'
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

  try {
    const formData = await request.formData();

    const companyName = clean(formData.get('companyName')) || 'DezignLoop';
    const website =
      clean(formData.get('website')) || 'https://www.dezignloop.com';
    const companyEmail = clean(formData.get('companyEmail'));
    const companyPhone = clean(formData.get('companyPhone'));
    const representative = clean(formData.get('representative'));
    const representativeTitle = clean(formData.get('representativeTitle'));
    const clientName = clean(formData.get('clientName'));
    const clientEmail = clean(formData.get('clientEmail'));
    const clientPhone = clean(formData.get('clientPhone'));
    const businessName = clean(formData.get('clientCompany'));
    const agreementTitle =
      clean(formData.get('ndaTitle')) || 'Non-Disclosure Agreement';
    const effectiveDate =
      clean(formData.get('effectiveDate')) ||
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    const projectPurpose = clean(formData.get('projectPurpose'));
    const term = clean(formData.get('term'));
    const governingLaw = clean(formData.get('governingLaw'));

    if (!clientName || !clientEmail) {
      return NextResponse.json(
        { success: false, error: 'Client name and client email are required.' },
        { status: 400 }
      );
    }

    const logo = formData.get('logo');
    let logoBuffer: Buffer | null = null;
    if (logo instanceof File && logo.size > 0) {
      if (logo.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, error: 'Logo must be smaller than 5 MB.' },
          { status: 400 }
        );
      }
      if (!logo.type.startsWith('image/')) {
        return NextResponse.json(
          { success: false, error: 'Logo must be an image.' },
          { status: 400 }
        );
      }
      logoBuffer = Buffer.from(await logo.arrayBuffer());
    }

    const pdfBuffer = await generateNdaPdf(
      {
        companyName,
        website,
        companyEmail,
        companyPhone,
        representative,
        representativeTitle,
        clientName,
        clientEmail,
        clientPhone,
        businessName,
        agreementTitle,
        effectiveDate,
        projectPurpose,
        term,
        governingLaw,
      },
      logoBuffer
    );

    const filename = `NDA-${safeFileName(clientName)}.pdf`;
    return new NextResponse(pdfBuffer as BodyInit, {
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
    console.error('NDA PDF generation error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate NDA PDF. Please try again.',
      },
      { status: 500 }
    );
  }
}
