import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'How to Improve Website Speed: A Practical Guide for Small Business Websites',
  description: 'How to improve website speed: measure it properly, fix the images, scripts, fonts and hosting that slow most small business sites down, and keep it fast.',
  keywords: ['how to improve website speed', 'website speed optimization', 'improve website loading speed small business'],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/how-to-improve-website-speed-small-business',
  },
  openGraph: {
    title: 'How to Improve Website Speed: A Practical Guide for Small Business Websites',
    description: 'How to improve website speed: measure it properly, fix the images, scripts, fonts and hosting that slow most small business sites down, and keep it fast.',
    url: 'https://www.dezignloop.com/blog/how-to-improve-website-speed-small-business',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-11T12:00:00-05:00',
    section: 'Guides',
    tags: [
    'how to improve website speed',
    'website speed',
    'website speed optimization'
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
    title: 'How to Improve Website Speed: A Practical Guide for Small Business Websites',
    description: 'How to improve website speed: measure it properly, fix the images, scripts, fonts and hosting that slow most small business sites down, and keep it fast.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How to Improve Website Speed: A Practical Guide for Small Business Websites",
  "description": "How to improve website speed: measure it properly, fix the images, scripts, fonts and hosting that slow most small business sites down, and keep it fast.",
  "url": "https://www.dezignloop.com/blog/how-to-improve-website-speed-small-business",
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
    "@id": "https://www.dezignloop.com/blog/how-to-improve-website-speed-small-business"
  }
};

const articleHtml: string = `<h1>How to Improve Website Speed: A Practical Guide for Small Business Websites</h1>
<p>How to improve website speed is a question most small business owners ask only after they have already lost customers to it. A visitor taps your link on a phone, waits, and then goes back to Google and taps your competitor instead. You never see that visitor. You only see a quiet inbox and a bounce rate that keeps climbing.</p>
<p>The good news is that most slow websites are slow for the same handful of reasons, and most of those reasons are fixable in an afternoon. This guide covers how to measure your speed, the fixes that make the biggest difference, and the order to do them in.</p>
<h2>Why Website Speed Matters More Than It Used To</h2>
<p>Google uses Core Web Vitals as a ranking signal, so a slow site can quietly slide down the results while a faster competitor takes its place. But the main cost is the visitors who leave before your page even loads: a delay of one second can cut conversions by around 7 percent, and close to half of mobile visitors leave a page that takes more than three seconds to load. Speed also shapes trust. A fast site feels professional, a slow one feels neglected, and visitors assume the business behind it will be just as slow to answer the phone.</p>
<h2>How to Improve Website Speed: Start by Measuring It Properly</h2>
<p>Before you change anything, get a baseline you can trust. Run Google PageSpeed Insights on your homepage and your most important service page, using the mobile setting, and run each test three times, taking the middle result, because single runs vary with network conditions.</p>
<p>Write down three numbers from each test: Largest Contentful Paint, how long the main content takes to appear, which should sit under 2.5 seconds; Interaction to Next Paint, how quickly the page responds to a tap or click, under 200 milliseconds; and Cumulative Layout Shift, how much the page jumps around while it loads, under 0.1. Then test the same pages on your own phone with Wi-Fi off, on ordinary mobile data. Keep that baseline written down, or you cannot tell whether a fix helped.</p>
<h2>Fix the Images First: The Biggest Win on Most Sites</h2>
<p>On most small business sites, images are 60 to 80 percent of the total page weight. A single hero photo straight from a camera can be 5 MB or more, and a page with a few of those will crawl on a phone connection. Fixing images is usually the single highest-leverage move you can make, and it costs nothing.</p>
<p>Resize every image to the size it actually appears at: a photo displayed at 800 pixels wide does not need to be 4,000 pixels wide. Then compress it, at quality settings around 70 to 80 percent, which are usually indistinguishable to the eye. Free tools like Squoosh and TinyPNG handle this in minutes, and WordPress plugins like ShortPixel or Smush can do it for a whole library at once. Use the right format too: WebP or AVIF for photos, typically 25 to 50 percent smaller than JPEG, and SVG for logos and icons. Turn on lazy loading, so images below the fold only load when a visitor scrolls down to them.</p>
<h2>Cut the Scripts and Plugins You Do Not Need</h2>
<p>After images, the biggest culprits are the third-party scripts and plugins loading on every page: chat widgets, heatmaps, review carousels, analytics pixels, tracking tags, social feeds and popups. Each one adds weight and blocks the page from rendering, and ten of them can easily add two to five seconds.</p>
<p>List everything running on your site. Your tag manager or your WordPress plugin list will show you. For each one, ask what business decision it actually informs. A chat widget that nobody answers is not a feature, it is a delay. Remove anything that fails that test, and delay the rest until after the page has loaded.</p>
<h2>Sort Out Hosting, Caching and a CDN</h2>
<p>If your site sits on the cheapest shared hosting, the server itself can be the bottleneck, and no amount of image compression will fix a server that takes two seconds to answer. Test your Time to First Byte. If it is regularly over 600 milliseconds, talk to your host or consider managed hosting, which usually includes caching and backups as part of the price.</p>
<p>Caching is the one-time fix with the biggest payoff on repeat visits: it tells a visitor's browser to reuse files it has already downloaded, and most hosts and content delivery networks offer one-click caching. A CDN serves your images and files from a server close to each visitor, which matters when your customers are spread across the US and the UK.</p>
<h2>Keep Fonts Lean and Code Tidy</h2>
<p>Fonts are a quiet source of weight. A site loading three font families in five weights each is downloading a small library before it shows a single word. Limit yourself to two font families and no more than four weights in total, and self-host your fonts where possible. Use font-display swap so text appears in a fallback font while the custom one loads.</p>
<p>Then tidy the code: minify your CSS, JavaScript and HTML, defer JavaScript that is not needed for the first screen, and remove unused CSS. On WordPress, a caching plugin such as WP Rocket or LiteSpeed Cache handles most of this with a few toggles.</p>
<h2>A 90-Minute Speed Tune-Up You Can Do This Week</h2>
<p>If you maintain the site yourself, this order gives the most improvement per minute: ten minutes to test the homepage on mobile three times and write down the median; thirty minutes to resize and compress the five largest images; twenty minutes to remove at least two widgets or tags you do not need; ten minutes to cut unused font weights; ten minutes to check caching with your host; ten minutes to retest and compare with the baseline.</p>
<p>Then set a quarterly check-up: a new plugin, landing page or theme update can undo good work in a day. Put a reminder in your calendar every three months, run the same tests, and fix anything that has drifted.</p>
<h2>When to Get Help Instead of Doing It Yourself</h2>
<p>Most of the fixes above are free and doable without a developer. But outside help is the cheaper option when your server response time is the problem, your site needs a rebuild rather than a tune-up, or you have already done the easy fixes and the site is still slow. A developer can usually diagnose that in an hour, and a proper speed audit costs far less than the enquiries a slow site loses every month.</p>
<h2>Bottom Line</h2>
<p>Improving website speed is not a mystery and it is not a rebuild. Measure honestly on a phone, fix the images, cut the scripts you do not need, sort out hosting and caching, and keep fonts lean. Most small business sites can get meaningfully faster in an afternoon. If you are weighing a redesign at the same time, our guide to <a href="https://www.dezignloop.com/blog/website-redesign-cost-small-business-2026">how much a website redesign costs in 2026</a> gives you the real price ranges to plan around.</p>
<hr />
<p><strong>Is your website slow and costing you enquiries?</strong> <a href="https://www.dezignloop.com/services/web-design">Our web design service</a> builds fast, mobile-first websites for US and UK businesses, with speed baked in from the start rather than bolted on afterwards. <a href="https://www.dezignloop.com/">Book a free launch strategy session with DezignLoop</a> and we will tell you honestly what is slowing your site down. Call <strong>+1 (843) 284 3078</strong> or email <strong>support@dezignloop.com</strong>.</p>`;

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
              How to Improve Website Speed: A Practical Guide for Small Business Websites
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              How to improve website speed: measure it properly, fix the images, scripts, fonts and hosting that slow most small business sites down, and keep it fast.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('how-to-improve-website-speed-small-business')} />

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
