import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Therapists: Turn January Searches into Booked Sessions',
  description: 'Website design for therapists that builds trust, explains fees and insurance clearly, and makes booking a first session feel calm and simple.',
  keywords: ["website design for therapists"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-therapists',
  },
  openGraph: {
    title: 'Website Design for Therapists: Turn January Searches into Booked Sessions',
    description: 'Website design for therapists that builds trust, explains fees and insurance clearly, and makes booking a first session feel calm and simple.',
    url: 'https://www.dezignloop.com/blog/website-design-for-therapists',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-25T05:47:00-05:00',
    section: 'Guides',
    tags: ["website design for therapists"],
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
    title: 'Website Design for Therapists: Turn January Searches into Booked Sessions',
    description: 'Website design for therapists that builds trust, explains fees and insurance clearly, and makes booking a first session feel calm and simple.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Therapists: Turn January Searches into Booked Sessions",
  "description": "Website design for therapists that builds trust, explains fees and insurance clearly, and makes booking a first session feel calm and simple.",
  "url": "https://www.dezignloop.com/blog/website-design-for-therapists",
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
    "@id": "https://www.dezignloop.com/blog/website-design-for-therapists"
  }
};

const articleHtml: string = "<h1>Website Design for Therapists: Turn January Searches into Booked Sessions</h1>\n<p>Good website design for therapists does a quiet but important job. It helps someone who may already feel anxious decide, within a minute or two, whether you feel like the right person to talk to, whether you can help with what they are facing, and how to take the first step without having to explain everything in an email. That matters even more in January, when new year intentions, the post holiday dip and fresh insurance allowances in the United States bring more people to search for support. If your site is vague, hard to book from, or silent on fees, those visitors rarely complain. They simply choose the next practice on the list.</p>\n<p>The seasonal pattern is well documented. CaptivContent, in a guide published on 4 December 2026, pulled twelve months of United States search volumes from Google Keyword Planner on 12 November 2026 and found that searches for counselling near me stepped up from 60,500 in November and December 2025 to 74,000 in January and February 2026, a rise of about 22 per cent. Earshot, analysing four years of Google Trends data from 2022 to 2025 in research read on 30 November and 7 December 2026, found January interest in the word therapist was between 14.5 and 24.3 per cent higher than December in each of those winters. January is a real window, and the practices that benefit are those whose websites were ready before it opened.</p>\n<h2>What website design for therapists needs to get right first</h2>\n<p>Start with clarity about who you help. A homepage that says you offer therapy for everyone usually convinces no one, because a visitor looking for help with anxiety, grief, trauma, relationship strain or burnout wants to see their situation named in ordinary language. Dedicated pages for each specialism, written warmly and without jargon, let people recognise themselves and let search engines match you to the right searches. The same principle applies to related practices, which is why our guide to <a href=\"https://www.dezignloop.com/blog/website-design-for-physical-therapists\">website design for physical therapists</a> also puts condition pages ahead of decoration. For therapists, each specialism page should explain what sessions look like, who they suit, and what a first conversation involves, so there are no surprises.</p>\n<p>Trust is the second job. A real photograph, your qualifications and professional memberships, your approach in plain English, and a short sense of how you work all help someone feel they are contacting a person rather than a logo. Keep the tone calm and unhurried. Avoid stock imagery that feels staged, avoid promises about outcomes you cannot guarantee, and make sure your location, service area and whether you offer in person or online sessions are obvious without scrolling through five pages. If you serve clients across a state or across the United Kingdom by video, say so clearly, because telehealth visitors search differently from people who want a room near home.</p>\n<h2>Booking, fees and insurance without the awkwardness</h2>\n<p>Most therapy websites lose enquiries at the practical stage. Someone feels ready, then cannot find your fees, cannot tell whether you accept their insurance, or faces a contact form that asks for their life story. Be transparent instead. Publish your session fee or fee range, session length, cancellation terms and whether you offer a brief introductory call. If you accept insurance, name the plans you are in network with and explain what the client should check with their insurer. If you are private pay only, say that kindly and early, and explain whether you provide invoices or superbills for possible reimbursement. Honesty here does not put the right clients off. It saves both sides a difficult exchange later.</p>\n<p>Booking should be just as gentle. An online calendar linked to your practice system lets a visitor choose a consultation time at midnight, when many people finally act on a decision they have been putting off. Our guide on <a href=\"https://www.dezignloop.com/blog/how-to-add-online-booking-to-your-website\">how to add online booking to your website</a> covers the practical setup, and the same care applies here. Keep the first form short. Name, contact details, preferred times and a broad reason for seeking therapy are enough. Sensitive history, detailed symptoms and anything you would normally explore in session belong in your secure intake process, not on a general website form. That restraint protects privacy, reassures cautious visitors and keeps you on the right side of good practice. Explain, in one or two sentences, how enquiries are handled and how quickly you usually reply.</p>\n<p>Telehealth deserves its own clear section too. Explain which platform you use in general terms, what the client needs, whether sessions are available across your licensed area, and how privacy works at your end. Many January searchers are fitting therapy around work, caring responsibilities or winter travel, so a clear online option can be the difference between an enquiry and a closed tab. The same goes for accessibility, evening appointments and any waiting list. If you are full, say so and offer a waiting list or signposting rather than leaving people to guess.</p>\n<h2>What a therapist website costs in 2026</h2>\n<p>Costs vary widely because a simple brochure site and a practice site with booking, specialism pages and local search work are different products. CoralEHR checked the published prices of 25 website options for therapists on 2 November 2026 and found that doing it yourself on Squarespace cost about 228 to 348 dollars a year, template subscriptions ran from 69 to 349 dollars a month, and a done for you build had a median published price of 3,000 dollars, rising to a median of 3,900 dollars when the designer also wrote the copy. Well Launched, in a guide with prices checked on 16 December 2026, put do it yourself sites at about 200 to 350 dollars a year, therapist specific monthly services at about 830 to 4,200 dollars a year, and custom designers often at 1,000 to 5,000 dollars or more upfront plus hosting.</p>\n<p>A monthly template can look cheap in month one and cost more than a custom build over three years. Before you commit, ask what is included, who writes the words, and whether you own your domain and content. Our article on <a href=\"https://www.dezignloop.com/blog/how-to-choose-a-web-design-agency\">how to choose a web design agency</a> lists the questions worth asking any provider, therapist specialist or not.</p>\n<h2>Making January work for your practice</h2>\n<p>You do not need a complete rebuild to be ready. Check that your specialisms, fees and insurance position are easy to find, your booking works on a phone, and each page ends with one calm next step. Small fixes like these respect how people choose a therapist, slowly, privately and often late at night.</p>\n<p>If you would like a website that feels as considered as the work you do in the room, we would be glad to help. See our <a href=\"https://www.dezignloop.com/pricing\">pricing</a> for a clear starting point, or <a href=\"https://www.dezignloop.com/contact\">contact us</a> to talk through your practice, your specialisms and how you want new clients to book. You can also use the website chat if that feels easier. January searchers are already looking. A calm, clear website simply makes it easier for the right ones to choose you.</p>";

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
              Website Design for Therapists: Turn January Searches into Booked Sessions
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for therapists that builds trust, explains fees and insurance clearly, and makes booking a first session feel calm and simple.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-therapists')} />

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
