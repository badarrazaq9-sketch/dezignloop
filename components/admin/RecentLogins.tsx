// components/admin/RecentLogins.tsx
// "Recent logins" section for the admin dashboard: every admin login
// attempt (success + failure) with when it happened, which email was
// tried, the IP address, the location (city + country from the IP) and
// the device (browser + OS from the user-agent).
//
// Receives already-loaded rows from the dashboard page. When the
// admin_login_logs table has not been created yet (schema not run),
// shows a muted note instead of breaking the page.
import type { LoginLogEntry } from '@/lib/admin-login-log';

function formatTime(iso: string | undefined): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatLocation(entry: LoginLogEntry): string {
  const parts = [entry.city, entry.country].filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : '—';
}

export default function RecentLogins({
  logins,
  error,
}: {
  logins: LoginLogEntry[];
  error: string | null;
}) {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-bold text-gray-900">Recent logins</h2>
      <p className="text-sm text-gray-500 mt-1">
        Every admin sign-in attempt — successful or failed — with its IP
        address, location and device.
      </p>

      {error ? (
        <p className="mt-4 text-sm text-gray-500">
          Login history is not available yet — run
          dezignloop-supabase-schema.sql in the Supabase SQL Editor to
          create the admin_login_logs table, then refresh this page.
        </p>
      ) : logins.length === 0 ? (
        <p className="mt-4 text-sm text-gray-500">
          No login attempts recorded yet.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-200">
                <th className="py-2 pr-4 font-semibold">Time</th>
                <th className="py-2 pr-4 font-semibold">Email</th>
                <th className="py-2 pr-4 font-semibold">IP address</th>
                <th className="py-2 pr-4 font-semibold">Location</th>
                <th className="py-2 pr-4 font-semibold">Device</th>
                <th className="py-2 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              {logins.map((entry, index) => (
                <tr
                  key={`${entry.created_at ?? ''}-${index}`}
                  className="border-b border-gray-100 last:border-0"
                >
                  <td className="py-2 pr-4 text-gray-700 whitespace-nowrap">
                    {formatTime(entry.created_at)}
                  </td>
                  <td className="py-2 pr-4 text-gray-900">
                    {entry.email || '—'}
                  </td>
                  <td className="py-2 pr-4 font-mono text-xs text-gray-700">
                    {entry.ip || '—'}
                  </td>
                  <td className="py-2 pr-4 text-gray-700">
                    {formatLocation(entry)}
                  </td>
                  <td className="py-2 pr-4 text-gray-700">
                    {entry.device || '—'}
                  </td>
                  <td className="py-2">
                    {entry.success ? (
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        Success
                      </span>
                    ) : (
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Failed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
