import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'How to Get More Leads From Your Website: A Practical Guide for Small Businesses',
  description: 'How to get more leads from your website without more traffic: a clear headline, one call to action per page, tap-to-call, short forms, proof next to the ask, service pages and fast follow-up.',
  keywords: ["how to get more leads from your website", "website leads", "lead generation website"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/how-to-get-more-leads-from-your-website',
  },
  openGraph: {
    title: 'How to Get More Leads From Your Website: A Practical Guide for Small Businesses',
    description: 'How to get more leads from your website without more traffic: a clear headline, one call to action per page, tap-to-call, short forms, proof next to the ask, service pages and fast follow-up.',
    url: 'https://www.dezignloop.com/blog/how-to-get-more-leads-from-your-website',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-14T19:47:00-05:00',
    section: 'Guides',
    tags: ["how to get more leads from your website", "lead generation", "small business website"],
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
    title: 'How to Get More Leads From Your Website: A Practical Guide for Small Businesses',
    description: 'How to get more leads from your website without more traffic: a clear headline, one call to action per page, tap-to-call, short forms, proof next to the ask, service pages and fast follow-up.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How to Get More Leads From Your Website: A Practical Guide for Small Businesses",
  "description": "How to get more leads from your website without more traffic: a clear headline, one call to action per page, tap-to-call, short forms, proof next to the ask, service pages and fast follow-up.",
  "url": "https://www.dezignloop.com/blog/how-to-get-more-leads-from-your-website",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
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
    "@id": "https://www.dezignloop.com/blog/how-to-get-more-leads-from-your-website"
  }
};

const articleHtml: string = `<h1>How to Get More Leads From Your Website: A Practical Guide for Small Businesses</h1>
<p>If you are wondering how to get more leads from your website, the honest answer is usually not more traffic. Most small business sites already get visitors who leave without calling, emailing or filling in a form, often because the page never made the next step obvious. Before you spend anything on adverts, it is worth fixing the leaks. The changes below are plain, practical and mostly free, and they work for trades, clinics, consultants and local services alike.</p>
<h2>Start With a Headline That Says What, Who and Where</h2>
<p>The top of your home page has a few seconds to answer three questions. What do you do, who is it for, and where do you do it. A headline that answers all three, such as kitchen fitting for homeowners in Leeds or bookkeeping for small firms across Texas, tells the right visitor they are in the right place. A vague line about quality and passion tells them nothing, and vague is where enquiries go to die.</p>
<p>Support the headline with one short sentence and one clear button. Keep the phone number visible and tappable in the header on every page, because plenty of visitors would rather call than type. Then look at the page on your own phone. If the headline, the button and the number are not obvious without scrolling, that is the first fix to make.</p>
<h2>How to Get More Leads From Your Website Starts With One Ask Per Page</h2>
<p>Pages that ask for five things at once usually get none of them. Decide what each page is for and give it one main call to action. A service page might ask visitors to request a quote. A guide might ask them to book a call. A product page might ask them to check availability. Other options can exist quietly in the footer, but the main ask should be unmistakable, repeated near the top and again at the bottom of longer pages.</p>
<p>Use words that say what happens next. Request a quote, book a free call and check availability all set a clear expectation. Submit and click here set none. If the next step involves a conversation, say roughly how long it takes and what it covers, so people are not bracing themselves for a sales pitch. Our <a href="https://www.dezignloop.com/services/lead-generation">lead generation service</a> is built around exactly this kind of joined-up thinking.</p>
<h2>Make Calling and Forms Effortless</h2>
<p>On a phone, your number should be tap-to-call everywhere it appears, not a picture of digits people have to memorise and retype. The same goes for email addresses and directions. Every extra step loses somebody, usually the busiest and most ready-to-buy visitor.</p>
<p>Forms deserve the same discipline. Three to five fields is plenty for a first enquiry: name, phone or email, what they need, and perhaps where they are based. Long forms feel like homework, and visitors abandon them halfway through. Ask the detailed questions later, once a conversation has started. It also helps to say what happens after someone sends the form, and roughly how soon they will hear back. Silence after submitting is where trust quietly drains away.</p>
<h2>Put Proof Next to the Ask</h2>
<p>People look for reassurance at the moment of decision, so place your proof beside the button rather than on a testimonials page nobody visits. A short genuine review, a recognisable qualification, membership of a trade body, or a photo of real work can sit right next to the form. Only use reviews and results you have permission to publish, and keep them specific. A named customer describing a real job persuades far better than a row of anonymous stars.</p>
<p>Photographs help in the same way. Real pictures of you, your team and your finished work build more confidence than stock images, because visitors can tell the difference. If your prices or process are straightforward, say so near the ask as well. Uncertainty about cost is one of the commonest reasons a ready visitor decides to think about it later, and later rarely comes.</p>
<h2>Give Each Service Its Own Page</h2>
<p>Visitors search for the service they need, not for your business name, so each distinct service deserves its own page. One page per service lets you answer that visitor's questions properly, name the area you cover, show relevant proof and end with the right call to action. A single page listing twelve services in a paragraph does none of that well, and search engines struggle to match it to any particular search.</p>
<p>Write those pages in the customer's words. Describe the problem first, then how you solve it, what the process looks like and what it roughly involves. Link related services to each other, and link your guides and articles back to the service pages they support. If your site converts poorly overall, our guide on <a href="https://www.dezignloop.com/blog/how-to-increase-website-conversion-rate-small-business">how to increase your website conversion rate</a> goes deeper on the same ground.</p>
<h2>Follow Up Fast, and Track What Works</h2>
<p>A lead is only worth something if somebody acts on it. Make sure form enquiries land somewhere your team actually checks, with a notification that cannot be missed, and reply as quickly as you reasonably can. People often contact two or three businesses at once, and the first helpful reply frequently wins the job. A short, friendly acknowledgement that answers the obvious question beats a polished reply sent two days later.</p>
<p>Finally, track conversions so you know which pages and channels produce enquiries. Count form submissions, calls and bookings separately, and review them monthly alongside your visitor numbers. That tells you whether a change helped, which service pages earn their keep, and where the next fix should go. Without tracking, every improvement is a guess, and guesses get expensive.</p>
<h2>Bottom Line</h2>
<p>Learning how to get more leads from your website is mostly about removing friction. A headline that says what you do, for whom and where. One clear ask per page. Tap-to-call numbers and short forms. Proof sitting next to the button. A proper page for each service. Fast follow-up, and tracking so you can see what worked. None of that needs a bigger advertising budget. It simply turns more of the visitors you already have into enquiries you can act on.</p>
<hr />
<p><strong>Want more leads from the website you already have?</strong> <a href="https://www.dezignloop.com/contact">Book a free launch strategy session with DezignLoop</a> and we will work through where your visitors are dropping off and what to fix first.</p>`;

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
              How to Get More Leads From Your Website: A Practical Guide for Small Businesses
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              How to get more leads from your website without more traffic: a clear headline, one call to action per page, tap-to-call, short forms, proof next to the ask, service pages and fast follow-up.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('how-to-get-more-leads-from-your-website')} />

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
