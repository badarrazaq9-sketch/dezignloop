import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book',
  description: 'Website design for dentists that fills appointments: book from a phone in under a minute, one page per treatment, real team photos, clear insurance and financing, local SEO and a fast accessible site.',
  keywords: ["website design for dentists", "dental website design", "dentist website"],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-design-for-dentists',
  },
  openGraph: {
    title: 'Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book',
    description: 'Website design for dentists that fills appointments: book from a phone in under a minute, one page per treatment, real team photos, clear insurance and financing, local SEO and a fast accessible site.',
    url: 'https://www.dezignloop.com/blog/website-design-for-dentists',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-14T19:47:00-05:00',
    section: 'Guides',
    tags: ["website design for dentists", "dental website", "local SEO"],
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
    title: 'Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book',
    description: 'Website design for dentists that fills appointments: book from a phone in under a minute, one page per treatment, real team photos, clear insurance and financing, local SEO and a fast accessible site.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book",
  "description": "Website design for dentists that fills appointments: book from a phone in under a minute, one page per treatment, real team photos, clear insurance and financing, local SEO and a fast accessible site.",
  "url": "https://www.dezignloop.com/blog/website-design-for-dentists",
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
    "@id": "https://www.dezignloop.com/blog/website-design-for-dentists"
  }
};

const articleHtml: string = `<h1>Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book</h1>
<p>Good website design for dentists does one practical job. It helps a person with toothache, a chipped tooth or a child due a check-up decide, quickly and calmly, that your practice is the right one to call. That visitor is rarely browsing for pleasure. They are often on a phone, a little anxious, and comparing two or three nearby practices. The site that makes booking feel easy, and the practice feel human, usually gets the appointment.</p>
<h2>Let People Book From a Phone in Under a Minute</h2>
<p>Start with the simplest test you can run. Pick up your own phone, open your website as a stranger would, and time how long it takes to book or request an appointment. If it takes more than a minute, or if you have to pinch, zoom and hunt for the right button, patients will feel that friction too. A clear booking button near the top of the page, a tappable phone number that stays in reach, and opening hours that are easy to find remove most of the effort.</p>
<p>Online booking helps, but only when it works well on a small screen and asks for the essentials first. Name, contact details, the reason for the visit and a preferred time are enough to get started. Anything longer can wait until your team confirms. If you do not offer online booking yet, a short request form plus click-to-call is still far better than a long form that reads like an intake interview. Our guide on <a href="https://www.dezignloop.com/blog/how-to-add-online-booking-to-your-website">how to add online booking to your website</a> walks through the options in plain language.</p>
<h2>Website Design for Dentists Works Best With One Page Per Treatment</h2>
<p>People rarely search for a dental practice in general. They search for the thing they need, such as implants, braces, teeth whitening, root canal treatment or an emergency appointment. That is why one page per treatment works better than a single services page listing everything in a paragraph. Each page can speak to one concern properly, in the words patients actually use, and search engines can match it to the right search.</p>
<p>A useful treatment page explains what the treatment involves, who it is for, roughly how many visits it takes, what recovery feels like, and the questions patients ask before they commit. It should also say what happens next and how to book. Keep the language plain. Clinical terms have their place, but a nervous patient needs to understand the page on the first read, not decode it. If a treatment is only offered at one of your locations, say so on that page rather than leaving people to find out by phone.</p>
<h2>Show the Real Team, Not Stock Smiles</h2>
<p>Dentistry is personal, and trust does a lot of the work. Real photographs of your dentists, hygienists and front desk team help far more than polished stock images of models nobody will ever meet. Add names, roles and a short line or two about each person, including qualifications where that is appropriate. A photo of your actual reception and treatment rooms helps too, because it lets a nervous patient picture the visit before they arrive.</p>
<p>Reviews belong near the decisions, not buried on a separate page nobody opens. Genuine patient reviews on treatment pages and near the booking button reassure people at the moment they are choosing. Only publish reviews you have permission to use, and keep them honest. A practice that looks real and sounds straightforward will beat a practice that looks like an advert every time.</p>
<h2>Be Clear About Insurance, Financing and Fees</h2>
<p>Cost is one of the first things patients look for and one of the last things many dental websites mention. You do not need to publish a price for every procedure, and for some treatments an exact figure is only possible after an examination. What you can do is remove the uncertainty around the edges. Say which insurance plans you accept, whether you offer payment plans or financing, and what a first consultation or check-up includes. In the UK, be clear about whether you take NHS patients, private patients or both, and which treatments fall where.</p>
<p>That clarity saves your front desk time as well. Fewer calls asking basic questions means more time for patients who are ready to book. If fees vary, explain why in a sentence or two. People accept honest ranges and plain explanations far more readily than silence, which they tend to read as expensive.</p>
<h2>Local SEO and Your Google Business Profile</h2>
<p>Most dental searches are local, so your website and your Google Business Profile need to tell the same story. Keep the practice name, address, phone number and hours identical in both places, choose accurate categories, add real photos, and link the profile to the most relevant pages on your site. Page titles that name the treatment and the town or area help search engines match you to nearby searches.</p>
<p>Ask happy patients for reviews, and reply to them like a person. Keep your hours updated for holidays, because nothing frustrates a patient in pain like travelling to a closed practice. Our <a href="https://www.dezignloop.com/blog/local-seo-playbook-2026">local SEO playbook</a> covers the wider basics if you want to work through them step by step.</p>
<h2>Fast, Accessible and Careful With Patient Data</h2>
<p>Speed matters because patients in discomfort will not wait for a slow page. Keep images sensibly sized, avoid heavy sliders and pop-ups that cover the booking button, and check the site on a mid-range phone rather than only on the office computer. Accessibility matters just as much. Good colour contrast, readable text sizes, headings in a sensible order, labelled form fields and a site that works from a keyboard help every patient, including older patients and those using assistive technology.</p>
<p>Finally, treat patient information with care. Forms should only ask for what you need at that stage, the site should use a secure connection, and access to enquiries should be limited to the team members who need it. Keep your privacy notice accurate and easy to find, and take proper advice on the rules that apply where you practise rather than guessing. A short form is not only easier for patients, it also means less sensitive detail sitting in inboxes.</p>
<h2>Bottom Line</h2>
<p>Website design for dentists is not about looking clinical or looking luxurious. It is about a worried person finding, within seconds, that you offer the treatment they need, near them, with a team they can picture and a booking process that takes under a minute. One page per treatment, real team photos, clear insurance and financing information, tidy local SEO, and a fast accessible site that handles patient data carefully. Get those right and the design can stay calm and simple, because the practical work is already done.</p>
<hr />
<p><strong>Want a dental website that fills your appointment book?</strong> <a href="https://www.dezignloop.com/contact">Book a free launch strategy session with DezignLoop</a> and we will map out the treatment pages and booking setup your practice needs.</p>`;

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
              Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Website design for dentists that fills appointments: book from a phone in under a minute, one page per treatment, real team photos, clear insurance and financing, local SEO and a fast accessible site.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-design-for-dentists')} />

            {/* CTA */}
            <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mt-12">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                Free Strategy Session
              </div>
              <div className="text-2xl font-black text-primary mb-4">
                Ready for a dental website that fills appointments?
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
