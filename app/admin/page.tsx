// app/admin/page.tsx
// Admin dashboard: one unified leads view for every lead source, like
// TechCore Studio's /admin/leads — stat cards, search + type filter +
// sort, a single table, a sectioned lead detail view, and per-lead NDA /
// Project PDF / Email / Call actions (see components/admin/UnifiedLeads).
//
// Data is read on the server with the Supabase service key (PostgREST);
// the key never reaches the browser. Questionnaire submissions saved as
// files in Vercel Blob are read with lib/submission-store. A table that
// cannot be read (for example because its schema has not been run yet)
// does not break the page: the leads that did load are shown and the
// missing table is named in a warning banner.
import {
  fetchTableRowsSafe,
  getSupabaseConfig,
} from '@/lib/supabase-rest';
import { listSubmissions, isBlobConfigured } from '@/lib/submission-store';
import UnifiedLeads from '@/components/admin/UnifiedLeads';
import RecentLogins from '@/components/admin/RecentLogins';
import LogoutButton from '@/components/admin/LogoutButton';
import SubmissionsDownload from '@/components/admin/SubmissionsDownload';
import { fetchRecentLogins } from '@/lib/admin-login-log';

export const dynamic = 'force-dynamic';

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-gray-900">
              Dezign<span className="text-primary">Loop</span> Admin
            </h1>
            <p className="text-sm text-gray-500">
              Questionnaire leads, bookings &amp; contact messages
            </p>
          </div>
          <LogoutButton />
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <SubmissionsDownload />
        {children}
      </main>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const config = getSupabaseConfig();

  // Database not wired up yet: render a clear setup panel instead of crashing.
  if (!config.url || !config.serviceKey) {
    return (
      <Shell>
        <div className="bg-white rounded-2xl shadow border border-amber-300 p-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-amber-600 mb-3">
            Database not connected yet
          </h2>
          <p className="text-gray-700 mb-4">
            The admin login works, but the dashboard cannot read any leads
            until these environment variables are set in Vercel (Project →
            Settings → Environment Variables), followed by a redeploy:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-900 font-mono text-sm mb-4">
            {config.missing.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="text-sm text-gray-500">
            Both values live in the Supabase dashboard under Project Settings →
            API. The service role key is server-only — it is never sent to the
            browser.
          </p>
        </div>
      </Shell>
    );
  }

  // Load every lead source. One missing table must not hide the rest.
  const [popup, bookings, contact, dbQuestionnaire, logins] = await Promise.all([
    fetchTableRowsSafe('popup_leads'),
    fetchTableRowsSafe('book_sessions'),
    fetchTableRowsSafe('contact_messages'),
    fetchTableRowsSafe('questionnaire_submissions'),
    // Login history is not a lead source: a missing admin_login_logs
    // table is shown as a note in the section, never as a page error.
    fetchRecentLogins(20),
  ]);

  let fileSubmissions: Record<string, unknown>[] = [];
  let fileError: string | null = null;
  if (isBlobConfigured()) {
    try {
      const records = await listSubmissions();
      fileSubmissions = records.map((record) => ({
        ...record,
      }));
    } catch (err) {
      fileError =
        err instanceof Error ? err.message : 'Could not read submission files';
      console.error('Admin dashboard file submissions failed:', err);
    }
  }

  const missingTables = [
    popup.error ? 'popup_leads' : null,
    bookings.error ? 'book_sessions' : null,
    contact.error ? 'contact_messages' : null,
    dbQuestionnaire.error ? 'questionnaire_submissions' : null,
  ].filter((name): name is string => name !== null);

  // Nothing at all could be read: the schema SQL almost certainly has not
  // been run in Supabase yet.
  if (missingTables.length === 4) {
    return (
      <Shell>
        <div className="bg-white rounded-2xl shadow border border-red-200 p-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-red-600 mb-3">
            Could not load lead data
          </h2>
          <p className="text-gray-700 mb-4">
            The database is configured, but the lead tables could not be read.
            The most common cause: the schema SQL has not been run in Supabase
            yet, so the <code className="font-mono text-sm">popup_leads</code>,{' '}
            <code className="font-mono text-sm">book_sessions</code>,{' '}
            <code className="font-mono text-sm">contact_messages</code> and{' '}
            <code className="font-mono text-sm">questionnaire_submissions</code>{' '}
            tables do not exist.
          </p>
          <p className="text-sm text-gray-500">
            Run the delivered schema file (dezignloop-supabase-schema.sql) in
            the Supabase SQL Editor, then refresh this page.
          </p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      {(missingTables.length > 0 || fileError) && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 text-sm text-amber-800">
          <p className="font-semibold">Some lead sources could not be loaded</p>
          {missingTables.length > 0 && (
            <p className="mt-1">
              Missing tables: {missingTables.join(', ')} — run
              dezignloop-supabase-schema.sql in the Supabase SQL Editor, then
              refresh this page.
            </p>
          )}
          {fileError && (
            <p className="mt-1">
              Questionnaire submission files could not be read ({fileError}).
            </p>
          )}
        </div>
      )}

      <UnifiedLeads
        popupLeads={popup.rows}
        bookSessions={bookings.rows}
        questionnaireFiles={fileSubmissions}
        questionnaireDb={dbQuestionnaire.rows}
        contactMessages={contact.rows}
      />

      <RecentLogins logins={logins.rows} error={logins.error} />
    </Shell>
  );
}
