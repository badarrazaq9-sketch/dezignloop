import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForService } from '@/lib/internal-links';

export type EnterpriseServiceContent = {
  slug: string;
  eyebrow: string;
  heading: string;
  intro: string;
  buildTitle: string;
  buildItems: string[];
  included: string[];
  process: { title: string; text: string }[];
  roles: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export default function EnterpriseServicePage({ content }: { content: EnterpriseServiceContent }) {
  return (
    <>
      <Navbar />
      <main className="bg-slate-50 dark:bg-slate-950">
        <section className="pt-48 pb-24">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">
              {content.eyebrow}
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">
              {content.heading}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg mt-6">{content.intro}</p>
            <p className="text-slate-600 dark:text-slate-400 mt-4">
              This is a custom-quoted service. We scope the work first, then give you a written quote for that
              scope. There is no fixed starter package for a system like this.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="bg-primary text-white font-bold px-8 py-4 rounded-full">
                Book a discovery call
              </Link>
              <Link
                href="/questionnaire?service=custom-software"
                className="border border-slate-300 dark:border-slate-700 font-bold px-8 py-4 rounded-full text-slate-900 dark:text-white"
              >
                Start the project questionnaire
              </Link>
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">{content.buildTitle}</h2>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                {content.buildItems.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">
                What is included in the engagement
              </h2>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                {content.included.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 text-center">How we deliver it</h2>
            <p className="text-slate-600 dark:text-slate-400 text-center max-w-3xl mx-auto mb-10">
              A realistic process for a system your team will rely on every day: understand the operation first,
              agree the architecture and quote, build in reviewable stages, test properly, then deploy with
              documentation and support in place.
            </p>
            <ol className="grid md:grid-cols-2 gap-6">
              {content.process.map((step, index) => (
                <li key={step.title} className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
                  <span className="text-primary font-black text-sm uppercase tracking-widest">
                    Step {index + 1}
                  </span>
                  <h3 className="font-black text-xl text-slate-900 dark:text-white mt-2 mb-2">{step.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pb-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 text-center">
              The product team behind the build
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-center max-w-3xl mx-auto mb-10">
              You work with a dedicated product team, with the roles your scope actually needs. One lead stays
              accountable for scope, timeline and communication throughout.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.roles.map((role) => (
                <div key={role.title} className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
                  <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2">{role.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{role.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-8 text-center">Common questions</h2>
            <div className="space-y-6">
              {content.faqs.map((faq) => (
                <div key={faq.q} className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm">
                  <h3 className="font-black text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-600 dark:text-slate-400 mt-12">
              Planning something smaller first? See our{' '}
              <Link href="/pricing" className="text-primary font-bold hover:underline">
                fixed packages for small businesses
              </Link>
              , or read about{' '}
              <Link href="/services/custom-development" className="text-primary font-bold hover:underline">
                custom development
              </Link>{' '}
              and{' '}
              <Link href="/services/mobile-app-development" className="text-primary font-bold hover:underline">
                mobile app development
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <BookingSection />
        </section>
      </main>
      <RelatedLinks {...relatedForService(content.slug)} showPricing={false} />
      <Footer />
    </>
  );
}
