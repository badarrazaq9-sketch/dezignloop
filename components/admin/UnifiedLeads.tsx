// components/admin/UnifiedLeads.tsx
// Unified leads dashboard for the DezignLoop admin panel — the same layout
// TechCore Studio uses: stat cards, search + type filter + sort, one
// unified table for every lead type, a sectioned lead detail view, and
// per-lead NDA / Project PDF / Email / Call actions.
//
// Lead types (rows are loaded on the server and passed in as props):
//   popup          popup_leads (exit-intent audit popup, Supabase)
//   questionnaire  questionnaire_submissions (questionnaire form, Supabase)
//   file           questionnaire submissions saved as files (Vercel Blob)
//   booking        book_sessions (strategy-session bookings, Supabase)
//   contact        contact_messages (contact form, Supabase)
'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import NdaModal, { type NdaLead } from '@/components/admin/NdaModal';

export type LeadKind = 'popup' | 'questionnaire' | 'file' | 'booking' | 'contact';

type LeadTypeFilter = 'all' | LeadKind;
type SortOrder = 'newest' | 'oldest';

export type UnifiedLead = {
  key: string;
  kind: LeadKind;
  id: number | null;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  category: string;
  secondary: string;
  raw: Record<string, unknown>;
};

function str(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function num(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) return Number(value);
  return null;
}

function mapPopupRows(rows: Record<string, unknown>[]): UnifiedLead[] {
  return rows.map((row, index) => ({
    key: `popup-${String(row.id ?? index)}`,
    kind: 'popup' as const,
    id: num(row.id),
    created_at: str(row.created_at),
    name: str(row.name) || 'Unknown Client',
    email: str(row.email),
    phone: str(row.phone),
    business: '—',
    category: str(row.service) || 'Questionnaire',
    secondary: str(row.budget) || 'Questionnaire lead',
    raw: row,
  }));
}

function mapDbRows(rows: Record<string, unknown>[]): UnifiedLead[] {
  return rows.map((row, index) => ({
    key: `dbq-${String(row.id ?? index)}`,
    kind: 'questionnaire' as const,
    id: num(row.id),
    created_at: str(row.created_at),
    name: str(row.name) || 'Unknown Client',
    email: str(row.email),
    phone: str(row.phone),
    business: str(row.business) || '—',
    category: str(row.service) || 'Questionnaire',
    secondary: str(row.budget) || 'Questionnaire submission',
    raw: row,
  }));
}

function mapFileRows(rows: Record<string, unknown>[]): UnifiedLead[] {
  return rows.map((row, index) => ({
    key: `file-${str(row.received_at) || index}`,
    kind: 'file' as const,
    id: null,
    created_at: str(row.received_at),
    name: str(row.name) || 'Unknown Client',
    email: str(row.email),
    phone: str(row.phone),
    business: str(row.business) || '—',
    category: str(row.service) || 'Questionnaire',
    secondary: str(row.budget) || 'Questionnaire submission',
    raw: row,
  }));
}

function mapBookingRows(rows: Record<string, unknown>[]): UnifiedLead[] {
  return rows.map((row, index) => ({
    key: `booking-${String(row.id ?? index)}`,
    kind: 'booking' as const,
    id: num(row.id),
    created_at: str(row.created_at),
    name: str(row.name) || 'Unknown Client',
    email: str(row.email),
    phone: str(row.phone),
    business: '—',
    category: str(row.service) || 'Booking',
    secondary: str(row.message) || 'Strategy session booking',
    raw: row,
  }));
}

function mapContactRows(rows: Record<string, unknown>[]): UnifiedLead[] {
  return rows.map((row, index) => ({
    key: `contact-${String(row.id ?? index)}`,
    kind: 'contact' as const,
    id: num(row.id),
    created_at: str(row.created_at),
    name: str(row.name) || 'Unknown Contact',
    email: str(row.email),
    phone: str(row.phone),
    business: '—',
    category: str(row.service) || 'General Inquiry',
    secondary: str(row.message) || 'Contact form submission',
    raw: row,
  }));
}

const KIND_LABEL: Record<LeadKind, string> = {
  popup: 'Popup',
  questionnaire: 'Questionnaire',
  file: 'Questionnaire File',
  booking: 'Booking',
  contact: 'Contact',
};

const KIND_BADGE: Record<LeadKind, string> = {
  popup: 'bg-blue-50 text-blue-700',
  questionnaire: 'bg-cyan-50 text-cyan-700',
  file: 'bg-violet-50 text-violet-700',
  booking: 'bg-amber-50 text-amber-700',
  contact: 'bg-emerald-50 text-emerald-700',
};

function formatDate(date?: string) {
  if (!date) return '—';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

function formatShortDate(date?: string) {
  if (!date) return '—';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString([], { dateStyle: 'medium' });
}

function formatRelative(date?: string) {
  if (!date) return '—';
  const parsed = new Date(date).getTime();
  if (Number.isNaN(parsed)) return '—';
  const seconds = Math.floor((Date.now() - parsed) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatShortDate(date);
}

function slugify(value: string) {
  return (
    value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') ||
    'client'
  );
}

export default function UnifiedLeads({
  popupLeads,
  bookSessions,
  questionnaireFiles,
  questionnaireDb,
  contactMessages,
}: {
  popupLeads: Record<string, unknown>[];
  bookSessions: Record<string, unknown>[];
  questionnaireFiles: Record<string, unknown>[];
  questionnaireDb: Record<string, unknown>[];
  contactMessages: Record<string, unknown>[];
}) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [leadType, setLeadType] = useState<LeadTypeFilter>('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [selected, setSelected] = useState<UnifiedLead | null>(null);
  const [ndaOpen, setNdaOpen] = useState(false);
  const [ndaLead, setNdaLead] = useState<NdaLead | null>(null);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [actionError, setActionError] = useState('');
  const [ndaLink, setNdaLink] = useState<{ url: string; existing: boolean } | null>(null);
  const [creatingNdaLink, setCreatingNdaLink] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const allLeads = useMemo<UnifiedLead[]>(() => {
    const dbRows = mapDbRows(questionnaireDb);
    // A submission saved to the database is also saved as a Blob file
    // (dual capture). Show it once: hide the file row when a database
    // row matches it (same email + service, received within 10 minutes).
    // File rows with no database match (the database was down when they
    // were submitted, or older files) keep showing.
    const fileRows = mapFileRows(questionnaireFiles).filter((fileRow) => {
      const fileTime = new Date(fileRow.created_at).getTime();
      if (!fileRow.email || Number.isNaN(fileTime)) return true;
      return !dbRows.some((dbRow) => {
        const dbTime = new Date(dbRow.created_at).getTime();
        return (
          dbRow.email.toLowerCase() === fileRow.email.toLowerCase() &&
          dbRow.category === fileRow.category &&
          !Number.isNaN(dbTime) &&
          Math.abs(dbTime - fileTime) <= 10 * 60 * 1000
        );
      });
    });
    return [
      ...mapPopupRows(popupLeads),
      ...dbRows,
      ...fileRows,
      ...mapBookingRows(bookSessions),
      ...mapContactRows(contactMessages),
    ];
  }, [popupLeads, questionnaireDb, questionnaireFiles, bookSessions, contactMessages]);

  const counts = useMemo(() => {
    const byKind: Record<LeadKind, number> = {
      popup: 0,
      questionnaire: 0,
      file: 0,
      booking: 0,
      contact: 0,
    };
    for (const lead of allLeads) byKind[lead.kind] += 1;
    return { total: allLeads.length, ...byKind };
  }, [allLeads]);

  // Services offered in questionnaire submissions (database + files),
  // for the service filter below.
  const services = useMemo(() => {
    const found = new Set<string>();
    for (const lead of allLeads) {
      if (
        (lead.kind === 'questionnaire' || lead.kind === 'file') &&
        lead.category
      ) {
        found.add(lead.category);
      }
    }
    return [...found].sort();
  }, [allLeads]);

  const latestLead = useMemo(() => {
    let latest: UnifiedLead | null = null;
    for (const lead of allLeads) {
      const time = new Date(lead.created_at).getTime();
      if (Number.isNaN(time)) continue;
      if (!latest || time > new Date(latest.created_at).getTime()) latest = lead;
    }
    return latest;
  }, [allLeads]);

  const filteredLeads = useMemo(() => {
    const query = search.toLowerCase().trim();
    let results = [...allLeads];
    if (leadType !== 'all') {
      results = results.filter((lead) => lead.kind === leadType);
    }
    if (serviceFilter !== 'all') {
      results = results.filter((lead) => lead.category === serviceFilter);
    }
    if (query) {
      results = results.filter((lead) =>
        [
          lead.name,
          lead.email,
          lead.phone,
          lead.business,
          lead.category,
          lead.secondary,
          str(lead.raw.message),
          str(lead.raw.notes),
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query))
      );
    }
    results.sort((a, b) => {
      const first = new Date(a.created_at).getTime();
      const second = new Date(b.created_at).getTime();
      return sortOrder === 'newest' ? second - first : first - second;
    });
    return results;
  }, [allLeads, search, leadType, serviceFilter, sortOrder]);

  function openNdaForLead(lead: UnifiedLead) {
    setNdaLead({
      id: lead.id,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      business: lead.business === '—' ? '' : lead.business,
      service: lead.category,
      notes: str(lead.raw.notes) || str(lead.raw.message),
    });
    setNdaOpen(true);
  }

  function openStandaloneNda() {
    setNdaLead(null);
    setNdaOpen(true);
  }

  function closeNda() {
    setNdaOpen(false);
    setNdaLead(null);
  }

  function openLead(lead: UnifiedLead) {
    setSelected(lead);
    setNdaLink(null);
    setLinkCopied(false);
    setActionError('');
  }

  function closeDetails() {
    setSelected(null);
    setNdaLink(null);
    setActionError('');
  }

  async function downloadProjectPdf(lead: UnifiedLead) {
    setActionError('');
    setPdfBusy(true);
    try {
      const response = await fetch('/api/admin/leads/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadType: lead.kind, record: lead.raw }),
      });
      if (response.status === 401) {
        window.location.href = '/admin/login';
        return;
      }
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || 'Unable to generate the project PDF.');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `Project-Requirements-${slugify(lead.name)}-${lead.id ?? 'file'}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Unable to generate the project PDF.'
      );
    } finally {
      setPdfBusy(false);
    }
  }

  async function createNdaSigningLink(lead: UnifiedLead) {
    setActionError('');
    setNdaLink(null);
    setLinkCopied(false);
    setCreatingNdaLink(true);
    try {
      const response = await fetch('/api/admin/nda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType: lead.kind,
          leadId: lead.id,
          clientName: lead.name,
          clientEmail: lead.email,
          businessName: lead.business === '—' ? undefined : lead.business,
        }),
      });
      const data = await response.json().catch(() => null);
      if (response.status === 401) {
        window.location.href = '/admin/login';
        return;
      }
      if (!response.ok) {
        throw new Error(data?.error || 'Unable to create the NDA signing link.');
      }
      setNdaLink({ url: data.nda.clientUrl, existing: Boolean(data.existing) });
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : 'Unable to create the NDA signing link.'
      );
    } finally {
      setCreatingNdaLink(false);
    }
  }

  async function copyNdaLink() {
    if (!ndaLink) return;
    try {
      await navigator.clipboard.writeText(ndaLink.url);
      setLinkCopied(true);
    } catch {
      setActionError('Could not copy the link — copy it from the box below.');
    }
  }

  if (selected) {
    return (
      <>
        <LeadDetail
          lead={selected}
          onBack={closeDetails}
          onNda={() => openNdaForLead(selected)}
          onPdf={() => downloadProjectPdf(selected)}
          pdfBusy={pdfBusy}
          onCreateNdaLink={() => createNdaSigningLink(selected)}
          creatingNdaLink={creatingNdaLink}
          ndaLink={ndaLink}
          onCopyNdaLink={copyNdaLink}
          linkCopied={linkCopied}
          actionError={actionError}
        />
        <NdaModal open={ndaOpen} lead={ndaLead} onClose={closeNda} />
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Leads"
          value={String(counts.total)}
          description="All enquiries"
          accent="dark"
        />
        <StatCard
          title="Questionnaire"
          value={String(counts.popup + counts.questionnaire + counts.file)}
          description="Popup + questionnaire submissions"
          accent="blue"
        />
        <StatCard
          title="Bookings"
          value={String(counts.booking)}
          description="Strategy session bookings"
          accent="amber"
        />
        <StatCard
          title="Contact Messages"
          value={String(counts.contact)}
          description="Contact form submissions"
          accent="green"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
        <div className="p-3">
          <div className="flex flex-col xl:flex-row xl:items-center gap-3">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                Search
              </span>
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, email, company, service..."
                className="w-full h-12 pl-20 pr-4 rounded-xl bg-gray-50 border border-gray-200 text-sm outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition"
              />
            </div>

            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 overflow-x-auto">
              <FilterButton active={leadType === 'all'} onClick={() => setLeadType('all')}>
                All Leads <span>{counts.total}</span>
              </FilterButton>
              <FilterButton
                active={leadType === 'popup'}
                onClick={() => setLeadType('popup')}
              >
                Popup <span>{counts.popup}</span>
              </FilterButton>
              <FilterButton
                active={leadType === 'questionnaire'}
                onClick={() => setLeadType('questionnaire')}
              >
                Questionnaire <span>{counts.questionnaire}</span>
              </FilterButton>
              <FilterButton
                active={leadType === 'file'}
                onClick={() => setLeadType('file')}
              >
                Questionnaire Files <span>{counts.file}</span>
              </FilterButton>
              <FilterButton
                active={leadType === 'booking'}
                onClick={() => setLeadType('booking')}
              >
                Bookings <span>{counts.booking}</span>
              </FilterButton>
              <FilterButton
                active={leadType === 'contact'}
                onClick={() => setLeadType('contact')}
              >
                Contact <span>{counts.contact}</span>
              </FilterButton>
            </div>

            {services.length > 0 && (
              <select
                value={serviceFilter}
                onChange={(event) => setServiceFilter(event.target.value)}
                className="h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 outline-none focus:border-gray-400"
                title="Filter by service"
              >
                <option value="all">All services</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            )}

            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value as SortOrder)}
              className="h-12 px-4 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 outline-none focus:border-gray-400"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>

            <button
              type="button"
              onClick={() => router.refresh()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition h-12"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={openStandaloneNda}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 transition h-12"
            >
              Create NDA
            </button>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-gray-600">
            {leadType === 'all'
              ? 'All Leads'
              : KIND_LABEL[leadType] + ' Leads'}
          </span>
          <span className="text-xs text-gray-400">
            {filteredLeads.length} records
            {latestLead ? ` · Latest lead ${formatRelative(latestLead.created_at)}` : ''}
          </span>
        </div>
      </div>

      {actionError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {actionError}
        </div>
      )}

      <section>
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900">All Leads</h2>
              <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[11px] font-bold">
                {filteredLeads.length}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Questionnaire leads, bookings and contact form enquiries
            </p>
          </div>
        </div>

        {filteredLeads.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center">
            <p className="text-sm text-gray-500">No leads found.</p>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#fafbfc] border-b border-gray-200">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Lead</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Business</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Type</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Service</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-600">Received</th>
                    <th className="text-right px-5 py-3 font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.key} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={lead.name} />
                          <div className="min-w-0">
                            <div className="font-semibold text-gray-900">{lead.name}</div>
                            <div className="text-xs text-gray-500 mt-1 truncate max-w-[240px]">
                              {lead.email || 'No email'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-800">{lead.business}</div>
                        <div className="text-xs text-gray-400 mt-1 truncate max-w-[200px]">
                          {lead.secondary}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium ${KIND_BADGE[lead.kind]}`}
                        >
                          {KIND_LABEL[lead.kind]}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium">
                          {lead.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-500 whitespace-nowrap">
                        {formatShortDate(lead.created_at)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openLead(lead)}
                            className="px-3 py-2 rounded-lg bg-gray-950 text-white text-xs font-semibold hover:bg-gray-800 transition"
                          >
                            View
                          </button>
                          {(lead.kind === 'popup' ||
                            lead.kind === 'questionnaire' ||
                            lead.kind === 'file') && (
                            <>
                              <button
                                type="button"
                                onClick={() => openNdaForLead(lead)}
                                className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition"
                              >
                                NDA
                              </button>
                              <button
                                type="button"
                                onClick={() => downloadProjectPdf(lead)}
                                disabled={pdfBusy}
                                className="px-3 py-2 rounded-lg border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50 transition disabled:opacity-50"
                              >
                                PDF
                              </button>
                            </>
                          )}
                          {lead.email && (
                            <a
                              href={`mailto:${lead.email}`}
                              title="Email"
                              className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                            >
                              Email
                            </a>
                          )}
                          {lead.phone && (
                            <a
                              href={`tel:${lead.phone}`}
                              title="Call"
                              className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                            >
                              Call
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <NdaModal open={ndaOpen} lead={ndaLead} onClose={closeNda} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Lead detail view (same pattern as TechCore: header with actions, summary
// cards, numbered info sections, NDA / Project PDF promo cards)
// ---------------------------------------------------------------------------

function LeadDetail({
  lead,
  onBack,
  onNda,
  onPdf,
  pdfBusy,
  onCreateNdaLink,
  creatingNdaLink,
  ndaLink,
  onCopyNdaLink,
  linkCopied,
  actionError,
}: {
  lead: UnifiedLead;
  onBack: () => void;
  onNda: () => void;
  onPdf: () => void;
  pdfBusy: boolean;
  onCreateNdaLink: () => void;
  creatingNdaLink: boolean;
  ndaLink: { url: string; existing: boolean } | null;
  onCopyNdaLink: () => void;
  linkCopied: boolean;
  actionError: string;
}) {
  const isQuestionnaire =
    lead.kind === 'popup' || lead.kind === 'questionnaire' || lead.kind === 'file';
  const raw = lead.raw;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4 min-w-0">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition shrink-0"
          >
            ←
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl lg:text-2xl font-bold truncate text-gray-900">
                {lead.name}
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${KIND_BADGE[lead.kind]}`}
              >
                {KIND_LABEL[lead.kind]}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {lead.id !== null ? `Lead #${lead.id}` : 'Questionnaire file'} · Received{' '}
              {formatDate(lead.created_at)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-end">
          {isQuestionnaire && (
            <>
              <button
                type="button"
                onClick={onNda}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 transition shadow-sm"
              >
                Create NDA
              </button>
              <button
                type="button"
                onClick={onPdf}
                disabled={pdfBusy}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm font-semibold hover:bg-gray-50 transition disabled:opacity-50"
              >
                {pdfBusy ? 'Generating…' : 'Project PDF'}
              </button>
            </>
          )}
          {lead.email && (
            <a
              href={`mailto:${lead.email}`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition"
            >
              Email
            </a>
          )}
          {lead.phone && (
            <a
              href={`tel:${lead.phone}`}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm font-semibold hover:bg-gray-50 transition"
            >
              Call
            </a>
          )}
        </div>
      </div>

      {actionError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {actionError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard label="Client" value={lead.name} />
        <SummaryCard label="Email" value={lead.email || 'Not provided'} />
        <SummaryCard label="Received" value={formatDate(lead.created_at)} />
      </div>

      {lead.kind === 'popup' && (
        <div className="space-y-6">
          <InfoSection number="01" title="Client Information" subtitle="Primary client details">
            <InfoItem label="Name" value={str(raw.name)} />
            <InfoItem label="Email" value={str(raw.email)} />
            <InfoItem label="Phone" value={str(raw.phone)} />
          </InfoSection>
          <InfoSection number="02" title="Service & Budget" subtitle="What the client asked for">
            <InfoItem label="Service" value={str(raw.service)} wide />
            <InfoItem label="Budget" value={str(raw.budget)} />
          </InfoSection>
          <InfoSection number="03" title="Timeline" subtitle="When the client wants to start">
            <InfoItem label="Preferred Time" value={str(raw.time_preference)} />
          </InfoSection>
        </div>
      )}

      {(lead.kind === 'questionnaire' || lead.kind === 'file') && (
        <div className="space-y-6">
          <InfoSection number="01" title="Client Information" subtitle="Primary client details">
            <InfoItem label="Name" value={str(raw.name)} />
            <InfoItem label="Email" value={str(raw.email)} />
            <InfoItem label="Phone" value={str(raw.phone)} />
          </InfoSection>
          <InfoSection number="02" title="Business" subtitle="The client's business">
            <InfoItem label="Business" value={str(raw.business)} />
          </InfoSection>
          <InfoSection number="03" title="Service & Budget" subtitle="What the client asked for">
            <InfoItem label="Service" value={str(raw.service)} wide />
            <InfoItem label="Budget" value={str(raw.budget)} />
          </InfoSection>
          <InfoSection number="04" title="Timeline" subtitle="When the client wants to start">
            <InfoItem label="Preferred Time" value={str(raw.time_preference)} />
          </InfoSection>
          <InfoSection number="05" title="Notes" subtitle="Anything else the client wrote">
            <InfoItem label="Notes" value={str(raw.notes)} wide />
          </InfoSection>
        </div>
      )}

      {lead.kind === 'booking' && (
        <div className="space-y-6">
          <InfoSection number="01" title="Client Information" subtitle="Primary client details">
            <InfoItem label="Name" value={str(raw.name)} />
            <InfoItem label="Email" value={str(raw.email)} />
            <InfoItem label="Phone" value={str(raw.phone)} />
          </InfoSection>
          <InfoSection number="02" title="Booking Details" subtitle="The booked session">
            <InfoItem label="Service" value={str(raw.service)} />
            <InfoItem label="Preferred Time" value={str(raw.time_preference)} />
          </InfoSection>
          <InfoSection number="03" title="Message" subtitle="What the client wrote">
            <InfoItem label="Message" value={str(raw.message)} wide />
          </InfoSection>
          <InfoSection number="04" title="Follow-up" subtitle="Sales follow-up tracking">
            <InfoItem label="Contacted" value={str(raw.contacted_at)} />
            <InfoItem label="Follow-ups" value={str(raw.follow_up_count)} />
            <InfoItem label="Last Follow-up" value={str(raw.last_follow_up_at)} />
            <InfoItem label="Follow-up Notes" value={str(raw.follow_up_notes)} wide />
          </InfoSection>
        </div>
      )}

      {lead.kind === 'contact' && (
        <div className="space-y-6">
          <InfoSection
            number="01"
            title="Contact Lead"
            subtitle="Information submitted through the website contact form"
          >
            <InfoItem label="Name" value={str(raw.name)} />
            <InfoItem label="Email" value={str(raw.email)} />
            <InfoItem label="Phone" value={str(raw.phone)} />
            <InfoItem label="Service" value={str(raw.service)} />
            <InfoItem label="Message" value={str(raw.message)} wide />
          </InfoSection>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {isQuestionnaire && (
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6">
            <h3 className="text-lg font-bold text-gray-900">Project Requirements PDF</h3>
            <p className="text-sm text-gray-600 mt-2 leading-6">
              Generate a clean project requirements document containing the
              complete questionnaire.
            </p>
            <button
              type="button"
              onClick={onPdf}
              disabled={pdfBusy}
              className="inline-flex mt-5 items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {pdfBusy ? 'Generating…' : 'Generate Project PDF →'}
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6">
          <h3 className="text-lg font-bold text-gray-900">Non-Disclosure Agreement</h3>
          <p className="text-sm text-gray-600 mt-2 leading-6">
            Create a branded NDA using this lead&apos;s information — as a PDF
            download, or as a signing link you can send to the client.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <button
              type="button"
              onClick={onNda}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 transition"
            >
              Create NDA PDF →
            </button>
            <button
              type="button"
              onClick={onCreateNdaLink}
              disabled={creatingNdaLink}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-800 text-sm font-semibold hover:bg-gray-50 transition disabled:opacity-50"
            >
              {creatingNdaLink ? 'Creating…' : 'Create signing link'}
            </button>
          </div>
          {ndaLink && (
            <div className="mt-4 rounded-xl bg-white border border-gray-200 p-4">
              <p className="text-xs font-semibold text-gray-500">
                {ndaLink.existing
                  ? 'A pending signing link already exists for this lead:'
                  : 'Signing link created — send this to the client:'}
              </p>
              <p className="text-sm text-gray-900 break-all mt-2 font-mono">{ndaLink.url}</p>
              <button
                type="button"
                onClick={onCopyNdaLink}
                className="mt-3 px-4 py-2 rounded-lg bg-gray-950 text-white text-xs font-semibold hover:bg-gray-800 transition"
              >
                {linkCopied ? 'Copied!' : 'Copy link'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-400 pb-5">
        Lead received {formatDate(lead.created_at)}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function StatCard({
  title,
  value,
  description,
  accent,
}: {
  title: string;
  value: string;
  description: string;
  accent: 'dark' | 'blue' | 'amber' | 'green';
}) {
  const accentClass =
    accent === 'dark'
      ? 'bg-gray-950 text-white'
      : accent === 'blue'
        ? 'bg-blue-50 text-blue-700'
        : accent === 'amber'
          ? 'bg-amber-50 text-amber-700'
          : 'bg-emerald-50 text-emerald-700';
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-gray-500">{title}</p>
          <p className="text-3xl font-black text-gray-900 mt-2">{value}</p>
          <p className="text-xs text-gray-400 mt-1">{description}</p>
        </div>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black ${accentClass}`}
        >
          {value.length > 4 ? 'Σ' : value.slice(0, 2) || '0'}
        </div>
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition flex items-center gap-2 whitespace-nowrap ${
        active ? 'bg-white text-gray-950 shadow-sm' : 'text-gray-500 hover:text-gray-900'
      }`}
    >
      {children}
    </button>
  );
}

function Avatar({ name }: { name?: string }) {
  const initials = (name || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
  return (
    <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
      {initials || '?'}
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{label}</p>
      <p className="font-semibold text-gray-900 mt-2 break-words">{value}</p>
    </div>
  );
}

function InfoSection({
  number,
  title,
  subtitle,
  children,
}: {
  number: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
      <div className="flex items-start gap-4 mb-5">
        <span className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
          {number}
        </span>
        <div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">{children}</div>
    </section>
  );
}

function InfoItem({
  label,
  value,
  wide = false,
}: {
  label: string;
  value?: string;
  wide?: boolean;
}) {
  const display = value && value.trim() ? value : 'Not provided';
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{label}</p>
      <p className="text-sm text-gray-900 mt-1.5 whitespace-pre-wrap break-words">{display}</p>
    </div>
  );
}
