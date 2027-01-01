'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

type Card = { name: string; price: string; note: string; href: string };
const WEB: Card[] = [
  { name: 'Basic Website', price: '$244', note: 'Entry-level option for a simple online presence with quick turnaround.', href: '/pricing' },
  { name: 'Startup Website', price: '$399', note: 'For growing businesses needing more pages and basic SEO readiness.', href: '/pricing' },
  { name: 'Professional Website', price: '$699', note: 'CMS support, mobile responsiveness and enhanced design elements.', href: '/pricing' },
  { name: 'Elite Website', price: '$1,299', note: 'Advanced dynamic site with interactive tools and strong visual appeal.', href: '/pricing' },
  { name: 'Corporate Website', price: '$1,999', note: 'Custom development, premium integrations and a high-end finish.', href: '/pricing' },
];
const QUOTE: Record<string, Card[]> = {
  ai: [
    { name: 'Basic Website', price: '$244', note: 'Real starting price from our pricing page if you also need a website.', href: '/pricing' },
    { name: 'AI Chatbot Development', price: 'Custom quote', note: 'Priced by scope, integrations and training data. Straight quote before work starts.', href: '/services/ai-chatbot-development' },
    { name: 'Answer Engine Optimization', price: 'Custom quote', note: 'AI-search visibility work scoped to your market and pages.', href: '/services/answer-engine-optimization-aeo-geo' },
    { name: 'Custom CRM Development', price: 'Custom quote', note: 'Built around your sales process, not a fixed package.', href: '/services/custom-crm-development' },
    { name: 'Enterprise Software', price: 'Custom quote', note: 'Dedicated product team for larger platforms and systems.', href: '/services/enterprise-software-development' },
  ],
  seo: [
    { name: 'Website Redesign', price: 'From $244', note: 'Website packages start at $244 on our pricing page.', href: '/pricing' },
    { name: 'SEO Services', price: 'Custom quote', note: 'Scoped by competition, locations and pages. No invented package price.', href: '/services/search-engine-optimization-seo' },
    { name: 'Answer Engine Optimization', price: 'Custom quote', note: 'Get found in AI answers as well as Google.', href: '/services/answer-engine-optimization-aeo-geo' },
    { name: 'Professional Website', price: '$699', note: 'Existing website package from our pricing page.', href: '/pricing' },
  ],
  ecommerce: [
    { name: 'Basic Website', price: '$244', note: 'Real starting price from our pricing page for a simple online presence.', href: '/pricing' },
    { name: 'E-commerce Development', price: 'Custom quote', note: 'Store scope, products and payments decide the quote.', href: '/services/ecommerce-web-development' },
    { name: 'Shopify CRO', price: 'Custom quote', note: 'Conversion work scoped to your store and traffic.', href: '/services/shopify-conversion-rate-optimization' },
    { name: 'Professional Website', price: '$699', note: 'Existing website package from our pricing page.', href: '/pricing' },
  ],
};
function cardsFor(slug: string): Card[] {
  if (/chatbot|ai-|crm|enterprise|automation/.test(slug)) return QUOTE.ai;
  if (/seo|google|chatgpt|reviews|leads/.test(slug)) return QUOTE.seo;
  if (/ecommerce|shopify|woocommerce|store/.test(slug)) return QUOTE.ecommerce;
  return WEB;
}
export default function BlogPricingSlider({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cards = cardsFor(slug);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 320, behavior: 'smooth' });
  return (
    <section aria-label="Pricing" className="mt-14">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="mb-1 text-xs font-black uppercase tracking-[0.2em] text-primary">Pricing</p>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">What this can cost with DezignLoop</h2>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous pricing" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next pricing" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cards.map((c) => (
          <article key={c.name} className="w-[85%] shrink-0 snap-start rounded-[1.75rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <h3 className="mb-2 font-black text-slate-900 dark:text-white">{c.name}</h3>
            <p className="mb-3 text-3xl font-black tracking-tight"><span className="gradient-text">{c.price}</span></p>
            <p className="mb-5 min-h-[4.5rem] text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{c.note}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#booking-form" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-black text-white hover:opacity-90">Get a quote <ArrowRight size={16} /></a>
              <Link href={c.href} className="inline-flex items-center gap-2 font-black text-primary hover:underline">See details</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
