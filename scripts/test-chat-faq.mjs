import { matchFaq } from '../lib/chat-faq.ts';

const cases = [
  ['What services do you offer?', 'services'],
  ['What do you offer?', 'services'],
  ['Do you have a December discount?', 'discount'],
  ['Any special offer on a website?', 'discount'],
  ['Hi, what services do you offer?', 'services'],
  ['How much does a website cost?', 'cost'],
  ['How long does it take?', 'timeline'],
  ['How does the process work?', 'process'],
  ['Can I book a call?', 'meeting'],
  ['What is your email?', 'contact'],
  ['Do you build Shopify stores?', 'ecommerce'],
  ['I need a logo', 'logo'],
  ['Can you help with SEO and Google ranking?', 'seo'],
  ['Show me your portfolio', 'portfolio'],
  ['How do payments and milestones work?', 'payment'],
  ['This is great, thanks', 'thanks'],
  ['Hello', 'greeting'],
  ['Where are you based?', 'location'],
  ['I need a mobile app', 'app'],
  ['Do you do social media marketing?', 'social'],
];
let failed = 0;
for (const [q, want] of cases) {
  const got = matchFaq(q)?.topic ?? null;
  if (got !== want) { failed++; console.log(`FAIL ${q} -> ${got}, want ${want}`); }
}
console.log(`${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
