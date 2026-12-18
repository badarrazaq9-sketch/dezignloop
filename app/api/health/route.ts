// Uptime/attack monitoring probe: cheap, no DB, no data. Point an
// external monitor (or the scheduled check) here; non-200 = alert.
export const dynamic = 'force-dynamic';
export function GET() {
  return Response.json(
    { ok: true, service: 'dezignloop', time: new Date().toISOString() },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
