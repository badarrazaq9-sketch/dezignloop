import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForService } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Shopify Conversion Rate Optimization (CRO) Services | DezignLoop',
  description: 'Shopify conversion rate optimization for US and UK stores. We audit your product pages, cart and checkout journey, then fix the friction stopping shoppers from buying. Get a quote.',
  alternates: { canonical: 'https://www.dezignloop.com/services/shopify-conversion-rate-optimization' },
  openGraph: {
    title: 'Shopify Conversion Rate Optimization (CRO) Services | DezignLoop',
    description: 'Shopify conversion rate optimization for US and UK stores. We audit your product pages, cart and checkout journey, then fix the friction stopping shoppers from buying. Get a quote.',
    url: 'https://www.dezignloop.com/services/shopify-conversion-rate-optimization',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/shopify-conversion-rate-optimization/#webpage',
      url: 'https://www.dezignloop.com/services/shopify-conversion-rate-optimization',
      name: 'Shopify Conversion Rate Optimization (CRO) Services | DezignLoop',
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description: 'Shopify conversion rate optimization for US and UK stores. We audit your product pages, cart and checkout journey, then fix the friction stopping shoppers from buying. Get a quote.',
    },
    {
      '@type': 'Service',
      serviceType: 'Shopify CRO Services',
      provider: { '@id': 'https://www.dezignloop.com/#organization' },
      areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'United Kingdom' }],
      description: 'Shopify conversion rate optimization for US and UK stores. We audit your product pages, cart and checkout journey, then fix the friction stopping shoppers from buying. Get a quote.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
                "@type": "Question",
                "name": "Will CRO guarantee more sales?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No honest agency can guarantee a sales figure, and we will not invent one. CRO removes the friction that stops ready buyers, which gives your existing traffic a better chance to convert. We agree the exact fixes and quote before any work starts."
                }
        },
        {
                "@type": "Question",
                "name": "Do I need a full store redesign?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Usually not. Most stores convert better after targeted fixes to product pages, cart and mobile layout. If a redesign is genuinely the better route, we will say so and quote it separately."
                }
        },
        {
                "@type": "Question",
                "name": "What does Shopify CRO cost?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "It depends on your store size and how much needs fixing, so it is quote-based. Send us your store link through the contact page and we will reply with a clear quote and no obligation."
                }
        },
        {
                "@type": "Question",
                "name": "Can you work on my existing Shopify theme?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. We work within your current theme wherever possible, keep changes reversible, and test before anything goes live."
                }
        }
],
    },
  ],
};

const included = [
  "Full store audit: homepage, collections, product pages, cart and checkout journey",
  "Product page improvements: offer clarity, trust signals, reviews placement and buy-button visibility",
  "Mobile buying experience review, where most store traffic now shops",
  "Cart and checkout friction fixes, including shipping and returns clarity",
  "Speed and image-weight checks that affect shoppers on slower connections",
  "A prioritised fix list, implemented for you or handed over with clear notes"
];
const steps = [
  "We review your store and, where you can share it, your analytics and best-selling products.",
  "You get a prioritised list of conversion fixes, explained in plain language with a fixed quote.",
  "We implement the agreed changes on your Shopify theme and test them on desktop and mobile.",
  "We check the live store end to end, including a test journey to checkout, before handing over."
];
const faqs = [
  {
    "q": "Will CRO guarantee more sales?",
    "a": "No honest agency can guarantee a sales figure, and we will not invent one. CRO removes the friction that stops ready buyers, which gives your existing traffic a better chance to convert. We agree the exact fixes and quote before any work starts."
  },
  {
    "q": "Do I need a full store redesign?",
    "a": "Usually not. Most stores convert better after targeted fixes to product pages, cart and mobile layout. If a redesign is genuinely the better route, we will say so and quote it separately."
  },
  {
    "q": "What does Shopify CRO cost?",
    "a": "It depends on your store size and how much needs fixing, so it is quote-based. Send us your store link through the contact page and we will reply with a clear quote and no obligation."
  },
  {
    "q": "Can you work on my existing Shopify theme?",
    "a": "Yes. We work within your current theme wherever possible, keep changes reversible, and test before anything goes live."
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
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">Shopify CRO Services</span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">Your Shopify store gets traffic. We help more of it buy.</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg mt-6">If shoppers visit your Shopify store but leave without ordering, the problem is usually friction: unclear product pages, weak calls to action, surprise costs, or a slow mobile experience. Our Shopify CRO service audits the full buying journey and makes practical, measured changes so more of the traffic you already have turns into orders. No redesign for the sake of it, and no promised percentages, just clear fixes in priority order.</p>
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
              Related services: <Link href="/services/ecommerce-web-development" className="text-primary font-bold hover:underline">e-commerce development</Link>, <Link href="/services/landing-page-design" className="text-primary font-bold hover:underline">landing page design</Link> and <Link href="/services/ai-chatbot-development" className="text-primary font-bold hover:underline">AI chatbot development</Link>.
            </p>
            <p className="text-center text-slate-600 dark:text-slate-400 mt-4">
              Helpful reading: <Link href="/blog/how-to-increase-website-conversion-rate-small-business" className="text-primary font-bold hover:underline">how to increase your website conversion rate</Link>, <Link href="/blog/how-much-does-a-shopify-website-cost-2026" className="text-primary font-bold hover:underline">how much a Shopify website costs</Link> and <Link href="/blog/shopify-vs-wordpress-small-business" className="text-primary font-bold hover:underline">Shopify vs WordPress for small businesses</Link>.
            </p>
          </div>
        </section>
        <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <BookingSection />
        </section>
      </main>
      <RelatedLinks {...relatedForService('shopify-conversion-rate-optimization')} />
      <Footer />
    </>
  );
}
