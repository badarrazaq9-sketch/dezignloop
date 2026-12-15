// Saved answer bank (user idea Dec 15): instant on-the-spot replies for
// common client questions, zero investment, no API. Muse adds new
// repeated questions over time so answers keep getting faster.
export interface FaqEntry { topic: string; keywords: string[]; answer: string }

export const MEETING_OFFER =
  ' Want to talk it through? Book a free call using the meeting form below, or email kelleyjackson004@gmail.com or ryan@dezignloop.com.';

export const CHAT_FAQ: FaqEntry[] = [
  { topic: 'greeting', keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon'], answer: 'Hi, welcome to DezignLoop. I can help with websites, logos, apps, branding and SEO. What are you looking to build?' },
  { topic: 'discount', keywords: ['discount', 'special offer', 'any offer', 'december offer', 'deal', 'december', 'sale', '% off', 'percent off', 'promotion', 'promo'], answer: 'Good timing. We are running a December offer for new projects. Share what you need and our team will confirm your discounted quote by email.' },
  { topic: 'meeting', keywords: ['meeting', 'schedule', 'book a call', 'zoom', 'appointment', 'talk to someone', 'speak to'], answer: 'Of course. You can book a free call below: add your name, email, phone and preferred time in the meeting form in this chat, and our team will confirm. You can also email kelleyjackson004@gmail.com or ryan@dezignloop.com.' },
  { topic: 'website', keywords: ['website', 'web design', 'landing page', 'redesign'], answer: 'We design fast, modern websites that help businesses get more enquiries and sales. Tell us about your business and whether you need a new site or a redesign, and we will suggest the best option.' },
  { topic: 'ecommerce', keywords: ['shopify', 'ecommerce', 'e-commerce', 'online store', 'woocommerce', 'store'], answer: 'For online stores we build Shopify, WooCommerce or custom stores depending on your products and budget, so you can manage products yourself after launch. How many products do you plan to sell?' },
  { topic: 'wordpress', keywords: ['wordpress', 'custom website', 'custom development', 'coding'], answer: 'We can build on WordPress or Shopify if you want to manage it yourself, or fully custom if you need special features. Tell us what your site must do and we will recommend the right platform.' },
  { topic: 'logo', keywords: ['logo', 'brand identity'], answer: 'We design clean, professional logos and full brand identity that match your business. Share your business name and style you like, and our team will send logo options and pricing.' },
  { topic: 'branding', keywords: ['branding', 'brand'], answer: 'Our branding covers logo, colours, fonts and social media look, so your business looks consistent everywhere and stands out from competitors.' },
  { topic: 'app', keywords: ['app', 'mobile', 'ios', 'android', 'software'], answer: 'We build mobile apps and custom software for small and large businesses. Tell us what the app should do and who will use it, and we will outline features, timeline and cost.' },
  { topic: 'seo', keywords: ['seo', 'google', 'ranking', 'rank', 'search engine', 'traffic'], answer: 'Our SEO helps your website show up on Google for the searches your customers make, with keyword research, on-page fixes and content. Share your website and city or market, and we will review it.' },
  { topic: 'social', keywords: ['social media', 'instagram', 'facebook', 'marketing', 'ads'], answer: 'We help with social media branding and marketing so your profiles look professional and bring enquiries. Tell us which platforms you use now.' },
  { topic: 'portfolio', keywords: ['portfolio', 'example', 'previous work', 'case study', 'samples', 'your work'], answer: 'You can see our recent work on the DezignLoop website portfolio and stories pages. Tell us your industry and our team will share the most relevant examples by email.' },
  { topic: 'cost', keywords: ['cost', 'price', 'how much', 'charge', 'budget', 'quote', 'estimate'], answer: 'Price depends on the size of the project, so we give an exact quote after a few details. Tell us what you need, pages or features, and your rough budget, and our team will send a quote by email.' },
  { topic: 'payment', keywords: ['payment', 'pay', 'milestone', 'upfront', 'deposit', 'invoice', 'stripe'], answer: 'We work in simple milestones: a small upfront payment to start, then payments as design and development stages are approved. Our team will confirm the exact plan in your quote.' },
  { topic: 'timeline', keywords: ['how long', 'timeline', 'time take', 'deadline', 'when can', 'delivery'], answer: 'Timeline depends on scope. A small business website is usually a few weeks, larger apps take longer. Tell us your deadline and we will confirm what is realistic.' },
  { topic: 'process', keywords: ['process', 'how does it work', 'steps', 'start', 'get started', 'begin'], answer: 'Simple process: we discuss your goals, send a proposal with price and timeline, design first for your approval, then build, test and launch. You review at every step.' },
  { topic: 'revisions', keywords: ['revision', 'change', 'changes', 'edit after', 'update the site'], answer: 'Yes, revisions are included at the design stage, and after launch we can help with updates and support. Tell us what you want changed and we will guide you.' },
  { topic: 'support', keywords: ['support', 'maintenance', 'after launch', 'help after'], answer: 'After launch we stay available for support, updates and improvements, so you are not left alone with the website.' },
  { topic: 'location', keywords: ['where are you', 'location', 'based', 'country', 'usa', 'uk', 'california', 'texas', 'london'], answer: 'We work with clients across the USA and UK, fully online, with calls and email updates at every step.' },
  { topic: 'services', keywords: ['what services do you offer', 'services do you offer', 'what services', 'services', 'service', 'what do you offer', 'what do you do'], answer: 'We design and build websites, web apps, mobile apps, ecommerce stores, branding and SEO for businesses in the USA and UK. Tell us what you need and we will point you to the right service.' },
  { topic: 'contact', keywords: ['contact', 'email', 'phone', 'call', 'talk to', 'reach'], answer: 'You can keep chatting here, book a call with the meeting form below, or email kelleyjackson004@gmail.com or ryan@dezignloop.com.' },
  { topic: 'thanks', keywords: ['thank', 'thanks', 'great', 'perfect', 'okay', 'ok'], answer: 'You are welcome. If you want, book a free call below or leave your email and our team will follow up with next steps.' },
];

// Priority breaks ties only; specific phrases outscore generic words.
// Example: "What services do you offer?" scores services phrases, while
// discount needs an actual discount word (discount, December, sale...).
const TIE_PRIORITY = ['meeting', 'services', 'portfolio', 'ecommerce', 'wordpress', 'logo', 'seo', 'app', 'website', 'discount', 'cost', 'payment', 'timeline', 'process', 'branding', 'social', 'revisions', 'support', 'location', 'contact', 'greeting', 'thanks'];

function keywordMatches(text: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}s?([^a-z0-9]|$)`).test(text);
}

export function matchFaq(message: string): FaqEntry | null {
  const text = message.toLowerCase();
  let best: FaqEntry | null = null;
  let bestScore = 0;
  for (const entry of CHAT_FAQ) {
    const matched = entry.keywords.filter((k) => keywordMatches(text, k));
    if (!matched.length) continue;
    // Longest phrase dominates; extra matched keywords add a little.
    const score = Math.max(...matched.map((k) => k.length)) * 10 + matched.length;
    const tieWin = best !== null && score === bestScore &&
      TIE_PRIORITY.indexOf(entry.topic) < TIE_PRIORITY.indexOf(best.topic);
    if (score > bestScore || tieWin) { best = entry; bestScore = score; }
  }
  return best;
}
