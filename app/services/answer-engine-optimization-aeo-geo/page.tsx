import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForService } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'AEO and GEO AI Search Visibility Services | DezignLoop',
  description: 'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) for small businesses in the US and UK. Help AI search tools understand and cite your business. Get a quote.',
  alternates: { canonical: 'https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo' },
  openGraph: {
    title: 'AEO and GEO AI Search Visibility Services | DezignLoop',
    description: 'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) for small businesses in the US and UK. Help AI search tools understand and cite your business. Get a quote.',
    url: 'https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo/#webpage',
      url: 'https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo',
      name: 'AEO and GEO AI Search Visibility Services | DezignLoop',
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description: 'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) for small businesses in the US and UK. Help AI search tools understand and cite your business. Get a quote.',
    },
    {
      '@type': 'Service',
      serviceType: 'AEO / GEO AI Search Visibility',
      provider: { '@id': 'https://www.dezignloop.com/#organization' },
      areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'United Kingdom' }],
      description: 'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) for small businesses in the US and UK. Help AI search tools understand and cite your business. Get a quote.',
    },
  ],
};

const included = ['AI visibility review of your key services and buyer questions', 'Clear service pages written around real customer questions', 'Structured data and entity signals for your business and services', 'FAQ and answer content that AI tools can quote accurately', 'Internal linking between services, blogs and contact pages', 'Local and trust signals checked for consistency'];
const steps = ['We check how your business appears for key buyer questions.', 'We map the questions customers ask before they hire.', 'We improve service content, structure and internal links.', 'We recheck visibility and report what changed, without promising rankings.'];
const faqs = [{q:'What is AEO and GEO?',a:'AEO helps answer engines give clear answers about your business. GEO helps generative AI tools understand and cite your business. Both build on good SEO, they do not replace it.'},
{q:'Can you guarantee my business will be recommended by AI?',a:'No honest provider can guarantee that. We improve the clarity, structure and proof AI tools use, then report what we find.'},
{q:'What does it cost?',a:'Scope depends on your website and services, so we quote after a short visibility review. Contact us for a quote with no obligation.'}];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="bg-slate-50 dark:bg-slate-950">
        <section className="pt-48 pb-24">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">AEO / GEO AI Search Visibility</span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">Get found when customers ask AI search tools</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg mt-6">Customers now ask Google AI answers, ChatGPT and other AI tools who to hire. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) make your services, location, proof and answers clear enough for those tools to understand your business and mention it with confidence.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="bg-primary text-white font-bold px-8 py-4 rounded-full">Get a quote</Link>
              <Link href="/services" className="border border-slate-300 dark:border-slate-700 font-bold px-8 py-4 rounded-full text-slate-900 dark:text-white">All services</Link>
            </div>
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
              Related services: 
              <Link href="/services/search-engine-optimization-seo" className="text-primary font-bold hover:underline">SEO</Link>,{' '}
              <Link href="/services/ai-chatbot-development" className="text-primary font-bold hover:underline">AI chatbot development</Link> and{' '}
              <Link href="/services/web-design" className="text-primary font-bold hover:underline">web design</Link>.
            </p>
          </div>
        </section>
        <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <BookingSection />
        </section>
      </main>
      <RelatedLinks {...relatedForService('answer-engine-optimization-aeo-geo')} />
      <Footer />
    </>
  );
}
