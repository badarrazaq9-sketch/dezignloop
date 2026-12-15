// Saved answer bank (user idea Dec 15): common questions get an instant
// saved answer; Muse adds new repeated questions here and to the
// chat_faq table as they come up, so answers get faster over time.
// Zero investment: no API, just saved text matched by keywords.
export interface FaqEntry {
  topic: string;
  keywords: string[];
  answer: string;
}

export const CHAT_FAQ: FaqEntry[] = [
  {
    topic: 'services',
    keywords: ['service', 'what do you do', 'offer', 'do you make', 'do you build'],
    answer:
      'We design and build websites, web apps, mobile apps, ecommerce stores, branding and SEO for businesses in the USA and UK. Tell us what you need and we will point you to the right service.',
  },
  {
    topic: 'cost',
    keywords: ['cost', 'price', 'how much', 'charge', 'budget', 'quote'],
    answer:
      'Price depends on the size of the project, so we do not quote a fixed number in chat. Share a few details about what you need and our team will send you an exact quote by email.',
  },
  {
    topic: 'timeline',
    keywords: ['how long', 'timeline', 'time take', 'deadline', 'when can'],
    answer:
      'Timeline depends on scope. A small business website is usually a few weeks, larger apps take longer. Tell us your deadline and we will confirm what is realistic.',
  },
  {
    topic: 'process',
    keywords: ['process', 'how does it work', 'steps', 'start', 'get started'],
    answer:
      'Simple process: we discuss your goals, send a proposal with price and timeline, design first, then build, test and launch. You review at every step.',
  },
  {
    topic: 'contact',
    keywords: ['contact', 'email', 'phone', 'call', 'talk to'],
    answer:
      'You can keep chatting here, or email support@dezignloop.com. Leave your email in this chat and our team will follow up.',
  },
];

export function matchFaq(message: string): FaqEntry | null {
  const text = message.toLowerCase();
  for (const entry of CHAT_FAQ) {
    if (entry.keywords.some((k) => text.includes(k))) return entry;
  }
  return null;
}
