import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions',
  description: 'Website design for personal trainers that captures the January rush, with clear packages and prices, easy intro booking, local SEO and an online coaching option.',
  keywords: ["website design for personal trainers"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-personal-trainers',
  },
  openGraph: {
    title: 'Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions',
    description: 'Website design for personal trainers that captures the January rush, with clear packages and prices, easy intro booking, local SEO and an online coaching option.',
    url: 'https://www.dezignloop.com/blog/website-design-for-personal-trainers',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-23T05:47:00-05:00',
    section: 'Guides',
    tags: ["website design for personal trainers"],
    images: [
      {
        url: 'https://www.dezignloop.com/icon-512x512.png',
        width: 512,
        height: 512,
        alt: 'DezignLoop',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions',
    description: 'Website design for personal trainers that captures the January rush, with clear packages and prices, easy intro booking, local SEO and an online coaching option.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions",
  "description": "Website design for personal trainers that captures the January rush, with clear packages and prices, easy intro booking, local SEO and an online coaching option.",
  "url": "https://www.dezignloop.com/blog/website-design-for-personal-trainers",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-23",
  "dateModified": "2026-12-23",
  "author": {
    "@type": "Organization",
    "name": "DezignLoop",
    "url": "https://www.dezignloop.com/"
  },
  "publisher": {
    "@type": "Organization",
    "name": "DezignLoop",
    "url": "https://www.dezignloop.com/"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.dezignloop.com/blog/website-design-for-personal-trainers"
  }
};

const articleHtml: string = "<h1>Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions</h1>\n<p>Good website design for personal trainers turns a burst of January motivation into a booked first session before that motivation fades. Every new year, people search for help getting fitter, stronger or back into a routine. They compare trainers quickly, often on a phone, and choose the one who feels approachable, credible and easy to contact. If your site hides your prices, your location or your booking route, that enquiry goes to someone else.</p>\n<p>A January visitor is rarely researching for weeks. They have made a resolution, they feel ready now, and they want to know three things: can this trainer help someone like me, what will it cost, and how do I start? Your homepage should answer in seconds, with your face, your area, who you train, and a clear button to book an intro session or free consultation.</p>\n<h2>Lead with your face, your qualifications and who you help</h2>\n<p>Personal training is personal. People are trusting you with their body, their confidence and often their insecurities. A real photo of you, in the space where you train, builds more trust than a stock image of a stranger. Add your qualifications, insurance status where relevant, experience and any specialisms you genuinely offer, such as strength training, postnatal fitness, older adults or beginners returning after a break.</p>\n<p>Say clearly who you help best: a nervous beginner, a busy parent and an experienced lifter want different reassurance. Explain where sessions happen, whether you travel to clients, and what a first session involves. Honest detail beats slogans.</p>\n<p>Transformation stories can help, but only when they are honest and shared with the client&#x27;s clear consent. Use real words, real timeframes and no filters or selective angles that mislead. Never promise guaranteed results, guaranteed weight loss or a set outcome in a set number of weeks. Bodies differ, effort differs, and your wording should respect that. If a client prefers privacy, respect it completely and use other proof instead: qualifications, your approach, and clear answers to common questions.</p>\n<h2>Packages with clear prices and an easy first step</h2>\n<p>Hiding prices is the fastest way to lose January enquiries. People comparing trainers will not email five people just to learn a basic rate. Show your packages clearly: single sessions, blocks, monthly coaching, or small-group options, with what is included in each. If prices vary by location or format, say so and give a starting point. Clear pricing filters out poor-fit enquiries and makes serious visitors more confident.</p>\n<p>Then make the first step small. An intro offer, a free consultation or a first assessment session gives a nervous beginner a low-pressure way to meet you. Say how long it lasts, where it happens, what to bring, and that there is no obligation if that is true. One clear booking button on every key page, with real availability, beats a contact form that disappears into an inbox.</p>\n<p>Booking should work in under a minute on a phone. Ask only for name, contact details, goal and preferred time at first. Confirm instantly, send a reminder, and explain your cancellation policy plainly. Our guide on <a href=\"https://www.dezignloop.com/blog/how-to-add-online-booking-to-your-website\">how to add online booking to your website</a> covers availability, reminders and reducing no-shows. For trainers working inside a larger facility, the same clarity helps, as our guide to <a href=\"https://www.dezignloop.com/blog/website-design-for-gyms\">website design for gyms</a> explains.</p>\n<h2>Local SEO for the January search rush</h2>\n<p>Most personal training clients start with a local search. They look for a trainer near home, near work or near a gym they already use. Create useful pages that combine your service with your area naturally, written for people first. Keep each page distinct rather than swapping place names in copied text. Keep your name, area and phone number consistent across your site and listings, and keep your Google Business Profile current with photos, services and opening hours.</p>\n<p>Ask happy clients for genuine reviews and reply professionally. Publish helpful January content answering beginner questions: what happens in a first session, how often to train, how to restart after a break. Keep advice general and safe, and say when someone should check with a medical professional first.</p>\n<p>Follow up fast. January enquiries go cold quickly because motivation is fragile and competitors reply quickly. Route every enquiry to your phone or booking system with the source page and goal attached. A prompt, friendly reply confirming the next step will win work that a perfect reply two days later will not.</p>\n<h2>Add online coaching without complicating the site</h2>\n<p>Online coaching lets you serve clients who travel, move away or prefer training at home. Give it its own page explaining exactly what is included: programme design, check-ins, form feedback, messaging support and how progress is tracked. Be clear about what is not included, what equipment clients need, and how payment works. Honest boundaries prevent disappointment and refunds.</p>\n<p>Keep the online offer separate from in-person packages. A simple comparison, clear monthly pricing and the same easy booking route are enough. If you use a coaching app, name it and explain how clients access it.</p>\n<h2>What website design for personal trainers costs</h2>\n<p>Costs vary with how much booking, payment and coaching functionality you need. SupportsWP in December 2026 reported freelancer or small studio builds at $700 to $3,000, DIY options at $20 to $50 per month, and advised starting in mid-December to be ready for January. Project Cost Estimator in May 2026 reported a solo trainer build at $1,500 to $10,000, typically around $3,200, with monthly costs of $60 to $280, and booking or coaching apps costing extra.</p>\n<p>Treat those figures as market ranges from those sources, not a quote for your business. A simple site with clear packages and booking may be enough to start. Spend more where it removes friction: fast mobile pages, online payment, reminders and content that answers beginner questions.</p>\n<h2>A practical January checklist</h2>\n<p>Before the resolution rush, test your site on a phone and book a test consultation yourself. Check your prices, location, qualifications and intro offer are current, and that every enquiry reaches you immediately. Review your homepage, packages page and contact page with a beginner&#x27;s eyes.</p>\n<p>Then publish one helpful January article, share it locally, and link it to your booking page. Do those basics well, and your website will catch motivation while it is hot and turn it into clients who actually show up.</p>";

const bodyHtml: string = articleHtml.replace(/^<h1>[\s\S]*?<\/h1>\s*/, "");

export default function BlogArticle() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <section className="pt-40 pb-28 bg-white dark:bg-slate-950 min-h-screen">
        <div className="container mx-auto px-4">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">
              Guides
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-6">
              Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for personal trainers that captures the January rush, with clear packages and prices, easy intro booking, local SEO and an online coaching option.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-personal-trainers')} />

            {/* CTA */}
            <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mt-12">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                Free Strategy Session
              </div>
              <div className="text-2xl font-black text-primary mb-4">
                Ready for a website that brings in more leads?
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6">
                Book a free launch strategy session and we&apos;ll map out exactly
                what your business needs, what it should cost, and how fast it can
                pay for itself. No pressure, no jargon.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
              >
                Book Your Free Strategy Session <ArrowRight size={20} />
              </Link>
              <p className="mt-4 text-sm text-slate-400">
                Prefer to talk?{' '}
                <a href="tel:+18432843078" className="text-primary font-semibold">
                  +1 (843) 284 3078
                </a>{' '}
                &middot;{' '}
                <a href="mailto:support@dezignloop.com" className="text-primary font-semibold">
                  support@dezignloop.com
                </a>
              </p>
            </div>
          </div>

        </div>
      </section>
      <Footer />
    </>
  );
}
