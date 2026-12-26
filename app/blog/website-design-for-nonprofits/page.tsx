import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Nonprofits: Turn January Goodwill into Gifts',
  description: 'Website design for nonprofits that helps donors trust you, volunteers sign up and grantmakers check your work, with honest 2026 costs and giving data.',
  keywords: ["website design for nonprofits"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-nonprofits',
  },
  openGraph: {
    title: 'Website Design for Nonprofits: Turn January Goodwill into Gifts',
    description: 'Website design for nonprofits that helps donors trust you, volunteers sign up and grantmakers check your work, with honest 2026 costs and giving data.',
    url: 'https://www.dezignloop.com/blog/website-design-for-nonprofits',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-25T09:06:00-05:00',
    section: 'Guides',
    tags: ["website design for nonprofits"],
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
    title: 'Website Design for Nonprofits: Turn January Goodwill into Gifts',
    description: 'Website design for nonprofits that helps donors trust you, volunteers sign up and grantmakers check your work, with honest 2026 costs and giving data.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Nonprofits: Turn January Goodwill into Gifts",
  "description": "Website design for nonprofits that helps donors trust you, volunteers sign up and grantmakers check your work, with honest 2026 costs and giving data.",
  "url": "https://www.dezignloop.com/blog/website-design-for-nonprofits",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-25",
  "dateModified": "2026-12-25",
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
    "@id": "https://www.dezignloop.com/blog/website-design-for-nonprofits"
  }
};

const articleHtml: string = "<h1>Website Design for Nonprofits: Turn January Goodwill into Gifts</h1>\n<p>Good website design for nonprofits helps four different visitors finish four different jobs. A donor wants to check you are real and give without a struggle. A volunteer wants a role, a time and a place. A person who needs help wants eligibility, opening hours and a phone number. A grantmaker wants outcomes, governance and financial documents. January brings all four at once, as people act on new year intentions, charities thank December supporters, grant rounds open and close, and volunteers look for a meaningful way to start the year. If your website speaks only to donors, or buries giving and volunteering under a dated homepage, that goodwill leaks away quietly.</p>\n<p>The evidence shows how much your own site carries. Give.org, in its 2026 donor trust report, found that among donors who look for information before giving, 54 per cent named the charity&#x27;s own website as the most influential source, ahead of third party monitors at 39 per cent. The same report found 67.7 per cent of people say they need to trust a charity before they donate, while only 18.3 per cent report high trust in charities. Your website is where a cautious stranger closes that gap, or decides not to. Clear proof, current pages and an easy next step are not decoration. They are the work.</p>\n<h2>What website design for nonprofits must get right first</h2>\n<p>Start with one plain sentence on the homepage saying what you do, for whom, and where. A stranger should be able to repeat your mission back after a few seconds. Show a donate button in the header on every page, in a colour nothing else uses, and route volunteers and people seeking help in one clear click each. Programme pages should show outcomes with dates attached, not only aspirations. Say what happened last year, how many people you reached where you can evidence it, and what changed for them. Photographs should show your real work and real people, with permission, rather than generic images that could belong to any cause.</p>\n<p>Trust pages deserve the same care as appeals. Name your board and senior staff, show real faces, and put financial information one click from your about page, including annual reports and the relevant tax or charity filings for your country. In the United States that often means recent Form 990 returns, while United Kingdom charities should make registered charity details easy to find. Grantmakers will check these pages whether you highlight them or not.</p>\n<p>Accessibility is part of trust too. Use strong colour contrast, label every form field, add alt text to meaningful images, and make sure giving works with a keyboard and on a slow phone connection.</p>\n<h2>Donations and volunteers on a phone</h2>\n<p>The donate page, not the homepage, decides much of your online revenue. The 2026 M+R Benchmarks Study found that 1.6 per cent of visitors to nonprofit websites made a donation in 2025, while 11 per cent of desktop visitors who reached the main donation page gave, compared with 8 per cent on mobile. The same study put mobile at 52 per cent of nonprofit website traffic in 2025, but only 28 per cent of online revenue, with an average desktop gift of 168 dollars and an average mobile gift of 88 dollars. Small nonprofits converted just 4 per cent of mobile visitors on their donation pages. Those gaps are usually dull and fixable: too many fields, a forced account, no wallet option, or a page that reloads and wipes the card number.</p>\n<p>Design the gift journey for both screens. Offer suggested amounts with brief context about what each amount helps fund, a clear monthly giving option, and digital wallets where your provider supports them. M+R found 57 per cent of nonprofits accepted Apple Pay and 58 per cent accepted Google Pay in its 2026 study, so supporters increasingly expect that ease. Do not force account creation before a first gift. After giving, thank the donor by name, confirm the receipt clearly, and offer one next step, such as hearing about impact or sharing the appeal. Thank December donors warmly in January before asking anything else.</p>\n<p>Volunteer pages should read like helpful job listings. For each role, state the time commitment, location, requirements, next available date, and a short sign up form asking only for name, contact details and the shift they want. Give distinct roles their own pages so people searching for the role and town can find you. Our article on <a href=\"https://www.dezignloop.com/blog/local-seo-services-small-business-2026\">local SEO services for small business</a> covers local visibility principles that apply to a charity recruiting nearby volunteers.</p>\n<h2>Grants, search and what a nonprofit website costs</h2>\n<p>January grant deadlines reward organisations whose evidence is already tidy. Keep a current page for funders with mission, programmes, outcomes, board and financial documents. Search matters too. M+R reported that 39 per cent of traffic to nonprofit websites in 2025 came from organic search, often landing on programme and help pages rather than the homepage. Our guide on <a href=\"https://www.dezignloop.com/blog/how-much-does-seo-cost-small-business-2027\">how much SEO costs for a small business in 2027</a> explains what search work involves and what it can cost.</p>\n<p>Website costs themselves vary by scope. KeyGrow, in its nonprofit website design guide covering 2026 pricing, put its own professionally built sites at 1,400 dollars for up to six pages, 2,800 dollars for a larger site, and 5,600 dollars for 30 or more pages, while reporting that a specialist nonprofit agency&#x27;s published 2026 pricing put a typical redesign at 15,000 to 30,000 dollars and large custom builds at 40,000 to 70,000 dollars. A volunteer run builder can cost far less in money, though it still costs staff time. Before choosing, ask who writes the words, who owns the domain and content, how donations and volunteer forms connect to your records, and who updates the site after launch. Our guide on <a href=\"https://www.dezignloop.com/blog/how-to-choose-a-web-design-agency\">how to choose a web design agency</a> lists further questions worth asking.</p>\n<h2>Making January work for your cause</h2>\n<p>You do not need a full redesign to capture January goodwill. Test a donation on your own phone, shorten the volunteer form, bring financial documents one click from your about page, update programme outcomes with dates, and make sure people seeking help can find a phone number without meeting a donation pop up first. Thank recent donors, invite volunteers to specific dates, and send grantmakers to pages that already answer their checks. Small, honest fixes respect every visitor your mission attracts.</p>\n<p>If you would like a website that helps donors, volunteers and funders say yes with confidence, we would be glad to help. See our <a href=\"https://www.dezignloop.com/pricing\">pricing</a> for a clear starting point, or <a href=\"https://www.dezignloop.com/contact\">contact us</a> to talk through your programmes, giving journey and volunteer roles. January goodwill is already moving. A clear, trustworthy website simply makes it easier for people to act on it with you.</p>";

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
              Website Design for Nonprofits: Turn January Goodwill into Gifts
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for nonprofits that helps donors trust you, volunteers sign up and grantmakers check your work, with honest 2026 costs and giving data.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-nonprofits')} />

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
