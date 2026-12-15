// Answer bank privacy rule (user, Dec 15): every client question and AI
// reply is saved so the same question gets the same reply next time, but
// the client's name and personal details are stripped before saving or
// reusing, so a new client never receives a previous client's name.
import { createHash } from 'crypto';

const EMAIL_RE = /[^@\s]+@[^@\s]+\.[^@\s]+/g;
const PHONE_RE = /(\+?\d[\d\s().-]{7,}\d)/g;
const URL_RE = /https?:\/\/\S+|www\.\S+/gi;

export function stripPersonal(text: string, knownNames: string[] = []): string {
  let out = String(text || '');
  out = out.replace(EMAIL_RE, ' ');
  out = out.replace(URL_RE, ' ');
  out = out.replace(PHONE_RE, ' ');
  // "my name is John Smith" / "I am John" style self-introductions.
  out = out.replace(/\b(my name is|i am|i'm|this is)\s+[A-Za-z][A-Za-z' -]{0,40}?(?=[,.!?]|$)/gi, ' ');
  for (const raw of knownNames) {
    const name = String(raw || '').trim();
    if (!name) continue;
    for (const part of [name, ...name.split(/\s+/)]) {
      if (part.length < 2) continue;
      const escaped = part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`\\b${escaped}\\b`, 'gi'), ' ');
    }
  }
  // Greeting with a leftover name: "Hi John," -> "Hi,"
  out = out.replace(/^(hi|hello|hey)\s+[A-Z][a-z]+([,.!])/i, '$1$2');
  out = out.replace(/\s+([,.!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  out = out.replace(/^[,.\s]+/, '').trim();
  return out;
}

export function normalizeQuestion(question: string, knownNames: string[] = []): string {
  return stripPersonal(question, knownNames)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function answerBankTopic(normalizedQuestion: string): string {
  const hash = createHash('sha256').update(normalizedQuestion).digest('hex').slice(0, 40);
  return `q:${hash}`;
}

// Serious-client intent: meeting, quote, hiring or starting a project.
// These visitors get the small lead form inside chat; everyone else is
// handled conversationally by the AI.
const SERIOUS_RE =
  /\b(book|schedule|meeting|call me|zoom|appointment|quote|quotation|estimate|hire|hiring|get started|start (my|the|a) project|ready to start|sign up|send (me )?(a )?(proposal|quote|price)|how much (for|will|would)|price for my|cost for my|i need (a|an|my)|we need (a|an|our)|looking for (a|an).*(developer|designer|agency|website|app|logo))\b/i;

export function isSeriousIntent(message: string): boolean {
  return SERIOUS_RE.test(String(message || ''));
}
