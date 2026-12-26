import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations',
  description: 'Website design for physical therapists explained, with 2026 market costs, condition pages, online booking and insurance details that win new patients.',
  keywords: ["website design for physical therapists"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-physical-therapists',
  },
  openGraph: {
    title: 'Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations',
    description: 'Website design for physical therapists explained, with 2026 market costs, condition pages, online booking and insurance details that win new patients.',
    url: 'https://www.dezignloop.com/blog/website-design-for-physical-therapists',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-20T05:47:00-05:00',
    section: 'Guides',
    tags: ["website design for physical therapists"],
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
    title: 'Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations',
    description: 'Website design for physical therapists explained, with 2026 market costs, condition pages, online booking and insurance details that win new patients.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations",
  "description": "Website design for physical therapists explained, with 2026 market costs, condition pages, online booking and insurance details that win new patients.",
  "url": "https://www.dezignloop.com/blog/website-design-for-physical-therapists",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-20",
  "dateModified": "2026-12-20",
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
    "@id": "https://www.dezignloop.com/blog/website-design-for-physical-therapists"
  }
};

const articleHtml: string = "<h1>Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations</h1>\n<p>Good website design for physical therapists starts from an uncomfortable truth: nobody browses for physical therapy for fun. They search at 10pm with a sore back, a knee that will not settle after surgery, or a shoulder that hurts every time they lift their child. They compare two or three clinics on a phone, look for proof that you treat their exact problem, check whether you take their insurance, and book the clinic that makes the first step feel easy. If your site lists services in vague terms and hides the booking button, that patient goes elsewhere.</p>\n<p>That pattern is why January matters so much for clinics. New deductibles reset, New Year exercise plans create fresh aches, and people who postponed care over the holidays finally act. A clinic website that is ready for that search, with condition pages, clear insurance information and online booking, captures demand that a brochure site simply misses.</p>\n<h2>What website design for physical therapists costs in 2026</h2>\n<p>Published 2026 guides give a consistent picture. Codeify Digital, updated in December 2026, puts a physiotherapist website at about $1,500 to $4,000 to build, a custom single-clinic site at $3,500 to $12,000, and a multi-location build with complex intake at $12,000 to $40,000 or more, plus roughly $30 to $200 a month for hosting, maintenance and local SEO. Streator Solutions, checking clinic website companies in December 2026, found subscription sites from about $49 to $500 a month, often with the build included, and custom builds at roughly $1,500 to $4,500 upfront plus a monthly care plan.</p>\n<p>Those are market figures from other firms, not a quote. The useful question is what each route leaves you owning. A subscription site is quick to launch, but you usually rent the design, the content structure and sometimes the domain setup, so leaving can mean starting again. A custom build costs more upfront and gives you condition pages written for your clinic, booking integrated with your schedule, and full control over local search pages for every location you open.</p>\n<p>Budget for the running costs either way. Hosting, security updates, review tools and booking software are monthly realities, and both guides note that the care plan is where clinics either stay visible or slowly slide down the local results.</p>\n<h2>The pages that actually bring in patients</h2>\n<p>Condition pages do the heavy lifting. A page for lower back pain, one for post-surgical knee rehabilitation, one for rotator cuff problems, one for sports injuries: each should explain symptoms in plain language, what treatment usually involves, how long recovery often takes, and when to seek urgent care instead. Patients search by problem, not by treatment name, so a page titled manual therapy wins far less than a page that answers the exact worry they typed.</p>\n<p>Therapist profiles come next. Patients choose a person, not a logo. A photo, qualifications, specialisms and a short line about the patients they help most build more trust than any stock image of a smiling model with a resistance band.</p>\n<p>Insurance and new patient pages remove the final friction. List the plans you accept, explain whether a referral is needed in your state, what the first evaluation involves, and what to bring. Every unanswered question is a reason to call a competitor instead. Our guide to <a href=\"https://www.dezignloop.com/blog/how-to-add-online-booking-to-your-website\">adding online booking to your website</a> covers the booking side in detail, and clinics that treat overlapping conditions should also read our piece on <a href=\"https://www.dezignloop.com/blog/website-design-for-chiropractors\">website design for chiropractors</a> for how condition pages work in a neighbouring field.</p>\n<h2>Booking, intake and the privacy line</h2>\n<p>Online booking should show real availability, not a form that promises a callback within two business days. Patients in pain book the clinic that confirms a time now. Pair booking with a short digital intake form, sent after the appointment is confirmed, so the first visit starts with treatment rather than paperwork.</p>\n<p>Keep the privacy boundary clean. Your marketing website should not collect detailed health histories through an ordinary contact form. Use your practice management system or a compliant intake tool for anything clinical, and keep the website form to name, phone, preferred time and a general reason for visiting. That separation protects patients and protects the clinic.</p>\n<h2>Local search is where clinics win or lose</h2>\n<p>Most new patients come from map results and searches that include a town or neighbourhood name. Your Google Business Profile, reviews, opening hours and location pages must agree with each other exactly. A page for each location, with its own address, parking notes, therapists and booking link, beats one generic contact page every time.</p>\n<p>Reviews deserve a system, not hope. Ask at the moment a patient reports real progress, make the link one tap, and reply to reviews like a human. A clinic with recent, specific reviews mentioning back pain or knee recovery will out-convert a prettier site with twelve reviews from three years ago.</p>\n<h2>What to ask before you hire</h2>\n<p>Ask who owns the domain, the content and the design files if you leave. Ask whether condition pages are written for your clinic or copied across hundreds of sites, because duplicated content struggles to rank and says nothing about your team. Ask how booking connects to your actual schedule, what the monthly care plan includes, and how quickly small changes are made.</p>\n<p>Finally, judge the proposal by patient actions, not page counts. The right site makes a person in pain think: they treat my problem, they take my insurance, I can book today. Everything else is decoration. Build that, and your website stops being an online leaflet and starts filling evaluations week after week.</p>";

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
              Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for physical therapists explained, with 2026 market costs, condition pages, online booking and insurance details that win new patients.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-physical-therapists')} />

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
