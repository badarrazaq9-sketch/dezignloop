import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'How Much Does a Website Cost for Small Business? (2026)',
  description: 'How much does a website cost for a small business in 2026? Real US pricing for DIY, freelancer & agency builds — what drives the price and what you should budget.',
  keywords: ['how much does a website cost for a small business'],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/how-much-does-a-website-cost-small-business-2026',
  },
  openGraph: {
    title: 'How Much Does a Website Cost for Small Business? (2026)',
    description: 'How much does a website cost for a small business in 2026? Real US pricing for DIY, freelancer & agency builds — what drives the price and what you should budget.',
    url: 'https://www.dezignloop.com/blog/how-much-does-a-website-cost-small-business-2026',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-10-19T12:00:00-04:00',
    section: 'Guides',
    tags: [
    'website cost',
    'small business website',
    'web design pricing'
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
    title: 'How Much Does a Website Cost for Small Business? (2026)',
    description: 'How much does a website cost for a small business in 2026? Real US pricing for DIY, freelancer & agency builds — what drives the price and what you should budget.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How Much Does a Website Cost for Small Business? (2026)",
  "description": "How much does a website cost for a small business in 2026? Real US pricing for DIY, freelancer & agency builds — what drives the price and what you should budget.",
  "url": "https://www.dezignloop.com/blog/how-much-does-a-website-cost-small-business-2026",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-10-19",
  "dateModified": "2026-10-19",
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
    "@id": "https://www.dezignloop.com/blog/how-much-does-a-website-cost-small-business-2026"
  }
};

const articleHtml: string = "<h1>How Much Does a Website Cost for a Small Business in 2026?</h1>\n<p>Ask five web designers what a website costs and you'll get five different answers \u2014 anywhere from $200 to $20,000. No wonder small business owners feel lost.</p>\n<p>Here's the straight answer: <strong>most US small businesses pay between $1,500 and $10,000 for a professional website in 2026</strong>, depending on what they need it to do. A simple brochure site sits at the low end. A custom e-commerce store with booking, payments, and integrations sits at the high end.</p>\n<p>This guide breaks down exactly what you'll pay, what drives the price up or down, and how to budget without getting burned.</p>\n<h2>The Three Ways to Build a Website (and What Each Costs)</h2>\n<h3>Option 1: DIY Website Builders \u2014 $0 to $500/year</h3>\n<p>Platforms like Wix, Squarespace, and GoDaddy let you build a site yourself with drag-and-drop tools.</p>\n<p><strong>Typical costs:</strong>\n- Platform subscription: $150\u2013$400/year\n- Domain name: $12\u2013$20/year\n- Premium template or stock photos: $0\u2013$100\n- Your time: 20\u201360 hours</p>\n<p><strong>Best for:</strong> brand-new businesses testing an idea, side hustles, or anyone with more time than money.</p>\n<p><strong>The catch:</strong> DIY sites look fine at first, but they stall fast. Limited SEO control, generic templates your competitors also use, and every change eats your afternoon. Most owners outgrow DIY within a year \u2014 and then pay for a rebuild anyway.</p>\n<h3>Option 2: Freelancer \u2014 $500 to $5,000</h3>\n<p>A freelance web designer or developer builds the site for you, usually on WordPress, Webflow, or Shopify.</p>\n<p><strong>Typical costs:</strong>\n- Simple 5-page site: $500\u2013$2,000\n- Custom design with blog/CMS: $2,000\u2013$5,000\n- E-commerce setup: $3,000\u2013$7,000</p>\n<p><strong>Best for:</strong> businesses that need something better than DIY but don't need an agency team.</p>\n<p><strong>The catch:</strong> quality varies wildly. A great freelancer is a bargain; a bad one disappears mid-project. Always check their portfolio, get a written scope, and never pay 100% upfront. The standard is 50% to start, 50% at launch.</p>\n<h3>Option 3: Web Design Agency \u2014 $2,500 to $25,000+</h3>\n<p>An agency gives you a team: designer, developer, copywriter, and SEO specialist.</p>\n<p><strong>Typical costs:</strong>\n- Small business brochure site: $2,500\u2013$7,000\n- Custom design with integrations: $7,000\u2013$15,000\n- E-commerce or web application: $10,000\u2013$25,000+</p>\n<p><strong>Best for:</strong> established businesses where the website is a revenue driver \u2014 law firms, contractors, medical practices, retailers, restaurants taking online orders.</p>\n<p><strong>The catch:</strong> the price tag. But agencies also deliver strategy, not just pixels: conversion-focused layouts, proper SEO setup, speed optimization, and ongoing support. For a business doing $500K+ in revenue, a $7,000 site that brings in 10 extra customers a month pays for itself fast.</p>\n<h2>What Actually Drives the Price Up (or Down)</h2>\n<p>Seven factors decide where you land in those ranges:</p>\n<ol>\n<li><strong>Number of pages.</strong> A 5-page site costs far less than a 50-page site. Every page needs design, copy, and testing.</li>\n<li><strong>Custom design vs. template.</strong> A custom design built around your brand costs 2\u20133x more than a premium template \u2014 but it also converts better and doesn't look like everyone else's.</li>\n<li><strong>E-commerce functionality.</strong> Product pages, carts, checkout, payment processing, and shipping rules add serious complexity. Expect $3,000+ over a brochure site.</li>\n<li><strong>Copywriting.</strong> Most owners underestimate this. Professional copy for a 10-page site runs $1,000\u2013$3,000 \u2014 and it's the highest-ROI part of the whole project. A beautiful site with weak copy doesn't sell.</li>\n<li><strong>Integrations.</strong> Booking systems, CRMs, email marketing, inventory sync, payment gateways \u2014 each one adds hours.</li>\n<li><strong>SEO setup.</strong> Proper keyword research, on-page optimization, local SEO, and Google Business Profile integration. Skipping this is like opening a store with no sign.</li>\n<li><strong>Ongoing maintenance.</strong> Hosting, updates, backups, and security run $50\u2013$300/month. Factor it in from day one.</li>\n</ol>\n<h2>What Should a Small Business Actually Budget?</h2>\n<p>Here's a practical rule of thumb: <strong>budget 5\u201310% of your target annual revenue from the website</strong> for the build, or roughly one month of the revenue you expect it to generate.</p>\n<p>More concretely:</p>\n<ul>\n<li><strong>Just getting started (under $100K revenue):</strong> $1,500\u2013$3,000. A clean, fast, mobile-friendly site that establishes credibility and captures leads.</li>\n<li><strong>Growing ($100K\u2013$500K revenue):</strong> $3,000\u2013$8,000. Custom design, proper SEO, blog, lead capture, and integrations with your booking or CRM tools.</li>\n<li><strong>Established ($500K+ revenue):</strong> $8,000\u2013$20,000+. Your website is a sales machine \u2014 e-commerce, automation, advanced SEO, and conversion optimization.</li>\n</ul>\n<p>And don't forget the <strong>ongoing costs</strong>: domain renewal (~$15/year), hosting ($100\u2013$500/year), maintenance plan ($600\u2013$3,600/year), and occasional updates.</p>\n<h2>Red Flags in Cheap Quotes</h2>\n<p>If a quote seems too good to be true, it is. Watch for:</p>\n<ul>\n<li><strong>No written scope.</strong> \"A website for $500\" with no list of pages, features, or deliverables means you'll pay extra for everything later.</li>\n<li><strong>No ownership terms.</strong> Make sure YOU own the domain, the site files, and all logins. Some cheap builders hold your site hostage.</li>\n<li><strong>Template-only with no customization.</strong> You're paying for 30 minutes of work and a template 10,000 other businesses use.</li>\n<li><strong>No SEO mentioned at all.</strong> A site nobody can find is a $500 paperweight.</li>\n<li><strong>Full payment upfront.</strong> Legitimate designers ask for a deposit, not the whole amount.</li>\n<li><strong>No portfolio or reviews.</strong> If they can't show past work, walk away.</li>\n</ul>\n<p>On the flip side, don't assume expensive means good either. Always ask: what's included, what's the timeline, who owns what, and what happens after launch?</p>\n<h2>How to Get the Most Value From Your Budget</h2>\n<p>Whatever you spend, these moves stretch every dollar:</p>\n<ul>\n<li><strong>Write your own first draft of the copy.</strong> You know your customers better than any copywriter. Hand a designer rough text and let them polish it \u2014 you'll cut copywriting costs in half while keeping your authentic voice.</li>\n<li><strong>Gather your assets before the project starts.</strong> Logo files, team photos, product shots, testimonials, login credentials for your domain and hosting. Designers charge for waiting; having everything ready keeps the project on schedule.</li>\n<li><strong>Prioritize the pages that make money.</strong> If 80% of your inquiries come through the homepage and contact page, invest there first. The \"Our Story\" page can be simple.</li>\n<li><strong>Ask about a phased build.</strong> A good agency can launch a strong foundation site now and add e-commerce or advanced features in phase two \u2014 spreading the cost across quarters instead of all at once.</li>\n<li><strong>Get training included.</strong> Make sure whoever builds your site shows you how to update text, add photos, and publish blog posts. Paying $150 every time you need a phone number changed is a tax on poor handover.</li>\n</ul>\n<p>And always get <strong>three quotes</strong> \u2014 not to pick the cheapest, but to calibrate. If two quotes cluster around $5,000 and one says $1,200, the outlier is cutting corners you'll pay for later.</p>\n<h2>The Bottom Line</h2>\n<p>A website isn't an expense \u2014 it's the hardest-working employee you'll ever hire. It works 24/7, never calls in sick, and greets every potential customer.</p>\n<p>Budget honestly for what you need the site to <em>do</em>, not just what you want it to <em>look like</em>. And if you're comparing quotes, compare scopes \u2014 a $2,000 quote and a $6,000 quote aren't selling the same thing.</p>\n<p>Want a professional to handle it? See our <a href=\"https://www.dezignloop.com/services/web-design\">web design service</a> — we build the site, you run the business.</p>\n<hr />\n<p><strong>Ready to get a website that actually brings in customers?</strong> <a href=\"https://www.dezignloop.com/\">Book your free launch strategy session with DezignLoop</a> \u2014 we'll map out exactly what your business needs, what it should cost, and how fast it can pay for itself. No pressure, no jargon. Call us at <strong>+1 (843) 284 3078</strong> or email <strong>support@dezignloop.com</strong>.</p>";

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
              How Much Does a Website Cost for Small Business? (2026)
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              How much does a website cost for a small business in 2026? Real US pricing for DIY, freelancer & agency builds — what drives the price and what you should budget.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('how-much-does-a-website-cost-small-business-2026')} />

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
