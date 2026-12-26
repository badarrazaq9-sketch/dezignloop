import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'How to Write Website Content for a Small Business That Turns Visitors Into Enquiries',
  description: 'How to write website content for small business: one reader per page, plain headlines, service pages that answer real questions, and proof that builds trust.',
  keywords: ['how to write website content for small business', 'website content writing', 'small business website copy'],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/how-to-write-website-content-small-business',
  },
  openGraph: {
    title: 'How to Write Website Content for a Small Business That Turns Visitors Into Enquiries',
    description: 'How to write website content for small business: one reader per page, plain headlines, service pages that answer real questions, and proof that builds trust.',
    url: 'https://www.dezignloop.com/blog/how-to-write-website-content-small-business',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-11T12:00:00-05:00',
    section: 'Guides',
    tags: [
    'how to write website content for small business',
    'website content',
    'small business website'
    ],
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
    title: 'How to Write Website Content for a Small Business That Turns Visitors Into Enquiries',
    description: 'How to write website content for small business: one reader per page, plain headlines, service pages that answer real questions, and proof that builds trust.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How to Write Website Content for a Small Business That Turns Visitors Into Enquiries",
  "description": "How to write website content for small business: one reader per page, plain headlines, service pages that answer real questions, and proof that builds trust.",
  "url": "https://www.dezignloop.com/blog/how-to-write-website-content-small-business",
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
    "@id": "https://www.dezignloop.com/blog/how-to-write-website-content-small-business"
  }
};

const articleHtml: string = `<h1>How to Write Website Content for a Small Business That Turns Visitors Into Enquiries</h1>
<p>Learning how to write website content for small business is not really about writing talent. It is about answering, in plain words, the questions a visitor is already asking before they pick up the phone. Most owners know those answers cold. They give them on calls every week. The website just never got them written down.</p>
<p>That is why so many small business sites sound vague. The design looks fine, but the words say things like quality solutions and customer focused service, which could describe almost anyone. Visitors cannot tell what you do, who it is for, or why they should trust you, so they leave and try the next result. This guide shows a simple way to fix that, page by page, without hiring a copywriter or spending weeks on it.</p>
<h2>How to Write Website Content for Small Business: Start With One Reader</h2>
<p>Before you write a single sentence, decide who each page is for. One reader, with one problem, looking for one next step. A homepage for homeowners who need a plumber this week reads very differently from a homepage for property managers planning work next quarter, even if the same company serves both.</p>
<p>Write that reader down in one line at the top of your draft. Then every sentence has a test to pass: does this help that person decide? If a paragraph is really there because you are proud of it, rather than because the reader needs it, it probably belongs on the about page or nowhere at all. This one habit removes most of the waffle from small business websites.</p>
<h2>Gather Your Facts by Talking, Not Staring at a Blank Page</h2>
<p>The blank page is where most owners get stuck, so do not start there. Start with your phone log, your sent quotes, and the questions customers ask before they buy. Those questions are your content outline, already written in your customers' own words.</p>
<h2>Your Homepage Has Five Seconds to Do Its Job</h2>
<p>A visitor landing on your homepage is silently asking three things. Am I in the right place? Can I trust these people? What do I do next? Your homepage content should answer those three questions in that order, before anything else.</p>
<p>That starts with the headline. Say what you do, who it is for, and where you work, in normal language. A clear headline names the service and the customer, and one supporting line underneath can remove a common worry or add a reason to keep reading. Then one obvious button for the next step, whether that is calling, booking, or asking for a quote.</p>
<h2>Service Pages Are Where the Sale Is Won or Lost</h2>
<p>If the homepage is a signpost, service pages are where decisions happen. Give each main service its own page, named the way a customer would search for it, not the internal name your team uses. One service per page also helps search engines understand exactly what that page should rank for.</p>
<p>Each service page should cover the same ground. Start with the problem the customer wants solved, in their words. Explain what the service is and what is included, as a short list rather than a wall of text. Say who it is for, and just as honestly, who it is not for. Walk through what happens step by step, from first call to finished job, because uncertainty about the process stops more enquiries than price does. Then deal with cost openly. If you cannot publish an exact figure, explain what the price depends on and what a typical job involves, so visitors can judge whether you are in their range before they contact you.</p>
<p>Finish with the questions people ask about that specific service, and one clear next step. If you want a sense of how this fits into a wider site build, our guide on <a href="https://www.dezignloop.com/blog/how-to-choose-a-web-designer">how to choose a web designer</a> covers what to look for in the people helping you put it together.</p>
<h2>About and Contact Pages: Short, Human, Easy</h2>
<p>People read the about page when they are close to choosing you and want to feel comfortable. It is not your full life story. Say who is behind the business, show a real photo rather than a stock image, explain in the short honest version why you do this work, and note the area you cover. Anything that helps a stranger feel they are dealing with real, accountable people earns its place here.</p>
<p>Keep the contact page almost boring in its simplicity: a short form, tappable phone and email links, your opening hours, and one line saying what happens after someone sends the form and roughly when they will hear back.</p>
<h2>Proof Beats Adjectives Every Time</h2>
<p>Weak website content leans on adjectives. Strong content replaces them with facts a visitor can check. Instead of saying you are experienced, say how long you have traded and what kind of work fills most weeks. Instead of saying customers love you, quote a real customer, with their name and town, with permission. Instead of claiming quality, show photos of finished work and describe what was done.</p>
<h2>Write Like You Talk, Then Edit Hard</h2>
<p>Once you have a draft, read it out loud. If you would not say a sentence to a customer's face, cut it or rewrite it until you would. Keep paragraphs short, use headings that say something useful rather than something clever, and put the important point at the start of each section, because many visitors will only skim.</p>
<h2>Bottom Line</h2>
<p>Writing website content for a small business is mostly transcription, not invention. Pick one reader per page, gather the answers you already give on the phone, structure each page around the visitor's questions, back claims with proof, and end every page with one clear next step. Do that and your words will start doing the selling your design alone cannot. If the site underneath those words also needs work, <a href="https://www.dezignloop.com/services/web-design">our web design service</a> builds pages around exactly this kind of clear, customer-first content for US and UK businesses.</p>
<hr />
<p><strong>Want help with the words and the website behind them?</strong> <a href="https://www.dezignloop.com/contact">Book a free launch strategy session with DezignLoop</a> and we will map out what your pages need to say, and in what order, before you spend anything on a redesign.</p>`;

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
              How to Write Website Content for a Small Business That Turns Visitors Into Enquiries
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              How to write website content for small business: one reader per page, plain headlines, service pages that answer real questions, and proof that builds trust.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('how-to-write-website-content-small-business')} />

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
