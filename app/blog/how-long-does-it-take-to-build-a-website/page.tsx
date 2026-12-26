import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'How Long Does It Take to Build a Website? Real Timelines',
  description: 'How long does it take to build a website in 2026? Realistic timelines for a small business site, online store and custom web app, plus what actually causes delays.',
  keywords: ['how long does it take to build a website', 'website build timeline', 'how long to build a website 2026'],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/how-long-does-it-take-to-build-a-website',
  },
  openGraph: {
    title: 'How Long Does It Take to Build a Website? Real Timelines',
    description: 'How long does it take to build a website in 2026? Realistic timelines for a small business site, online store and custom web app, plus what actually causes delays.',
    url: 'https://www.dezignloop.com/blog/how-long-does-it-take-to-build-a-website',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-09T12:00:00-05:00',
    section: 'Guides',
    tags: [
    'how long does it take to build a website',
    'website build timeline',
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
    title: 'How Long Does It Take to Build a Website? Real Timelines',
    description: 'How long does it take to build a website in 2026? Realistic timelines for a small business site, online store and custom web app, plus what actually causes delays.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How Long Does It Take to Build a Website? Real Timelines for 2026",
  "description": "How long does it take to build a website in 2026? Realistic timelines for a small business site, online store and custom web app, plus what actually causes delays.",
  "url": "https://www.dezignloop.com/blog/how-long-does-it-take-to-build-a-website",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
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
    "@id": "https://www.dezignloop.com/blog/how-long-does-it-take-to-build-a-website"
  }
};

const articleHtml: string = `<h1>How Long Does It Take to Build a Website? Real Timelines for 2026</h1>
<p>Cost is usually the first question. The second question, asked in the same breath, is how long does it take to build a website. The answer matters because a website is rarely a side project. It is tied to a launch date, a marketing campaign, a busy season, or a quiet month you want to use well. Miss the date and the whole plan slips.</p>
<p>The short version: a professionally built small business website usually takes 2 to 8 weeks from kickoff to launch. A simple site can be live in a week. A custom site with bookings, a store, or integrations can take three months or more. The build itself is rarely the slow part. The words, the photos, the decisions and the waiting for each other are. This guide gives you realistic timelines for each type of site, shows where the weeks actually go, and explains how to launch sooner.</p>
<h2>How Long Does It Take to Build a Website? The Short Answer</h2>
<p>Published 2026 guides from agencies, hosting companies and developer surveys agree on the broad ranges. Here is what to plan around.</p>
<div class="overflow-x-auto my-8 rounded-xl border border-slate-200 dark:border-slate-800"><table class="w-full text-sm text-left">
<thead class="bg-slate-100 dark:bg-slate-800">
<tr>
<th class="px-4 py-3 font-bold text-slate-900 dark:text-white">Type of website</th>
<th class="px-4 py-3 font-bold text-slate-900 dark:text-white">Typical timeline</th>
<th class="px-4 py-3 font-bold text-slate-900 dark:text-white">What sets the time</th>
</tr>
</thead>
<tbody>
<tr>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Single landing page</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">A few days to 2 weeks</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Offer clarity, copy, form and tracking setup</td>
</tr>
<tr>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">DIY site on a builder</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">A weekend to 3 weeks</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Your available hours and how much text you write yourself</td>
</tr>
<tr>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Small business site, 5 to 10 pages</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">2 to 8 weeks</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Content readiness, design rounds, feedback speed</td>
</tr>
<tr>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Fully custom design, 10 or more pages</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">8 to 12 weeks</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Research, original design, custom development</td>
</tr>
<tr>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Online store</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">4 to 12 weeks</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Product count, payments, shipping and tax rules</td>
</tr>
<tr>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">Web app or portal</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">6 to 12 weeks or more</td>
<td class="px-4 py-3 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">User accounts, integrations, security and testing</td>
</tr>
</tbody>
</table></div>
<p>These are planning ranges, not promises. The same project can take three weeks with one team and eight with another, and the difference is almost never the coding. It is everything around the coding. If you are also weighing the budget, read our guide to <a href="https://www.dezignloop.com/blog/how-much-does-a-website-cost-small-business-2026">how much a website costs for a small business in 2026</a> alongside this one.</p>
<h2>Where the Weeks Actually Go</h2>
<p>A website project is a chain of stages, and each one depends on the last. Here is what happens in each stage of a typical 10-page site for a local service business.</p>
<h3>Discovery and planning: 2 to 5 days</h3>
<p>Goals, page list, site structure and examples you like are agreed in a short written brief. This stage is fast when the business owner knows what the site must do. It drags when the goals are still being debated. A one-page brief that says who the site is for, what it must do, and which pages it needs saves a week later.</p>
<h3>Content gathering: 1 to 4 weeks</h3>
<p>This is where most projects lose their schedule. Service details, copy, photos and reviews have to come from you, and writing about your own business is harder than it looks. A project that waits on content waits on everything, because design and development both need the real words before they can start properly.</p>
<h3>Design: 1 to 2 weeks</h3>
<p>The homepage is designed first, then the inner pages. One or two rounds of feedback are normal. Design moves quickly when feedback is specific and comes from one person. It stalls when five people give contradictory notes in separate emails.</p>
<h3>Development: 1 to 2 weeks</h3>
<p>Building the pages, forms, mobile layouts and basic SEO setup. This is the stage owners imagine takes the longest. For a standard business site it is usually the shortest stage, because the hard decisions were already made in discovery and design.</p>
<h3>Testing and launch: 3 to 7 days</h3>
<p>Checking the site on real phones, testing every form, fixing the small things, and setting up redirects if an old site is being replaced. Rushing this stage is how broken contact forms go live. A few days here saves an embarrassing launch.</p>
<h2>What Slows a Project Down</h2>
<p>The same five problems delay almost every late website project. None of them is about technology.</p>
<ul>
<li><strong>Content is not ready.</strong> The site is designed around placeholder text, then everything has to be reworked when the real copy arrives. Get the words written before the build starts, or pay someone to write them.</li>
<li><strong>Feedback comes in drips.</strong> Three small rounds of changes take far longer than one thorough round, because each round restarts the work. Collect all feedback at once, in one document, from one person.</li>
<li><strong>Too many decision makers.</strong> Every extra approver adds days. Pick one person who can say yes, and let everyone else advise that person.</li>
<li><strong>Scope grows mid-project.</strong> A booking system added in week five is not a small change. It is a new feature with its own design, build and testing time. Write the feature list down at the start and treat additions as a second phase.</li>
</ul>
<h2>How to Launch Faster</h2>
<p>If you have a hard deadline, these are the moves that actually shorten a timeline.</p>
<p><strong>Prepare your content before kickoff.</strong> Write the text for every page, gather your photos, and collect your reviews and logos before the first meeting. This one step can cut a project from eight weeks to four.</p>
<p><strong>Pick one decision maker.</strong> One person reviews the design, one person approves the copy, one person signs off at launch. Everyone else advises. This is the cheapest way to save two weeks.</p>
<p><strong>Agree the page list in writing.</strong> A signed-off list of pages and features stops scope creep, because anything new is visibly an addition with its own time and cost.</p>
<p><strong>Ask for a phased launch.</strong> Launch the core pages first, then add the blog, the extra service pages and the nice-to-have features in the weeks after. A live site that grows beats a perfect site that is still in progress.</p>
<h2>Bottom Line</h2>
<p>How long does it take to build a website? For a small business site, plan on 2 to 8 weeks with a professional, and 4 to 8 weeks is the most realistic range for a 5 to 15 page site with proper design and content. A landing page takes days. A store or a custom web app takes months. The build itself is the shortest part. Content, feedback and decisions are what set the date, which means the fastest way to launch sooner is to prepare your words and photos before the project starts and pick one decision maker.</p>
<p>If you have a deadline that matters, say so in the first conversation. A good designer will tell you honestly whether it is achievable, and what has to be ready on your side to hit it.</p>
<hr />
<p><strong>Need a website by a real date?</strong> <a href="https://www.dezignloop.com/services/custom-development">Our custom development service</a> builds business websites and web apps on a written timeline, with a phased launch option when the date cannot move. <a href="https://www.dezignloop.com/">Book a free launch strategy session with DezignLoop</a> and we will give you an honest timeline for your site, and tell you exactly what we need from you to hit it. Call <strong>+1 (843) 284 3078</strong> or email <strong>support@dezignloop.com</strong>.</p>`;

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
              How Long Does It Take to Build a Website? Real Timelines for 2026
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              How long does it take to build a website in 2026? Realistic timelines for a small business site, online store and custom web app, plus what actually causes delays.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('how-long-does-it-take-to-build-a-website')} />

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
