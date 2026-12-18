// Decoy endpoint: nothing legitimate calls this. Any hit is logged and
// raises a throttled security alert, then returns a firm warning.
import { logBotTrap } from '@/lib/security';

const WARNING =
  'Access denied. This attempt has been logged. This is a protected system and not an easy target. Stop now. Further attempts will be blocked and reported.';

export async function GET(request: Request) {
  logBotTrap('bot-trap', request, 'decoy-hit');
  return new Response(WARNING, { status: 403 });
}

export async function POST(request: Request) {
  logBotTrap('bot-trap', request, 'decoy-hit');
  return new Response(WARNING, { status: 403 });
}
