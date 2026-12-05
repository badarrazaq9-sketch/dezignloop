// app/nda/[token]/page.tsx
// Public NDA signing page. The client opens the link the admin sends
// (/nda/<token>), reads the agreement, and signs by typing their full
// name. The token is the only credential — it is a 64-hex-char random
// value stored in the website_ndas table — so this page is not linked
// from the nav or sitemap, and /nda/ is disallowed in robots.ts.
//
// The section text below mirrors the defaults used by the NDA PDF
// generator (lib/pdf/nda.ts). The NDA record itself stores no custom
// purpose/term/governing-law, so the defaults are what the client signs.
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

type NdaData = {
  id: number;
  createdAt: string;
  status: string;
  clientName: string | null;
  clientEmail: string | null;
  ndaVersion: string;
  signedAt: string | null;
};

type LeadData = {
  name?: string | null;
  business_name?: string | null;
  service?: string | null;
};

type CompanyData = {
  name: string;
  website: string;
  email: string;
  representative: string;
  title: string;
};

const DEFAULT_TERM =
  'This Agreement shall remain in effect for three (3) years from the Effective Date.';

const DEFAULT_GOVERNING_LAW =
  'This Agreement shall be governed by and construed in accordance with the laws of the United States and the applicable state jurisdiction. Any disputes arising under this Agreement shall be subject to the jurisdiction of the appropriate courts within such state.';

const DEFAULT_PURPOSE =
  'The Parties wish to explore a potential business relationship. During these discussions, either Party may disclose confidential or proprietary information. The purpose of this Agreement is to protect such information from unauthorized use or disclosure.';

function getSections(
  companyName: string,
  clientName: string,
  purpose: string | null
): { number: string; title: string; body: string }[] {
  return [
    {
      number: '01',
      title: 'Parties',
      body: `This Non-Disclosure Agreement ("Agreement") is entered into between ${companyName} ("Company") and ${clientName} ("Client").`,
    },
    {
      number: '02',
      title: 'Purpose',
      body: purpose || DEFAULT_PURPOSE,
    },
    {
      number: '03',
      title: 'Definition of Confidential Information',
      body: 'Confidential Information includes, but is not limited to, business plans, project concepts, software architecture, source code, technical documentation, UI/UX designs, wireframes, Figma designs, prototypes, user flows, product roadmaps, financial information, customer information, login credentials, APIs, trade secrets, marketing strategies, and any other information disclosed in written, electronic, verbal, or any other form that is identified as confidential or would reasonably be considered confidential.',
    },
    {
      number: '04',
      title: 'Confidentiality Obligations',
      body: 'Each Party agrees to maintain the confidentiality of all Confidential Information, use Confidential Information solely for evaluating and discussing the proposed project, not disclose Confidential Information to any third party without prior written consent, and take reasonable measures to protect Confidential Information from unauthorized access, use, or disclosure.',
    },
    {
      number: '05',
      title: 'Exclusions',
      body: 'This Agreement shall not apply to information that is or becomes publicly available through no breach of this Agreement; was lawfully known by the receiving Party before disclosure; is independently developed without reference to the Confidential Information; is lawfully obtained from a third party without confidentiality restrictions; or must be disclosed pursuant to applicable law or a valid court order.',
    },
    {
      number: '06',
      title: 'Ownership',
      body: 'All Confidential Information shall remain the sole property of the disclosing Party. Nothing contained in this Agreement shall be interpreted as granting any license, ownership rights, or intellectual property rights to the receiving Party.',
    },
    {
      number: '07',
      title: 'Term',
      body: DEFAULT_TERM,
    },
    {
      number: '08',
      title: 'Return or Destruction',
      body: 'Upon written request of the disclosing Party, the receiving Party shall promptly return or securely destroy all Confidential Information, including copies, summaries, notes, and electronic records, and certify such destruction if requested.',
    },
    {
      number: '09',
      title: 'Remedies',
      body: 'Any unauthorized use or disclosure of Confidential Information shall constitute a breach of this Agreement. The disclosing Party shall be entitled to seek all remedies available under applicable law, including injunctive relief and monetary damages, where appropriate.',
    },
    {
      number: '10',
      title: 'Governing Law',
      body: DEFAULT_GOVERNING_LAW,
    },
  ];
}

export default function NdaSigningPage() {
  const params = useParams();
  const token = typeof params.token === 'string' ? params.token : '';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nda, setNda] = useState<NdaData | null>(null);
  const [lead, setLead] = useState<LeadData | null>(null);
  const [company, setCompany] = useState<CompanyData | null>(null);

  const [signature, setSignature] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [signing, setSigning] = useState(false);
  const [signError, setSignError] = useState('');
  const [signedAt, setSignedAt] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setError('This signing link is invalid.');
      return;
    }

    async function loadNda() {
      try {
        const response = await fetch(
          `/api/admin/nda/${encodeURIComponent(token)}`,
          { cache: 'no-store' }
        );
        const data = await response.json();

        if (!response.ok) {
          setError(
            data?.error || 'This NDA could not be found or the link is invalid.'
          );
          return;
        }

        setNda(data.nda);
        setLead(data.lead);
        setCompany(data.company);
        if (data.nda?.status === 'signed') {
          setSignedAt(data.nda.signedAt);
        }
      } catch {
        setError('Something went wrong loading this NDA. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadNda();
  }, [token]);

  async function signNda() {
    if (!signature.trim()) {
      setSignError('Please type your full name to sign.');
      return;
    }
    if (!accepted) {
      setSignError('Please confirm you have read and agree to the terms.');
      return;
    }

    setSigning(true);
    setSignError('');

    try {
      const response = await fetch(
        `/api/admin/nda/${encodeURIComponent(token)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ signature: signature.trim() }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        setSignError(data?.error || 'Unable to record your signature.');
        return;
      }

      setSignedAt(data.signedAt);
      if (nda) setNda({ ...nda, status: 'signed' });
    } catch {
      setSignError('Something went wrong. Please try again.');
    } finally {
      setSigning(false);
    }
  }

  const isSigned = nda?.status === 'signed' || signedAt !== null;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="block mb-8">
          <img
            src="/assets/logob.png"
            alt="DezignLoop"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {loading && <p className="text-gray-500">Loading your NDA&hellip;</p>}

        {!loading && error && (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold mb-3">NDA not found</h1>
            <p className="text-gray-600 leading-relaxed">{error}</p>
            <p className="text-gray-500 text-sm mt-4">
              If you believe this link should work, please contact us at{' '}
              <a
                href="mailto:support@dezignloop.com"
                className="text-primary hover:underline"
              >
                support@dezignloop.com
              </a>
              .
            </p>
          </div>
        )}

        {!loading && !error && nda && company && (
          <>
            <h1 className="text-3xl font-bold mb-2">Non-Disclosure Agreement</h1>
            <p className="text-gray-500 text-sm mb-8">
              Version {nda.ndaVersion} &middot; Prepared for {nda.clientName || 'Client'}
              {lead?.business_name ? ` (${lead.business_name})` : ''} &middot;{' '}
              {company.name}
            </p>

            {isSigned ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
                <h2 className="text-xl font-bold text-green-700 mb-2">
                  This NDA has been signed
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Thank you, {nda.clientName}. Your signature was recorded
                  {signedAt
                    ? ` on ${new Date(signedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}`
                    : ''}
                  . {company.representative}, {company.title} at {company.name}, has
                  been notified. If you need a copy, please email{' '}
                  <a
                    href={`mailto:${company.email}`}
                    className="text-primary hover:underline"
                  >
                    {company.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-gray-200 bg-white p-8 mb-8 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-400 mb-6">
                    Confidential business document
                  </p>
                  {getSections(
                    company.name,
                    nda.clientName || 'Client',
                    lead?.service ?? null
                  ).map((section) => (
                    <div key={section.number} className="mb-6 last:mb-0">
                      <h2 className="font-bold mb-1">
                        <span className="text-primary mr-2">{section.number}</span>
                        {section.title}
                      </h2>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                  <h2 className="text-xl font-bold mb-1">Sign this agreement</h2>
                  <p className="text-gray-500 text-sm mb-6">
                    By signing below, you acknowledge that you have read,
                    understood, and agree to be bound by the terms above.
                  </p>

                  <label className="block text-sm text-gray-700 mb-1">
                    Full name (your electronic signature)
                  </label>
                  <input
                    type="text"
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    placeholder={nda.clientName || 'Your full name'}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary text-sm mb-4"
                  />

                  <label className="flex items-start gap-3 text-sm text-gray-700 mb-6 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="mt-0.5 accent-[#1C9FF0]"
                    />
                    I have read the Non-Disclosure Agreement above and agree to
                    its terms.
                  </label>

                  {signError && (
                    <p className="text-red-600 text-sm mb-4">{signError}</p>
                  )}

                  <button
                    onClick={signNda}
                    disabled={signing}
                    className="px-8 py-3 bg-primary text-white rounded-full font-semibold hover:opacity-90 transition-all disabled:opacity-50"
                  >
                    {signing ? 'Signing…' : 'Sign NDA'}
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}
