import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Why Is My Website Not Showing on Google? Fixes for Small Business',
  description: 'Why is my website not showing on Google? Work through the common causes in order: indexing, noindex settings, robots.txt, Search Console, thin pages and local ranking.',
  keywords: ["why is my website not showing on google", "website not showing up on google", "small business website not on google"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/why-is-my-website-not-showing-on-google',
  },
  openGraph: {
    title: 'Why Is My Website Not Showing on Google? Fixes for Small Business',
    description: 'Why is my website not showing on Google? Work through the common causes in order: indexing, noindex settings, robots.txt, Search Console, thin pages and local ranking.',
    url: 'https://www.dezignloop.com/blog/why-is-my-website-not-showing-on-google',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-14T10:47:00-05:00',
    section: 'Guides',
    tags: ["why is my website not showing on google", "google indexing", "small business seo"],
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
    title: 'Why Is My Website Not Showing on Google? Fixes for Small Business',
    description: 'Why is my website not showing on Google? Work through the common causes in order: indexing, noindex settings, robots.txt, Search Console, thin pages and local ranking.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Why Is My Website Not Showing on Google? Fixes for Small Business",
  "description": "Why is my website not showing on Google? Work through the common causes in order: indexing, noindex settings, robots.txt, Search Console, thin pages and local ranking.",
  "url": "https://www.dezignloop.com/blog/why-is-my-website-not-showing-on-google",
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
    "@id": "https://www.dezignloop.com/blog/why-is-my-website-not-showing-on-google"
  }
};

const articleHtml: string = `<h1>Why Is My Website Not Showing on Google? Fixes for Small Business</h1>
<p>If you are asking why is my website not showing on Google, the honest answer is that there are a handful of common causes and most of them are fixable. The mistake is treating them all the same. A site Google has never indexed needs a different fix from a site that is indexed but buried on page five, and both need something different from a local business whose map listing points at an old address. Work through the checks below in order and you will usually find your answer in an afternoon.</p>
<h2>First, Work Out Which Problem You Actually Have</h2>
<p>Open Google in a private or incognito window so your own browsing history does not skew the results. Then try three searches. First, type site: followed directly by your domain, with no space. If your pages appear, Google knows your site exists. If nothing appears, Google has not indexed you yet. Second, search your exact business name plus your town. Third, search the service you offer plus your town, the way a customer would.</p>
<h2>Why Is My Website Not Showing on Google: The Common Causes</h2>
<h3>1. The site is simply too new</h3>
<p>Google finds pages by following links and reading sitemaps, and a brand new site with nothing linking to it can sit unvisited for days or weeks. Help it along by setting up Google Search Console, which is free, verifying that you own the site, and submitting your sitemap, usually found at yourdomain.com/sitemap.xml. Then use the URL Inspection tool on your homepage and request indexing. Add your website address to your Google Business Profile, your social profiles and any reputable directories or trade associations you already belong to, so Google has paths to follow.</p>
<h3>2. A setting is telling Google to stay away</h3>
<p>This one catches more owners than any other. Many website builders and content systems have a switch that hides a site from search engines while it is being built, and it sometimes stays on after launch. On WordPress it sits under Settings, then Reading, labelled to discourage search engines from indexing the site. Other platforms put a similar option in their SEO or privacy settings, and individual pages can also be set to noindex by an SEO plugin. A password page or a private-site setting has the same effect. If you launched recently and Google shows nothing at all, check this before anything else. Switch it off, then request indexing for your homepage in Search Console.</p>
<h3>3. Your robots.txt is blocking the whole site</h3>
<p>Every site can have a small text file at yourdomain.com/robots.txt that tells search engines where they may go. Developers often block everything on a staging version so Google does not index a half finished site. If that file reaches the live site unchanged, a line saying Disallow: / under all user agents tells Google to keep out entirely. Visit the address yourself and read it. If you see that line and you want to be found, it needs removing, ideally replaced with a line pointing to your sitemap.</p>
<h3>4. Google has never been told, and nothing links to you</h3>
<p>Some sites launch quietly and wait. No Search Console, no sitemap submitted, no link from the business profile, nothing. Google is good at finding sites, but it is not magic, and a site with no incoming links and no sitemap is easy to miss. The fix is the unglamorous work in the first point above, done completely: Search Console verified, sitemap submitted, key pages requested for indexing, and your address added everywhere your business already appears online. Never pay for links to speed this up.</p>
<h3>5. Your pages say too little for Google to rank them</h3>
<p>Sometimes the site is indexed and still invisible, because each page says almost nothing. A homepage with a slogan, a services page listing six services in six bullet points, and a contact page gives Google very little to match against what people search for. If a customer searches for a specific service in a specific town, Google looks for a page that is clearly about that service in that place. Give each main service its own page, written in plain words: what it includes, who it suits, what affects the price, what happens next, and the areas you cover. Real detail from your own work beats generic filler every time, and it helps human visitors just as much.</p>
<h3>6. Your Google Business Profile points somewhere else</h3>
<p>For a local business, the map listing often outranks the website itself. If that profile links to an old site, a social page or a previous provider, searches for your name will land there instead of on your pages. Claim the profile if you have not already, set the website field to your current address, and make sure the business name, phone number and address match your website exactly. Keep the hours current too.</p>
<h3>7. A redesign changed your page addresses</h3>
<p>If your site used to show up and then vanished, think about what changed around the same time. A redesign or a move to a new platform often changes page addresses, and if the old addresses were not redirected to the new ones, Google loses the pages it knew and any credit they had earned. Check Search Console for the date clicks dropped, test a few old addresses to see whether they land somewhere sensible or show an error, and add permanent redirects from each old page to its closest new equivalent. This is one of the most common and most preventable ways a healthy site disappears.</p>
<h2>A Sensible Order to Work In</h2>
<p>Start with the three searches so you know which problem you have. If nothing is indexed, check the visibility settings and robots.txt first, then Search Console, sitemap and links. If you are indexed but not ranking, strengthen the service pages, fix the business profile, and read the Performance report to see where you are close. Give indexing changes a few days to a few weeks to take effect, and resist requesting indexing again and again, because repeating the request does not speed Google up. If the technical side is where you get stuck, our <a href="https://www.dezignloop.com/services/search-engine-optimization-seo">SEO service</a> covers exactly this ground for US and UK businesses, from indexing and sitemaps to the pages themselves.</p>
<h2>Bottom Line</h2>
<p>A website missing from Google is rarely a mystery and almost never a punishment. It is usually a switch left on, a file left over from staging, a sitemap never submitted, pages too thin to rank, or a listing pointing at the wrong place. Diagnose first, fix the specific cause, and then give Google time to notice. Most owners who work through these checks in order find their site again without paying anyone.</p>
<hr />
<p><strong>Still cannot find your site?</strong> <a href="https://www.dezignloop.com/contact">Book a free launch strategy session with DezignLoop</a> and we will check what Google sees and what to fix first.</p>`;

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
              Why Is My Website Not Showing on Google? Fixes for Small Business
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Why is my website not showing on Google? Work through the common causes in order: indexing, noindex settings, robots.txt, Search Console, thin pages and local ranking.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('why-is-my-website-not-showing-on-google')} />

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
