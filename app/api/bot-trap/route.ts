// Decoy endpoint: nothing legitimate calls this. Any hit is logged and
// raises a throttled security alert, then returns a plain 404.
import { logBotTrap } from '@/lib/security';

export async function GET(request: Request) {
  logBotTrap('bot-trap', request, 'decoy-hit');
  return new Response('Not found', { status: 404 });
}

export async function POST(request: Request) {
  logBotTrap('bot-trap', request, 'decoy-hit');
  return new Response('Not found', { status: 404 });
}
