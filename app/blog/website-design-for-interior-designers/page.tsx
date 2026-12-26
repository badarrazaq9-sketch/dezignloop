import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients',
  description: 'Website design for interior designers explained, with 2026 market costs, portfolio pages, enquiry qualification and the details that win bigger projects.',
  keywords: ["website design for interior designers"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-interior-designers',
  },
  openGraph: {
    title: 'Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients',
    description: 'Website design for interior designers explained, with 2026 market costs, portfolio pages, enquiry qualification and the details that win bigger projects.',
    url: 'https://www.dezignloop.com/blog/website-design-for-interior-designers',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-20T05:47:00-05:00',
    section: 'Guides',
    tags: ["website design for interior designers"],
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
    title: 'Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients',
    description: 'Website design for interior designers explained, with 2026 market costs, portfolio pages, enquiry qualification and the details that win bigger projects.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients",
  "description": "Website design for interior designers explained, with 2026 market costs, portfolio pages, enquiry qualification and the details that win bigger projects.",
  "url": "https://www.dezignloop.com/blog/website-design-for-interior-designers",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-20",
  "dateModified": "2026-12-20",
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
    "@id": "https://www.dezignloop.com/blog/website-design-for-interior-designers"
  }
};

const articleHtml: string = "<h1>Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients</h1>\n<p>Good website design for interior designers has one job: to make a homeowner with a serious budget feel, within a minute, that your studio is the safe pair of hands for their home. They arrive from Instagram, a referral or a search for designers in their city. They look at your projects, they judge your taste, and then they look for the practical answers: what services you offer, what a project typically costs, where you work, and how to start. Studios that answer all of that beautifully get the enquiry. Studios that show pretty pictures and hide everything else get admired and skipped.</p>\n<p>January is planning season. Homeowners who hosted over the holidays have seen their rooms with fresh eyes, new budgets open, and spring renovations get booked with designers who look ready. A portfolio site that is finished, fast and clear before that wave is worth more than a redesign launched in March.</p>\n<h2>What website design for interior designers costs in 2026</h2>\n<p>Published 2026 guides give a useful spread. Codeify Digital, updated in December 2026, puts an interior designer website at roughly $500 to $8,000 to build, with most professional studio sites landing at $2,000 to $5,000, a template portfolio at $500 to $2,500, a fully custom agency build at $5,000 to $8,000 or more, and running costs of about $30 to $150 a month. Project Cost Estimator, updated in July 2026, reports higher United States figures: $4,350 to $13,800 with a freelancer or $10,150 to $29,000 with an agency, a median near $9,050 for a portfolio-led studio site, and £2,750 to £8,750 with a freelancer in the United Kingdom.</p>\n<p>Those are market figures from other firms, not a quote. The gap between the guides is really a gap in scope. A clean portfolio with service pages and an enquiry form sits at the lower end. A site with project galleries you can filter, an e-design offer with payments, a trade programme or a client portal sits at the upper end, and earns it back if those offers are real parts of your business.</p>\n<p>Budget for photography either way. No build budget rescues weak project images, and professional photography of finished rooms is the single highest-return line in the whole project.</p>\n<h2>The portfolio pages that sell the next project</h2>\n<p>Every project deserves its own page, not just a gallery grid. Show the room, the brief in the client&#x27;s own terms, what you changed and why, and the result in full-width images that load fast on a phone. Homeowners are not buying cushions; they are buying judgement, and a short story per project proves yours better than twenty uncaptioned photographs.</p>\n<p>Organise projects the way clients think: by room, by home type or by service. A couple planning a kitchen renovation should reach kitchen projects in one tap, and a developer furnishing show homes should find that work just as quickly.</p>\n<p>Service pages come next, written plainly. Full-service design, e-design, a single-room refresh and trade work are different offers with different prices and timelines. A page for each, saying who it suits, what is included and what it typically costs, filters out poor-fit enquiries before they reach your inbox. Our guide to <a href=\"https://www.dezignloop.com/blog/how-to-increase-website-conversion-rate-small-business\">increasing your website conversion rate</a> covers the enquiry side, and studios refreshing their identity should also read our piece on <a href=\"https://www.dezignloop.com/blog/how-much-does-a-logo-cost-small-business\">how much a logo costs</a> before commissioning anything.</p>\n<h2>Enquiry forms that qualify without scaring people off</h2>\n<p>The enquiry form is where good studios quietly win. Ask for the property type, the rooms involved, the location, a budget range and a start date, and you can reply with a useful first message instead of a round of emails. Keep it short enough to finish on a phone, and explain why you ask: so the first call can be about their home, not your price list.</p>\n<p>Publishing a starting point for fees helps more than it hurts. Designers fear it will scare clients away, but the clients it scares away were never going to pay full-service fees, and the right clients read it as confidence. You are not quoting their project; you are saving both sides a polite, wasted call.</p>\n<p>A booking link for a short discovery call, with real availability, turns warm interest into a diary entry while the project is still front of mind.</p>\n<h2>Looking as good as the rooms you design</h2>\n<p>Your website is the first room a client walks into. Typography, spacing and image treatment tell them whether your taste can be trusted with their home, so design restraint matters more here than in almost any other trade. One or two typefaces, generous white space, consistent image ratios and no clutter.</p>\n<p>Performance is part of the impression. Large project images must be compressed and served at the size the screen needs, or the portfolio that should impress will crawl on the phones most clients browse on. Test every project page on a mid-range phone, not just your studio monitor.</p>\n<p>Local pages matter too. If you serve a city and its suburbs, say so clearly, with the areas named. Homeowners search for designers near them, and a studio that never states where it works loses enquiries it never sees.</p>\n<h2>What to ask before you hire anyone</h2>\n<p>Ask who owns the domain, the content and the project photography if you move. Ask whether you can add a project yourself in ten minutes, because a portfolio you cannot update will be out of date within a season. Ask how enquiries, call bookings and any e-design payments connect to the tools you already use.</p>\n<p>Finally, ask how success will be measured. Qualified enquiries, discovery calls booked and the average size of project that arrives through the site are the numbers that pay for the build. A designer website is not an online brochure. Built properly, it is your best salesperson: showing your taste, stating your terms with confidence, and turning January planning searches into the full-service clients your studio actually wants.</p>";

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
              Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for interior designers explained, with 2026 market costs, portfolio pages, enquiry qualification and the details that win bigger projects.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-interior-designers')} />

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
