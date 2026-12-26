import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Photographers: Book More Shoots, Not Just Likes',
  description: 'Website design for photographers explained, with 2026 costs, fast galleries, pricing pages and enquiry forms that turn portfolio views into booked shoots.',
  keywords: ["website design for photographers"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-photographers',
  },
  openGraph: {
    title: 'Website Design for Photographers: Book More Shoots, Not Just Likes',
    description: 'Website design for photographers explained, with 2026 costs, fast galleries, pricing pages and enquiry forms that turn portfolio views into booked shoots.',
    url: 'https://www.dezignloop.com/blog/website-design-for-photographers',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-21T05:47:00-05:00',
    section: 'Guides',
    tags: ["website design for photographers"],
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
    title: 'Website Design for Photographers: Book More Shoots, Not Just Likes',
    description: 'Website design for photographers explained, with 2026 costs, fast galleries, pricing pages and enquiry forms that turn portfolio views into booked shoots.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Photographers: Book More Shoots, Not Just Likes",
  "description": "Website design for photographers explained, with 2026 costs, fast galleries, pricing pages and enquiry forms that turn portfolio views into booked shoots.",
  "url": "https://www.dezignloop.com/blog/website-design-for-photographers",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-21",
  "dateModified": "2026-12-21",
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
    "@id": "https://www.dezignloop.com/blog/website-design-for-photographers"
  }
};

const articleHtml: string = "<h1>Website Design for Photographers: Book More Shoots, Not Just Likes</h1>\n<p>Good website design for photographers has one job: turn a visitor who loves your work into an enquiry with a date, a place and a budget. Social media is fine for discovery, but couples, brands and families still check your own site before they trust you with a wedding, a newborn session or a company shoot. If the galleries load slowly, prices are hidden and the contact form asks for everything except the date, that visitor quietly moves on.</p>\n<p>The turn of the year is a strong moment to fix this. Engagement season brings wedding enquiries, businesses plan fresh brand photography for January, and families book spring sessions early. A site that answers the practical questions quickly will win work from photographers with better portfolios and worse websites.</p>\n<h2>What website design for photographers costs in 2026</h2>\n<p>Published 2026 guides give a useful spread. Apex Web Expert, updated 13 November 2026 and citing Project Cost Estimator data from more than 600 project quotes, put portfolio builders at $12 to $39 a month, a freelance custom build at $2,200 to $7,250, and an agency build at $5,100 to $17,400. Adviita, updated July 2026, put photographer-focused platforms with client proofing at roughly $400 to $1,000 a year, and a custom design with proofing at $2,000 to $6,000 one time plus hosting.</p>\n<p>Those are market figures from other firms, not a quote. The gap usually comes down to who writes the pages, how many genres you shoot, and whether client galleries, print sales and booking with payment are included. Apex notes a print store typically adds $500 to $1,500, and running costs of $30 to $120 a month on top. Budget for the platform or hosting, your domain and business email either way, and ask who owns the site and content if you ever move.</p>\n<h2>Galleries that sell without slowing the page</h2>\n<p>Your best work should lead, but it has to load fast on a phone. Apex cites a November 2026 comparison of 205 working photographers&#x27; homepages that found a median largest contentful paint of 3.1 seconds on Squarespace sites, with only 34% meeting Google&#x27;s 2.5 second threshold. Heavy, uncompressed galleries are the usual cause.</p>\n<p>Keep the first screen light, compress and size every image for where it appears, and show fewer, stronger photographs per gallery. Separate galleries by the work you actually want more of: weddings, families, brands or events. A visitor should recognise their own shoot in your pages within seconds, and each gallery should end with one clear next step, not a dead end.</p>\n<h2>Pricing and enquiry pages that filter kindly</h2>\n<p>Photographers often hide prices hoping to start a conversation. In practice, silence creates enquiries from people far outside your budget and silence from people inside it. A simple investment page with starting prices or collections, what is included and how booking works lets the right clients enquire with confidence.</p>\n<p>Your enquiry form should ask for names, email, shoot type, date or rough timing, location and a budget range, then one open box. That is enough to reply personally and check availability before a call. An automatic acknowledgement, followed by a human reply within one working day, beats a beautiful brochure with a slow inbox. Connect the form to your studio system so no enquiry sits unread during your busiest weeks.</p>\n<h2>Local search for photographers</h2>\n<p>Most photography work is local or destination based, so say plainly where you shoot. Use your town and service area in page titles and headings where it reads naturally, keep your Google Business Profile details matching the site, and build honest pages for venues and towns where you genuinely work. One real page about a venue you know well is worth more than ten thin pages with the town name swapped.</p>\n<p>Reviews with names, venues and shoot types build the trust that a gallery alone cannot. Our guide to <a href=\"https://www.dezignloop.com/blog/how-to-get-more-leads-from-your-website\">getting more leads from your website</a> covers the enquiry basics, and our <a href=\"https://www.dezignloop.com/blog/local-seo-playbook-2026\">local SEO playbook</a> helps you show up where clients search.</p>\n<h2>Questions to ask before you hire</h2>\n<p>Ask who writes the words, whether image compression and speed work are included, how client galleries and print sales will be handled, what the monthly cost is after launch, and what you own at the end. Ask to see a live photographer&#x27;s site on your phone, not only screenshots. If a quote sits far below the ranges above, ask which pieces are missing.</p>\n<p>If you are ready for a site that books shoots rather than collecting compliments, talk to DezignLoop about the work you want more of, where you shoot and the dates you want to fill. We will look at your current pages and tell you plainly what to fix first.</p>\n<p>One final check before launch: open your own site on your phone, on mobile data rather than office wifi, and try to enquire as a stranger would. Time how long the first gallery takes to appear, count the taps to reach the form, and read your pricing page as if you had never met yourself. Anything that frustrates you in that test will frustrate a client with money ready to spend, and it is far cheaper to fix before engagement season than during it.</p>";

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
              Website Design for Photographers: Book More Shoots, Not Just Likes
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for photographers explained, with 2026 costs, fast galleries, pricing pages and enquiry forms that turn portfolio views into booked shoots.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-photographers')} />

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
