import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForService } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Redesign Services for Small Businesses | DezignLoop',
  description: 'Website redesign services for small businesses in the US and UK. A modern, fast, mobile-friendly site that keeps your SEO, content and rankings protected. Get a quote.',
  alternates: { canonical: 'https://www.dezignloop.com/services/website-redesign' },
  openGraph: {
    title: 'Website Redesign Services for Small Businesses | DezignLoop',
    description: 'Website redesign services for small businesses in the US and UK. A modern, fast, mobile-friendly site that keeps your SEO, content and rankings protected. Get a quote.',
    url: 'https://www.dezignloop.com/services/website-redesign',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/website-redesign/#webpage',
      url: 'https://www.dezignloop.com/services/website-redesign',
      name: 'Website Redesign Services for Small Businesses | DezignLoop',
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description: 'Website redesign services for small businesses in the US and UK. A modern, fast, mobile-friendly site that keeps your SEO, content and rankings protected. Get a quote.',
    },
    {
      '@type': 'Service',
      serviceType: 'Website Redesign Services',
      provider: { '@id': 'https://www.dezignloop.com/#organization' },
      areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'United Kingdom' }],
      description: 'Website redesign services for small businesses in the US and UK. A modern, fast, mobile-friendly site that keeps your SEO, content and rankings protected. Get a quote.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
                "@type": "Question",
                "name": "Will a redesign hurt my Google rankings?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Done carelessly, it can. We protect your important pages and URLs, carry over titles and content that rank, and set up redirects for anything that moves, so search engines can follow the change."
                }
        },
        {
                "@type": "Question",
                "name": "Can you keep my current content and photos?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. We reuse what still works, rewrite what is unclear, and tell you honestly where new photos or copy would help you win more enquiries."
                }
        },
        {
                "@type": "Question",
                "name": "What does a website redesign cost?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "It depends on page count and features, so redesigns are quote-based. Our pricing page shows package starting points, and we will give you a fixed quote after reviewing your current site."
                }
        },
        {
                "@type": "Question",
                "name": "How long does a redesign take?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Timing depends on size and how quickly content is approved. We agree a realistic schedule in your quote before starting, and you see progress before launch."
                }
        }
],
    },
  ],
};

const included = [
  "Review of your current site: what to keep, what to fix, what to retire",
  "Modern, mobile-first design in your brand style, built for enquiries and calls",
  "Clear service pages with strong calls to action on every page",
  "SEO protection: key URLs, titles and content carried over with redirects where pages move",
  "Speed basics done properly: compressed images, clean code, fast hosting setup guidance",
  "Contact, quote and booking routes tested end to end before launch"
];
const steps = [
  "We audit your current website and agree the goals: more calls, bookings, sales or credibility.",
  "You approve the new structure and design direction before build work starts.",
  "We build the new site, move your content and set up redirects from old pages.",
  "You review everything, we refine, then launch and verify the live site page by page."
];
const faqs = [
  {
    "q": "Will a redesign hurt my Google rankings?",
    "a": "Done carelessly, it can. We protect your important pages and URLs, carry over titles and content that rank, and set up redirects for anything that moves, so search engines can follow the change."
  },
  {
    "q": "Can you keep my current content and photos?",
    "a": "Yes. We reuse what still works, rewrite what is unclear, and tell you honestly where new photos or copy would help you win more enquiries."
  },
  {
    "q": "What does a website redesign cost?",
    "a": "It depends on page count and features, so redesigns are quote-based. Our pricing page shows package starting points, and we will give you a fixed quote after reviewing your current site."
  },
  {
    "q": "How long does a redesign take?",
    "a": "Timing depends on size and how quickly content is approved. We agree a realistic schedule in your quote before starting, and you see progress before launch."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="bg-slate-50 dark:bg-slate-950">
        <section className="pt-48 pb-24">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">Website Redesign Services</span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">A website redesign that looks current and brings in enquiries</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg mt-6">If your website looks dated, loads slowly on phones, or no longer matches the quality of your work, it is quietly costing you enquiries. Our website redesign service rebuilds your site around what your customers need to see to contact you, while protecting the pages, content and search visibility you already have. You approve the direction before we build, and nothing goes live until you have reviewed it.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="bg-primary text-white font-bold px-8 py-4 rounded-full">Get a quote</Link>
              <Link href="/pricing" className="border border-slate-300 dark:border-slate-700 font-bold px-8 py-4 rounded-full text-slate-900 dark:text-white">See pricing</Link>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mt-6">
              Prefer to talk first? Call or WhatsApp{' '}
              <a href="https://wa.me/447828704078" className="text-primary font-bold hover:underline">+44 7828 704078</a>.
              DezignLoop is a brand of CORETECH SOLUTIONS LTD (company no. 17242506).
            </p>
          </div>
        </section>
        <section className="pb-24">
          <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">What is included</h2>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                {included.map((item) => <li key={item}>✓ {item}</li>)}
              </ul>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">How it works</h2>
              <ol className="space-y-3 text-slate-600 dark:text-slate-400 list-decimal pl-5">
                {steps.map((item) => <li key={item}>{item}</li>)}
              </ol>
              <Link href="/contact" className="inline-block mt-8 bg-primary text-white font-bold px-8 py-4 rounded-full">Get a quote</Link>
            </div>
          </div>
        </section>
        <section className="pb-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-8 text-center">Common questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
                  <h3 className="font-black text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-600 dark:text-slate-400 mt-12">
              Related services: <Link href="/services/web-design" className="text-primary font-bold hover:underline">web design</Link>, <Link href="/services/search-engine-optimization-seo" className="text-primary font-bold hover:underline">SEO services</Link> and <Link href="/services/landing-page-design" className="text-primary font-bold hover:underline">landing page design</Link>.
            </p>
            <p className="text-center text-slate-600 dark:text-slate-400 mt-4">
              Helpful reading: <Link href="/blog/website-redesign-cost-small-business-2026" className="text-primary font-bold hover:underline">website redesign costs for small businesses</Link>, <Link href="/blog/website-redesign-checklist-2027" className="text-primary font-bold hover:underline">our website redesign checklist</Link> and <Link href="/blog/signs-website-losing-customers" className="text-primary font-bold hover:underline">signs your website is losing customers</Link>.
            </p>
          </div>
        </section>
        <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <BookingSection />
        </section>
      </main>
      <RelatedLinks {...relatedForService('website-redesign')} />
      <Footer />
    </>
  );
}
