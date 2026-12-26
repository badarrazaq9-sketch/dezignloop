import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForService } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Landing Page Design Services for Small Businesses | DezignLoop',
  description: 'Landing page design for ads, offers and campaigns in the US and UK. One clear offer, one clear call to action, built to turn clicks into enquiries and sales. Get a quote.',
  alternates: { canonical: 'https://www.dezignloop.com/services/landing-page-design' },
  openGraph: {
    title: 'Landing Page Design Services for Small Businesses | DezignLoop',
    description: 'Landing page design for ads, offers and campaigns in the US and UK. One clear offer, one clear call to action, built to turn clicks into enquiries and sales. Get a quote.',
    url: 'https://www.dezignloop.com/services/landing-page-design',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/landing-page-design/#webpage',
      url: 'https://www.dezignloop.com/services/landing-page-design',
      name: 'Landing Page Design Services for Small Businesses | DezignLoop',
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description: 'Landing page design for ads, offers and campaigns in the US and UK. One clear offer, one clear call to action, built to turn clicks into enquiries and sales. Get a quote.',
    },
    {
      '@type': 'Service',
      serviceType: 'Landing Page Design',
      provider: { '@id': 'https://www.dezignloop.com/#organization' },
      areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'United Kingdom' }],
      description: 'Landing page design for ads, offers and campaigns in the US and UK. One clear offer, one clear call to action, built to turn clicks into enquiries and sales. Get a quote.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
                "@type": "Question",
                "name": "How is a landing page different from my website homepage?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Your homepage serves everyone. A landing page serves one campaign and one audience, with one offer and one call to action, so visitors decide faster and fewer clicks are wasted."
                }
        },
        {
                "@type": "Question",
                "name": "Can you build landing pages for Google or Facebook ads?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. We match the page headline and offer to your ad so visitors see exactly what they clicked for, and we keep the page fast on mobile where most ad clicks land."
                }
        },
        {
                "@type": "Question",
                "name": "What does a landing page cost?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "It is quote-based and depends on copy, design and integrations. See our pricing page for package starting points, or contact us for a fixed quote for your campaign."
                }
        },
        {
                "@type": "Question",
                "name": "Will the page match my existing branding?",
                "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. We use your logo, colours and fonts so the campaign feels like part of your business, not a separate site."
                }
        }
],
    },
  ],
};

const included = [
  "One clear offer and headline matched to your ad or campaign message",
  "Call to action above the fold and repeated at natural decision points",
  "Trust elements placed where visitors hesitate: reviews you supply, guarantees you offer, clear pricing or quote route",
  "Fast-loading, mobile-first layout, since most campaign clicks are on phones",
  "Enquiry form or booking route connected so leads reach you directly",
  "Copy structure written around your customer questions, not just features"
];
const steps = [
  "Tell us the offer, the audience and where the traffic will come from.",
  "We draft the page structure and copy angle for your approval before design.",
  "We design and build the page in your brand style and connect the form or booking route.",
  "You review on mobile and desktop, we refine, then launch and test lead delivery end to end."
];
const faqs = [
  {
    "q": "How is a landing page different from my website homepage?",
    "a": "Your homepage serves everyone. A landing page serves one campaign and one audience, with one offer and one call to action, so visitors decide faster and fewer clicks are wasted."
  },
  {
    "q": "Can you build landing pages for Google or Facebook ads?",
    "a": "Yes. We match the page headline and offer to your ad so visitors see exactly what they clicked for, and we keep the page fast on mobile where most ad clicks land."
  },
  {
    "q": "What does a landing page cost?",
    "a": "It is quote-based and depends on copy, design and integrations. See our pricing page for package starting points, or contact us for a fixed quote for your campaign."
  },
  {
    "q": "Will the page match my existing branding?",
    "a": "Yes. We use your logo, colours and fonts so the campaign feels like part of your business, not a separate site."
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
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">Landing Page Design</span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">A landing page built for one job: turning clicks into customers</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg mt-6">Sending ad or social traffic to your homepage wastes money, because visitors have to hunt for the offer they clicked on. A dedicated landing page matches the promise in your ad, answers the key questions fast, and gives visitors one clear next step: call, book, buy or enquire. We design and build landing pages for campaigns, services, products and lead magnets, matched to your brand and ready to connect to your ads.</p>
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
              Related services: <Link href="/services/lead-generation" className="text-primary font-bold hover:underline">lead generation</Link>, <Link href="/services/web-design" className="text-primary font-bold hover:underline">web design</Link> and <Link href="/services/shopify-conversion-rate-optimization" className="text-primary font-bold hover:underline">Shopify conversion rate optimization</Link>.
            </p>
            <p className="text-center text-slate-600 dark:text-slate-400 mt-4">
              Helpful reading: <Link href="/blog/how-much-does-a-landing-page-cost-2026" className="text-primary font-bold hover:underline">how much a landing page costs</Link>, <Link href="/blog/how-to-get-more-leads-from-your-website" className="text-primary font-bold hover:underline">how to get more leads from your website</Link> and <Link href="/blog/how-to-increase-website-conversion-rate-small-business" className="text-primary font-bold hover:underline">how to increase your website conversion rate</Link>.
            </p>
          </div>
        </section>
        <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <BookingSection />
        </section>
      </main>
      <RelatedLinks {...relatedForService('landing-page-design')} />
      <Footer />
    </>
  );
}
