import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForService } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'AI Chatbot Development for Small Businesses | DezignLoop',
  description: 'AI chatbot development for small business websites in the US and UK. Answer customer questions, capture leads and hand serious enquiries to your team. Get a quote.',
  alternates: { canonical: 'https://www.dezignloop.com/services/ai-chatbot-development' },
  openGraph: {
    title: 'AI Chatbot Development for Small Businesses | DezignLoop',
    description: 'AI chatbot development for small business websites in the US and UK. Answer customer questions, capture leads and hand serious enquiries to your team. Get a quote.',
    url: 'https://www.dezignloop.com/services/ai-chatbot-development',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.dezignloop.com/services/ai-chatbot-development/#webpage',
      url: 'https://www.dezignloop.com/services/ai-chatbot-development',
      name: 'AI Chatbot Development for Small Businesses | DezignLoop',
      isPartOf: { '@id': 'https://www.dezignloop.com/#website' },
      about: { '@id': 'https://www.dezignloop.com/#organization' },
      description: 'AI chatbot development for small business websites in the US and UK. Answer customer questions, capture leads and hand serious enquiries to your team. Get a quote.',
    },
    {
      '@type': 'Service',
      serviceType: 'AI Chatbot Development',
      provider: { '@id': 'https://www.dezignloop.com/#organization' },
      areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'United Kingdom' }],
      description: 'AI chatbot development for small business websites in the US and UK. Answer customer questions, capture leads and hand serious enquiries to your team. Get a quote.',
    },
  ],
};

const included = ['Chat assistant trained on your services, prices you choose to publish and common questions', 'Lead capture inside the chat, with email and phone asked naturally', 'Human handover route for serious or sensitive enquiries', 'Website install and testing on desktop and mobile', 'Guardrails so the assistant stays on your business topics', 'Training notes so your team knows how to update answers'];
const steps = ['We review your services, common customer questions and lead process.', 'We build and train the assistant on approved business information.', 'You test real customer questions with us before launch.', 'We install it on your website and check lead delivery end to end.'];
const faqs = [{q:'Will the chatbot replace my team?',a:'No. It handles common questions and captures enquiries. Serious, sensitive or ready-to-buy conversations are handed to your team.'},
{q:'What does it cost?',a:'Every business needs a different setup, so we quote after a short review of your website and questions. Contact us for a quote with no obligation.'},
{q:'Can it answer questions about my services?',a:'Yes. It is trained on the service information and answers you approve, and it is set to stay within those topics.'}];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="bg-slate-50 dark:bg-slate-950">
        <section className="pt-48 pb-24">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">AI Chatbot Development</span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">An AI chatbot that answers customers and captures leads</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg mt-6">Customers expect a quick answer before they call or book. We add a trained AI chat assistant to your website that answers common questions in your business voice, guides visitors to the right service, and collects contact details from serious enquiries so your team can follow up.</p>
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
              <Link href="/services/answer-engine-optimization-aeo-geo" className="text-primary font-bold hover:underline">AEO and GEO AI search visibility</Link>,{' '}
              <Link href="/services/web-design" className="text-primary font-bold hover:underline">web design</Link> and{' '}
              <Link href="/services/lead-generation" className="text-primary font-bold hover:underline">lead generation</Link>.
            </p>
          </div>
        </section>
        <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <BookingSection />
        </section>
      </main>
      <RelatedLinks {...relatedForService('ai-chatbot-development')} />
      <Footer />
    </>
  );
}
