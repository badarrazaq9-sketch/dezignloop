import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Stranger Things and the Upside Down: What It Teaches About Your Business Website',
  description: 'Stranger Things is back for its final season. Its Upside Down is a useful metaphor for the hidden side of a business website: broken forms, slow pages and confusing navigation customers feel first.',
  keywords: ['Stranger Things', 'business website problems', 'website user experience'],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/stranger-things-lessons-for-your-business-website',
  },
  openGraph: {
    title: 'Stranger Things and the Upside Down: What It Teaches About Your Business Website',
    description: 'Stranger Things is back for its final season. Its Upside Down is a useful metaphor for the hidden side of a business website: broken forms, slow pages and confusing navigation customers feel first.',
    url: 'https://www.dezignloop.com/blog/stranger-things-lessons-for-your-business-website',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-11T17:45:00-05:00',
    section: 'Guides',
    tags: ['Stranger Things','business website','website fixes'],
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
    title: 'Stranger Things and the Upside Down: What It Teaches About Your Business Website',
    description: 'Stranger Things is back for its final season. Its Upside Down is a useful metaphor for the hidden side of a business website: broken forms, slow pages and confusing navigation customers feel first.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Stranger Things and the Upside Down: What It Teaches About Your Business Website",
  "description": "Stranger Things is back for its final season. Its Upside Down is a useful metaphor for the hidden side of a business website: broken forms, slow pages and confusing navigation customers feel first.",
  "url": "https://www.dezignloop.com/blog/stranger-things-lessons-for-your-business-website",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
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
    "@id": "https://www.dezignloop.com/blog/stranger-things-lessons-for-your-business-website"
  }
};

const articleHtml: string = `<h1>Stranger Things and the Upside Down: What It Teaches About Your Business Website</h1>
<p>Stranger Things is having quite a farewell. The final season's first volume arrived on 26 November 2026 and picked up 59.6 million views in five days, with the second volume due on Christmas Day and a two-hour finale on 31 December. Plenty of people will spend the holidays in Hawkins. To be clear at the start, DezignLoop has no connection to the show. We are borrowing one idea from it, because it describes something we see on business websites every week.</p>
<p>Every website has an Upside Down. It is the hidden version of your site that customers experience while you see the tidy one. You see the homepage you approved. They meet the contact form that quietly fails, the page that takes forever on a phone, the menu that sends them in circles, and the opening hours from two years ago. Nothing looks dramatic from your side of the screen. From theirs, the place feels cold, confusing and slightly unsafe, so they leave.</p>
<h2>What Stranger Things Gets Right About Hidden Problems</h2>
<p>In the show, trouble rarely announces itself all at once. Lights flicker. A radio crackles. Small things stop behaving normally, and the people who pay attention to those signals are the ones who stay ahead of the danger. Websites work in much the same way. The warning signs are usually small long before they become expensive: a form submission that never arrives, a customer who says they could not find your number, a page that looks fine on your office computer but falls apart on a phone.</p>
<p>The mistake is assuming that because the front of the site looks presentable, the whole experience is healthy. Visitors do not judge your business by your intentions. They judge it by the version they can touch. If that version is slow, broken or out of date, they quietly conclude that dealing with you will feel the same way.</p>
<h2>The Four Corners of Most Websites' Upside Down</h2>
<h3>1. Forms that swallow enquiries</h3>
<p>This is the most costly hidden problem we find. A form can look perfect and still fail to deliver because an email setting changed, a spam filter got aggressive, or a plugin update broke something behind the scenes. You hear silence and assume demand is quiet. Meanwhile, real enquiries are vanishing. Test every form on your site yourself, from submission to the inbox it should land in, and do it on a schedule rather than once at launch. If a visitor takes the time to write to you, the least the site can do is pass the message on.</p>
<h3>2. Pages that crawl on real connections</h3>
<p>Owners usually test their site on fast office Wi-Fi, on a desktop, with the page already cached. Customers arrive on mobile data, in a car park, on a phone that is three years old. Oversized images, heavy scripts and cluttered page builders make that first load drag, and people do not wait around to admire the effort. Speed is not a technical nicety. It is the front door. If it sticks, many visitors never come in.</p>
<h3>3. Navigation that needs a map</h3>
<p>Confusing navigation is its own dark dimension. Menus stuffed with internal jargon, services buried three clicks deep, buttons that lead to pages with different names, and no obvious way to contact you. You know where everything is because you built the structure. A first-time visitor does not. They should be able to answer three questions within seconds: what you do, whether it is for them, and what to do next. If they have to hunt, the hunt usually ends on a competitor's site.</p>
<h3>4. Stale details that erode trust</h3>
<p>Old prices, a former team member still listed, a blog that stopped in 2023, broken links, a map pointing at your previous address. None of these feels urgent in isolation. Together they tell a visitor that nobody is minding the shop. Trust is built from small consistencies, and it leaks away the same way. Our guide to <a href="https://www.dezignloop.com/blog/signs-website-losing-customers">signs your website is losing customers</a> covers several of these warning signs in more detail.</p>
<h2>How to Explore Your Own Upside Down</h2>
<p>You do not need special equipment. You need to visit your site the way a stranger would. Open it on your phone with Wi-Fi switched off. Time how long the homepage takes to become usable. Try to find your main service and your contact details without using knowledge only you would have. Submit your own contact form and confirm the message arrives where it should. Tap every button on your busiest pages. Read your homepage out loud and ask whether it says plainly who you help and how.</p>
<p>Then look at the numbers you already have. If plenty of people visit but few enquire, the gap between those figures is where the hidden problems live. Check which pages people leave from most, whether mobile visitors behave differently from desktop ones, and whether enquiries dropped after a particular change. Data will not tell you everything, but it points at the doors worth opening first.</p>
<h2>Fix in the Order Customers Feel It</h2>
<p>Start with anything that blocks contact: broken forms, wrong phone numbers, dead links to your booking or checkout pages. Next, speed on mobile, because it affects every single visit. Then clarity: a homepage headline that says what you do, navigation labelled in your customers' words, and one obvious next step on each page. After that, sweep up the stale details. This order matters because it repairs the experience in the sequence visitors actually live it.</p>
<p>None of this requires a dramatic rebuild in most cases. It requires looking at the hidden side on purpose, regularly, instead of waiting for a customer to report back from it. The businesses that do this tend to discover that their website was never short of visitors. It was short of follow-through.</p>
<h2>Bottom Line</h2>
<p>The Upside Down is frightening in fiction because it is hidden, neglected and left to grow. On a website, the same three qualities quietly cost enquiries. Shine a light on the parts customers actually touch, fix what blocks them first, and your site starts feeling like the business you meant to present. If you would like help with that inspection and the repairs that follow, <a href="https://www.dezignloop.com/services/web-design">our web design service</a> builds and refreshes websites for US and UK businesses with the hidden side checked as carefully as the homepage.</p>
<hr />
<p><strong>Not sure what your visitors are finding?</strong> <a href="https://www.dezignloop.com/contact">Book a free launch strategy session with DezignLoop</a> and we will walk through your site together, flickering lights and all.</p>`;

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
              Stranger Things and the Upside Down: What It Teaches About Your Business Website
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Stranger Things is back for its final season. Its Upside Down is a useful metaphor for the hidden side of a business website: broken forms, slow pages and confusing navigation customers feel first.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('stranger-things-lessons-for-your-business-website')} />

            {/* CTA */}
            <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mt-12">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                Free Strategy Session
              </div>
              <div className="text-2xl font-black text-primary mb-4">
                Ready for a website that actually brings in customers?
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
