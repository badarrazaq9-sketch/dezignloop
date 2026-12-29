import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Small Business Website, SEO & Marketing Guides',
  description:
    'Practical guides for US small businesses: website costs, platform comparisons, website mistakes to fix, and local SEO that wins customers.',
  alternates: {
    canonical: 'https://www.dezignloop.com/blog',
  },
  openGraph: {
    title: 'DezignLoop Blog \u2013 Small Business Guides',
    description:
      'Practical guides for US small businesses: website costs, platform comparisons, and local SEO.',
    url: 'https://www.dezignloop.com/blog',
    siteName: 'DezignLoop',
    type: 'website',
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
    title: 'DezignLoop Blog \u2013 Small Business Guides',
    description:
      'Practical guides for US small businesses: website costs, platform comparisons, and local SEO.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

export default function BlogIndex() {
  return (
    <>
      <Navbar />
      <section className="pt-40 pb-28 bg-white dark:bg-slate-950 min-h-screen">
        <div className="container mx-auto px-4">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">
              Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-6">
              Guides &amp; Playbooks
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Practical guides for US small businesses &mdash; websites, SEO, and marketing that win customers.
            </p>
          </div>

          {/* Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div
              key="ai-chatbot-for-ecommerce-website-cost-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  AI Chatbot for Ecommerce Website Cost in 2027: Budget Guide for Online Stores
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  What does an AI chatbot for ecommerce website cost in 2027? See SaaS and setup ranges, cart abandonment context, and what to keep human.
                </p>
                <Link
                  href="/blog/ai-chatbot-for-ecommerce-website-cost-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="ai-chatbot-for-small-business-cost-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  AI Chatbot for Small Business Cost in 2027: $19 to $6,000, Explained
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  AI chatbot for small business cost in 2027 explained for USA and UK owners: SaaS from $19 a month, agency set-up ranges, hidden fees, and how to choose.
                </p>
                <Link
                  href="/blog/ai-chatbot-for-small-business-cost-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="answer-engine-optimization-service-cost-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Answer Engine Optimization Service Cost in 2027: $249 to $6,850 a Month
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Answer engine optimization service costs in 2027 for USA and UK brands: published ranges, audit prices, retainer medians, and what to ask before you buy.
                </p>
                <Link
                  href="/blog/answer-engine-optimization-service-cost-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-get-cited-by-chatgpt-small-business-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Get Cited by ChatGPT: A Small Business Guide for 2027
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Learn how to get cited by ChatGPT in 2027 with direct answers, clear service and pricing pages, fresh content and trusted third-party mentions.
                </p>
                <Link
                  href="/blog/how-to-get-cited-by-chatgpt-small-business-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="shopify-cro-agency-cost-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Shopify CRO Agency Cost in 2027: What USA and UK Stores Should Budget
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  What does a Shopify CRO agency cost in 2027? See audit and retainer ranges, payback maths on profit, and how much traffic you need before testing pays.
                </p>
                <Link
                  href="/blog/shopify-cro-agency-cost-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-orthodontists-cost-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Orthodontists: Costs and Must-Haves for 2027
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for orthodontists in 2027: realistic build and monthly costs, consultation booking, financing pages and privacy-safe forms explained.
                </p>
                <Link
                  href="/blog/website-design-for-orthodontists-cost-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-hvac-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for HVAC Companies: Built for the Coldest and Hottest Days
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for HVAC companies explained, with 2026 market costs, the service and town pages that win calls, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Emergency calls, seasonal pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-hvac-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-a-wordpress-website-cost-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a WordPress Website Cost in 2026?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does a WordPress website cost in 2026? Honest build and running ranges for small businesses, what drives the price, and how to judge a quote.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Build ranges, running costs and how to judge a quote
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-a-wordpress-website-cost-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-wedding-planners"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Wedding Planners: Turn Engagement Season Searches into Enquiries
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for wedding planners explained, with 2026 market costs, portfolio pages, investment guidance and enquiry forms that win booked dates.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real wedding pages, investment guidance and 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-wedding-planners"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-landscapers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Landscapers: Win Spring Work While Winter Is Quiet
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for landscapers explained, with 2026 market costs, service and town pages, project galleries and quote forms that fill the spring diary.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Project galleries, quote forms and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-landscapers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-photographers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Photographers: Book More Shoots, Not Just Likes
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for photographers explained, with 2026 costs, fast galleries, pricing pages and enquiry forms that turn portfolio views into booked shoots.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Fast galleries, pricing pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-photographers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-mortgage-brokers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Mortgage Brokers: Turn Rate Searches into Applications
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for mortgage brokers explained, with 2026 costs, calculators, compliance basics and lead forms that turn rate searches into applications.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Calculators, compliance basics and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-mortgage-brokers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-veterinary-clinics"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Veterinary Clinics: Win New Pet Owners Before the First Visit
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for veterinary clinics explained, with 2026 market costs, service and emergency pages, online booking and reviews that bring in new clients.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Service prices, emergency pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-veterinary-clinics"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-physical-therapists"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Physical Therapists: Turn Pain Searches into Booked Evaluations
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for physical therapists explained, with 2026 market costs, condition pages, online booking and insurance details that win new patients.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Condition pages, insurance clarity and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-physical-therapists"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-auto-repair-shops"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Auto Repair Shops: Turn Breakdown Searches into Booked Bays
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for auto repair shops explained, with 2026 market costs, service and estimate pages, online booking and reviews that fill your bays.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Service pages, honest estimates and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-auto-repair-shops"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-interior-designers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Interior Designers: A Portfolio That Wins Full-Service Clients
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for interior designers explained, with 2026 market costs, portfolio pages, enquiry qualification and the details that win bigger projects.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Portfolio pages, fee clarity and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-interior-designers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-daycares"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Daycares: Turn January Searches into Booked Tours
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for daycares explained, with 2026 costs, tour booking, waitlist forms and trust pages that help parents choose your centre with confidence.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Tour bookings, waitlists and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-daycares"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-moving-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Moving Companies: Turn January Searches into Quote Requests
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for moving companies explained, with 2026 costs, instant quote forms, service-area pages and trust signals that win more booked moves.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Instant quotes, service areas and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-moving-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-pest-control-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Pest Control Companies: Get Ready Before the 2026 Season
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for pest control companies explained, with 2026 costs, a page for each pest, plan sign-up and service-area pages that turn searches into calls.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    A page per pest, plan sign-up and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-pest-control-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-home-builders"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Home Builders: Turn January Planning into Qualified Enquiries
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for home builders explained, with 2026 costs, project galleries, process and cost pages and estimate forms that qualify serious clients.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Project galleries, process pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-home-builders"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-insurance-agents"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Insurance Agents: Turn January Renewals Into Quote Requests
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for insurance agents that earns trust fast, with quote forms by line of business, licence pages, local SEO and CRM routing that stops leads going cold.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Quote forms, licence pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-insurance-agents"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-funeral-homes"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Funeral Homes: Calm, Clear Help When Families Need It Most
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for funeral homes with sensitive obituaries and tributes, clear pre-planning and pricing information, 24-hour contact and local search that helps families find you.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Obituaries, pre-planning and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-funeral-homes"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-financial-advisors"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Financial Advisors: Turn January Money Reviews Into First Meetings
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for financial advisors that builds trust, explains services clearly, handles compliance disclosures properly and makes booking a first meeting easy.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Trust, compliance pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-financial-advisors"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-personal-trainers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Personal Trainers: Turn January Resolutions Into Booked Sessions
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for personal trainers that captures the January rush, with clear packages and prices, easy intro booking, local SEO and an online coaching option.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Intro offers, package pricing and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-personal-trainers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-therapists"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Therapists: Turn January Searches into Booked Sessions
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for therapists that builds trust, explains fees and insurance clearly, and makes booking a first session feel calm and simple.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Fees, insurance and calm first-session booking
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-therapists"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-tutoring-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Tutoring Companies: Win January Parents with Clear Trial Booking
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for tutoring companies that helps parents compare subjects, tutors and prices, then book a trial lesson with confidence.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Subjects, tutor profiles and trial lesson booking
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-tutoring-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-towing-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Towing Companies That Turns Winter Breakdowns Into Calls
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for towing companies built for 24/7 click-to-call, fast mobile pages and clear service areas that win emergency jobs.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    24/7 click-to-call and clear service areas
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-towing-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-seo-cost-small-business-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does SEO Cost for Small Business in 2027?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does SEO cost for small business in 2027? Most pay $1,000 to $2,500 a month. See retainers, hourly rates and red flags.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Retainers, hourly rates and red flags for 2027
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-seo-cost-small-business-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-car-dealerships"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Car Dealerships: Turn January Shoppers Into Test Drives
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for car dealerships that helps January buyers search stock, check finance honestly and book a test drive with confidence.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Stock search, honest finance and test drives
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-car-dealerships"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-hotels"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Hotels: Win January Bookings Without Paying Commission Twice
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for hotels that turns January travel planning into direct bookings, with clear rooms, offers and a booking engine guests trust.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Direct bookings without OTA commission
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-hotels"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-pool-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Pool Companies: Book Spring Builds Before Slots Fill
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for pool companies that turns winter planning into booked consultations, with real project pages, clear service areas and honest 2026 costs.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Winter planning, project pages and spring slots
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-pool-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-churches"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Churches: Help New Year Visitors Feel at Home
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for churches that answers beliefs, location and service times in seconds, with clear giving and honest costs from 17 dollars a month.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Service times, beliefs and online giving
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-churches"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-nonprofits"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Nonprofits: Turn January Goodwill into Gifts
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for nonprofits that helps donors trust you, volunteers sign up and grantmakers check your work, with honest 2026 costs and giving data.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Donor trust, giving pages and volunteers
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-nonprofits"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-optometrists"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Optometrists: Costs, January Benefits and More Booked Eye Exams
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for optometrists explained with real 2026 costs, January vision benefit resets, online eye exam booking and insurance pages that turn searches into patients.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    January benefits and eye exam booking
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-optometrists"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-locksmiths"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Locksmiths: Win 24/7 Winter Emergency Calls Without Wasting Money
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for locksmiths that wins winter lockout calls with click to call, honest prices, licence proof and real 2026 website costs from template to agency.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    24/7 click-to-call and honest prices
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-locksmiths"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-gyms"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Gyms: Built to Turn January Searches into Members
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for gyms explained, with 2026 market costs, trial and class booking pages that convert, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    January trials, class booking and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-gyms"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-chiropractors"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Chiropractors: Built to Turn Pain Searches into Appointments
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for chiropractors explained, with 2026 market costs, condition pages that win new patients, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Condition pages, online booking and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-chiropractors"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-salons"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Salons: Built to Fill Chairs, Not Just Look Pretty
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for salons explained, with 2026 market costs, service and stylist pages that convert, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Service menus, stylist profiles and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-salons"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-med-spas"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Med Spas: Turn Treatment Searches into Consultations
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for med spas explained, with 2026 market costs, treatment pages that build trust, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Treatment pages, trust signals and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-med-spas"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-electricians"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Electricians: Built to Win Emergency and Panel Upgrade Calls
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for electricians explained, with 2026 market costs, the service pages that win calls, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Emergency calls, panel upgrades and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-electricians"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-roofing-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Roofing Companies: Built for Storm Season Quote Requests
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for roofing companies explained, with 2026 market costs, the pages that win quote requests, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Storm season quote requests and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-roofing-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-contractors"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Contractors: Built to Win Estimate Requests, Not Just Look Smart
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for contractors explained, with 2026 market costs, the project pages and estimate forms that win work, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Estimate requests, project proof and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-contractors"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-cleaning-companies"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Cleaning Companies: Instant Quotes, Recurring Bookings, More Jobs
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for cleaning companies explained, with 2026 market costs, instant quote and recurring booking features, and the trust signals that win cleans.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Instant quotes, recurring bookings and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-cleaning-companies"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-plumbers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Plumbers: Built to Turn Emergency Searches into Calls
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for plumbers explained, with 2026 market costs, the pages and features that win emergency calls, and what to ask before you hire.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Emergency calls, service pages and real 2026 costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-plumbers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-a-shopify-website-cost-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a Shopify Website Cost in 2026? A Real First-Year Budget
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Wondering how much a Shopify website costs in 2026? See plan prices, card fees, theme and app costs, build medians and a realistic first-year budget.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Plan, card fees, apps and build costs in year one
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-a-shopify-website-cost-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-accountants"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Accountants: Be Ready Before Tax Season
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for accountants explained, with 2026 market costs, the pages and features firms need, and why January is the time to launch.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Tax-season pages, portals and costs
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-accountants"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="law-firm-website-cost-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Law Firm Website Cost in 2026: What Firms Actually Pay
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Law firm website cost in 2026 explained, from solo practice sites to custom builds, plus the features, content and ongoing care that move the price.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Solo, small firm and custom build costs
                  </div>
                </div>
                <Link
                  href="/blog/law-firm-website-cost-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-real-estate-agents"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Real Estate Agents: Costs, IDX and Lead Capture in 2026
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for real estate agents explained: 2026 platform, IDX and custom build costs, plus the pages and lead capture that turn visits into buyers and sellers.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    IDX, seller pages and lead capture
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-real-estate-agents"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-redesign-checklist-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Redesign Checklist 2027: How to Relaunch Without Losing Traffic
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Planning a redesign in 2027? Use this website redesign checklist to protect your rankings, redirects, forms and tracking before, during and after launch.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Redirects, rankings and leads protected
                  </div>
                </div>
                <Link
                  href="/blog/website-redesign-checklist-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-dentists"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Dentists: What Your Site Needs to Fill Your Appointment Book
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for dentists that fills appointments: book from a phone in under a minute, one page per treatment, real team photos, clear insurance and financing, local SEO and a fast accessible site.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Book in under a minute, one page per treatment
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-dentists"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-get-more-leads-from-your-website"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Get More Leads From Your Website: A Practical Guide for Small Businesses
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to get more leads from your website without more traffic: a clear headline, one call to action per page, tap-to-call, short forms, proof next to the ask, service pages and fast follow-up.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    One clear ask per page, proof beside it
                  </div>
                </div>
                <Link
                  href="/blog/how-to-get-more-leads-from-your-website"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="harry-potter-lessons-for-your-business-website"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  What Harry Potter Can Teach You About a Business Website That Wins Customers
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  What Harry Potter can teach you about a business website: a clear invitation, plain signposting, pages sorted by visitor type, real photos and reviews, and basics that work on a phone.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Guide a first time visitor like a new arrival
                  </div>
                </div>
                <Link
                  href="/blog/harry-potter-lessons-for-your-business-website"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-law-firms"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Law Firms: What Your Site Needs to Win Consultations
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for law firms that wins consultations: a clear headline, one page per practice area, real lawyer bios, honest fees, a short safe contact form and a fast accessible site.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Practice pages, real lawyers and a safe short form
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-law-firms"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-website-hosting-cost-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does Website Hosting Cost for a Small Business?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does website hosting cost for a small business? Shared, managed and cloud hosting explained in plain words, plus renewal prices, hidden extras and what most owners actually need.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    The renewal price matters more than the advert
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-website-hosting-cost-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-design-for-restaurants"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Design for Restaurants: What Your Site Needs to Fill Tables
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Website design for restaurants that fills tables: a readable text menu with prices, hours and directions up front, one-tap booking and ordering, real photos and pages for catering and private events.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Menu, hours and one tap to book or order
                  </div>
                </div>
                <Link
                  href="/blog/website-design-for-restaurants"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="why-is-my-website-not-showing-on-google"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Why Is My Website Not Showing on Google? Fixes for Small Business
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Why is my website not showing on Google? Work through the common causes in order: indexing, noindex settings, robots.txt, Search Console, thin pages and local ranking.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Find whether it is an indexing problem or a ranking problem
                  </div>
                </div>
                <Link
                  href="/blog/why-is-my-website-not-showing-on-google"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="small-business-website-checklist-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Small Business Website Checklist 2027: What Your Site Needs
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  A practical small business website checklist for 2027: clear pages, easy contact, mobile speed, local details, reviews, accessibility, security and being readable by AI search.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    The pages, details and basics that turn visits into enquiries
                  </div>
                </div>
                <Link
                  href="/blog/small-business-website-checklist-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-get-more-google-reviews-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Get More Google Reviews for Small Business: A Simple Routine That Works
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to get more Google reviews for small business without begging or breaking the rules: a one-tap review link, the right moment to ask, honest wording and replies to every review.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    A steady review routine customers actually use
                  </div>
                </div>
                <Link
                  href="/blog/how-to-get-more-google-reviews-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-add-online-booking-to-your-website"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Add Online Booking to Your Website: Three Ways That Work
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to add online booking to your website without the headaches: a booking button, an embedded calendar or built-in booking, plus setup, reminders, deposits and phone testing.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Take bookings while you sleep, without double-bookings
                  </div>
                </div>
                <Link
                  href="/blog/how-to-add-online-booking-to-your-website"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="stranger-things-lessons-for-your-business-website"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Stranger Things and the Upside Down: What It Teaches About Your Business Website
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Stranger Things is back for its final season. Its Upside Down is a useful metaphor for the hidden side of a business website: broken forms, slow pages and confusing navigation customers feel first.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Find and fix your website's hidden side
                  </div>
                </div>
                <Link
                  href="/blog/stranger-things-lessons-for-your-business-website"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-increase-website-conversion-rate-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Increase Website Conversion Rate: Practical Fixes for Small Business
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to increase website conversion rate without more traffic: a clear value proposition, faster pages, one call to action, shorter forms, proof near the button and proper measurement.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    More enquiries from the visitors you already have
                  </div>
                </div>
                <Link
                  href="/blog/how-to-increase-website-conversion-rate-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-write-website-content-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Write Website Content for a Small Business That Turns Visitors Into Enquiries
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to write website content for small business: one reader per page, plain headlines, service pages that answer real questions, and proof that builds trust.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Page-by-page words that win enquiries
                  </div>
                </div>
                <Link
                  href="/blog/how-to-write-website-content-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-accessibility-checklist-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Website Accessibility Checklist for Small Business: What to Fix First
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  A website accessibility checklist for small business owners: keyboard access, contrast, alt text, forms and headings, plus what the ADA and WCAG actually require.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    The fixes that matter most, in order
                  </div>
                </div>
                <Link
                  href="/blog/website-accessibility-checklist-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-improve-website-speed-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Improve Website Speed: A Practical Guide for Small Business Websites
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to improve website speed: measure it properly, fix the images, scripts, fonts and hosting that slow most small business sites down, and keep it fast.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    A 90-minute speed tune-up that works
                  </div>
                </div>
                <Link
                  href="/blog/how-to-improve-website-speed-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="avatar-fire-and-ash-immersive-website-experience"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Avatar: Fire and Ash and the Art of Building a Website People Step Inside
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Avatar: Fire and Ash shows what an immersive world feels like. The same craft applies to websites: a world visitors step inside, explore, and remember.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Five lessons in immersion, applied to your site
                  </div>
                </div>
                <Link
                  href="/blog/avatar-fire-and-ash-immersive-website-experience"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-a-landing-page-cost-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a Landing Page Cost in 2026?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does a landing page cost in 2026? Real price ranges for a DIY page, freelancer and agency build, what drives the cost, and the hidden extras to budget for.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2026 pricing: $0 to $10,000
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-a-landing-page-cost-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="avengers-doomsday-website-teamwork-lessons"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Avengers: Doomsday-Level Teamwork: What It Takes to Build a Website That Works as One
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Avengers: Doomsday brings the biggest team in film together this December. A great website works the same way: design, copy, development and SEO pulling in one direction for your customer.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Four lessons from the biggest team-up in film
                  </div>
                </div>
                <Link
                  href="/blog/avengers-doomsday-website-teamwork-lessons"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-maintenance-cost-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does Website Maintenance Cost Per Month?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does website maintenance cost per month? Real 2026 price ranges for small business websites, what maintenance actually includes, and what happens if you skip it.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2026 pricing: $50 to $500 a month
                  </div>
                </div>
                <Link
                  href="/blog/website-maintenance-cost-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-choose-a-web-design-agency"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Choose a Web Design Agency: 10 Questions to Ask Before You Hire
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to choose a web design agency: the 10 questions to ask before you hire, what good answers sound like, the red flags to walk away from, and how to compare quotes fairly.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    10 questions that protect your budget
                  </div>
                </div>
                <Link
                  href="/blog/how-to-choose-a-web-design-agency"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-a-website-cost-2027"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a Website Cost in 2027?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does a website cost in 2027? Real price ranges for a DIY build, freelancer and agency website, what drives the cost, and the hidden extras to budget for.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2027 pricing: $1,500 to $30,000
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-a-website-cost-2027"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="the-odyssey-lessons-for-building-a-website"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  The Odyssey: What an Epic Journey Teaches Us About Building a Website People Remember
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  What The Odyssey teaches about building a website people remember: planning, craft, discipline and an epic journey, applied to web design that wins customers.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Four lessons from an epic journey
                  </div>
                </div>
                <Link
                  href="/blog/the-odyssey-lessons-for-building-a-website"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="ai-website-builder-vs-hiring-a-web-designer"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  AI Website Builder vs Hiring a Web Designer: What Is Right for You?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  AI website builder vs hiring a web designer: an honest comparison for small businesses, when an AI builder is enough, when a person wins, and what each route costs in the first year.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    When a builder is enough, and when a person wins
                  </div>
                </div>
                <Link
                  href="/blog/ai-website-builder-vs-hiring-a-web-designer"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="seo-trends-2027-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  SEO Trends 2027: What Small Businesses Need to Know
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  SEO trends 2027 for small businesses: AI Overviews and AI Mode, zero-click searches, E-E-A-T and original expertise, and local search, with practical steps to take now.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    AI search, zero clicks, and what to do now
                  </div>
                </div>
                <Link
                  href="/blog/seo-trends-2027-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="website-redesign-cost-small-business-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a Website Redesign Cost in 2026?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does a website redesign cost in 2026? Real price ranges for a DIY refresh, freelancer and agency redesign, what drives the cost, and the hidden extras.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2026 pricing: $1,500 to $30,000
                  </div>
                </div>
                <Link
                  href="/blog/website-redesign-cost-small-business-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-long-does-it-take-to-build-a-website"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Long Does It Take to Build a Website? Real Timelines for 2026
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How long does it take to build a website in 2026? Realistic timelines for a small business site, online store and custom web app, plus what actually causes delays.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Small business site: 2 to 8 weeks
                  </div>
                </div>
                <Link
                  href="/blog/how-long-does-it-take-to-build-a-website"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-a-logo-cost-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a Logo Cost for a Small Business? (2026)
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How much does a logo cost in 2026? DIY, freelancer and agency pricing, logo vs full brand identity, and the red flags that make cheap logos expensive.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2026 pricing: $300 to $5,000
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-a-logo-cost-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-choose-a-web-designer"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Choose a Web Designer: 12 Questions to Ask Before You Hire
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Hiring a web designer? The 12 questions to ask before you sign, what good answers sound like, and the red flags that should end the conversation.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    12 questions that protect your budget
                  </div>
                </div>
                <Link
                  href="/blog/how-to-choose-a-web-designer"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-to-start-selling-online-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How to Start Selling Online: A Step-by-Step Guide for Small Businesses
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  How to start selling online: what to sell first, choosing a platform, payments and shipping, product pages that sell, and getting your first traffic.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    From first product to first sale
                  </div>
                </div>
                <Link
                  href="/blog/how-to-start-selling-online-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-a-website-cost-small-business-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does a Website Cost for Small Business? (2026)
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Small business website costs in 2026: DIY vs freelancer vs agency pricing, what drives the price, and what you should actually budget.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2026 US pricing: $1,500–$10,000
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-a-website-cost-small-business-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="wordpress-vs-shopify-vs-squarespace"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  WordPress vs Shopify vs Squarespace for Small Business
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  WordPress vs Shopify vs Squarespace compared for small business owners: costs, ease of use, e-commerce, and SEO — plus when to pick each one.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Pick the right platform the first time
                  </div>
                </div>
                <Link
                  href="/blog/wordpress-vs-shopify-vs-squarespace"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="signs-website-losing-customers"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  10 Signs Your Small Business Website Is Losing Customers
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Is your website costing you customers? These 10 warning signs — slow speed, no mobile design, weak CTAs — plus exactly how to fix each one.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    10 fixes that win customers back
                  </div>
                </div>
                <Link
                  href="/blog/signs-website-losing-customers"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="local-seo-playbook-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Local SEO for Small Businesses: The 2026 Playbook
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  The 2026 local SEO playbook for small businesses: Google Business Profile, reviews, local keywords, and citations that actually win customers.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Rank higher, win local customers
                  </div>
                </div>
                <Link
                  href="/blog/local-seo-playbook-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="shopify-vs-wordpress-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Shopify vs WordPress for Small Business
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Shopify vs WordPress compared for small business owners: costs, ease of use, e-commerce, and SEO — plus when to pick each one.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Pick the right platform the first time
                  </div>
                </div>
                <Link
                  href="/blog/shopify-vs-wordpress-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="woocommerce-vs-shopify-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  WooCommerce vs Shopify for Small Business
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  WooCommerce vs Shopify head-to-head for your online store: costs, transaction fees, setup, flexibility, SEO, and scaling.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    The fee gap that saves thousands a year
                  </div>
                </div>
                <Link
                  href="/blog/woocommerce-vs-shopify-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="how-much-does-an-ecommerce-website-cost-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  How Much Does an E-Commerce Website Cost in 2026?
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Real 2026 US pricing for Shopify, WooCommerce, and custom builds — platform fees, design, apps, payment fees, and maintenance.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Real 2026 pricing: $500–$50,000+
                  </div>
                </div>
                <Link
                  href="/blog/how-much-does-an-ecommerce-website-cost-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="wordpress-vs-wix-small-business"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  WordPress vs Wix for Small Business
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  WordPress vs Wix compared for small business owners: costs, ease of use, SEO, design flexibility, and e-commerce — plus when to pick each one.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Easiest launch vs most room to grow
                  </div>
                </div>
                <Link
                  href="/blog/wordpress-vs-wix-small-business"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="local-seo-services-small-business-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Local SEO Services for Small Business: What to Expect in 2026
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  What local SEO services actually include, realistic 2026 pricing, how to pick a provider, the red flags, and what you can do yourself this week.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Reach the map pack — without getting ripped off
                  </div>
                </div>
                <Link
                  href="/blog/local-seo-services-small-business-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div
              key="web-design-trends-2026"
              className="group bg-slate-50 dark:bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all"
            >
              <div className="p-10 md:p-12 flex flex-col justify-center">
                <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                  Guide
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Web Design Trends 2026: What Actually Works for a Small Business Website
                </h2>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8">
                  Web design trends 2026, tested against real business websites: AI search, bold type, bento grids, neobrutalism, glassmorphism, and the trends to skip.
                </p>
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                    What you&apos;ll learn
                  </div>
                  <div className="text-2xl font-black text-primary">
                    Five trends worth using, three to skip
                  </div>
                </div>
                <Link
                  href="/blog/web-design-trends-2026"
                  className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
                >
                  Read Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
      <Footer />
    </>
  );
}
