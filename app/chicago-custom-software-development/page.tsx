import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  Calendar,
  MessageCircle,
  Plus,
  Globe,
  Clock,
  Code2,
  Settings,
  Users,
  BarChart3,
  Plug,
  Zap,
  Check,
  TrendingUp,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import BlurIn from '@/components/BlurIn';
import PortfolioSection from '@/components/PortfolioSection';
import SectionHeader from '@/components/SectionHeader';
import TestimonialsSection from '@/components/TestimonialsSection';
import AccordionItem from '@/components/AccordionItem';

export const metadata: Metadata = {
  title: 'Custom Software Development Chicago | CRM & Dashboards',
  description:
    'Custom software development for Chicago businesses — internal tools, CRMs, dashboards and portals built by DezignLoop, serving clients across the US and UK. Fixed quotes from $2,999, delivered in 6 to 16 weeks, 100% code ownership.',
  alternates: {
    canonical: 'https://www.dezignloop.com/chicago-custom-software-development',
  },
  openGraph: {
    title: 'Custom Software Development Chicago | CRM & Dashboards – DezignLoop',
    description:
      'Custom software, internal tools, CRMs and dashboards built for Chicago companies, serving clients across the US and UK. Packages from $2,999, delivered in 6 to 16 weeks with a fixed quote.',
    url: 'https://www.dezignloop.com/chicago-custom-software-development',
    images: [
      {
        url: '/og-custom-development.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop Custom Software Development in Chicago',
      },
    ],
  },
};

// ────────────────────────────────────────────────
// SCHEMA.ORG JSON-LD for Chicago landing page
// ────────────────────────────────────────────────
const chicagoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/chicago-custom-software-development/#webpage",
      "url": "https://www.dezignloop.com/chicago-custom-software-development",
      "name": "Custom Software Development Chicago | CRM & Dashboards – DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Custom software, internal tools, CRMs and dashboards built for Chicago companies, serving clients across the US and UK. Packages from $2,999, delivered in 6 to 16 weeks with a fixed quote.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.dezignloop.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.dezignloop.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Custom Software Development Chicago | CRM & Dashboards",
            "item": "https://www.dezignloop.com/chicago-custom-software-development"
          }
        ]
      }
    },
    {
      "@type": "Service",
      "serviceType": "Custom Software Development",
      "provider": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Chicago",
          "containedInPlace": {
            "@type": "State",
            "name": "Illinois"
          }
        },
        {
          "@type": "Country",
          "name": "United States"
        },
        {
          "@type": "Country",
          "name": "United Kingdom"
        }
      ],
      "description": "Custom software, internal tools, CRMs and dashboards built for Chicago companies, serving clients across the US and UK. Packages from $2,999, delivered in 6 to 16 weeks with a fixed quote.",
      "offers": {
        "@type": "Offer",
        "price": "2999",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    }
  ]
};

const buildItems = [
  {
    icon: Settings,
    title: 'Business Software & Internal Tools',
    desc: 'Job tracking, order management, inventory, scheduling and operations tools built around the exact way your team works — not the way a generic platform thinks you should.',
  },
  {
    icon: Users,
    title: 'CRM & Customer Management',
    desc: 'Your own CRM with the pipeline stages, fields and follow-ups your business actually uses. No per-seat fees, no features you will never touch, nothing important missing.',
  },
  {
    icon: BarChart3,
    title: 'Dashboards & Reporting',
    desc: 'One live view of sales, jobs, revenue and team performance. Stop exporting spreadsheets every Friday — the numbers you need, always current, on any device.',
  },
  {
    icon: Globe,
    title: 'Customer & Client Portals',
    desc: 'Secure portals where your customers can log in, track orders or projects, sign documents, pay invoices and message you — without another phone call or email chain.',
  },
  {
    icon: Plug,
    title: 'API Integrations',
    desc: 'Connect the tools you already run on: Stripe, QuickBooks, Google, shipping carriers, your CRM, your website. Data flows between systems automatically, entered once.',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    desc: 'Automatic quotes, invoices, reminders, follow-ups and notifications. The repetitive admin your team does every day, handled by the software instead.',
  },
];

const packages = [
  {
    name: 'Starter System',
    description: 'Replace spreadsheets and manual processes with one simple custom tool.',
    price: '$2999',
    popular: false,
    features: [
      'Discovery & requirements blueprint',
      'One custom web application or internal tool',
      'Up to 5 core modules (jobs, customers, orders, etc.)',
      'User logins with 2 roles (admin & staff)',
      'Database design & setup',
      'Mobile-friendly, responsive interface',
      'Basic reporting & CSV exports',
      'Automated email notifications',
      'Deployment & hosting setup',
      'Typical timeline: 6–8 weeks',
      'Staff training session',
      'Full source code & ownership',
      '30 days post-launch support',
    ],
  },
  {
    name: 'Business Platform',
    description: 'A connected system for growing teams — portal, integrations and automation included.',
    price: '$5999',
    popular: true,
    features: [
      'Everything in Starter System',
      'Up to 12 modules & screens',
      'Advanced roles & permissions',
      'Customer or client portal',
      '2 third-party integrations (payments, accounting, CRM…)',
      'Automated workflows & reminders',
      'Custom dashboards & reports',
      'Data migration from spreadsheets or old tools',
      'Typical timeline: 8–12 weeks',
      '2 staff training sessions',
      'Full source code & ownership',
      '60 days post-launch support',
    ],
  },
  {
    name: 'Advanced / SaaS Platform',
    description: 'Full platforms and SaaS products built to scale with your business.',
    price: '$9999',
    popular: false,
    features: [
      'Everything in Business Platform',
      'Multi-user SaaS architecture (accounts & billing)',
      'Unlimited modules & screens',
      'Public API for your own integrations',
      'Advanced automations & background jobs',
      'Performance & security hardening',
      'Scalable cloud infrastructure',
      'Admin control panel',
      'Typical timeline: 12–16 weeks',
      'Dedicated project manager',
      'Team training & full documentation',
      'Full source code & ownership',
      '90 days priority support',
    ],
  },
];

const process = [
  { title: 'Discovery & Blueprint', desc: 'We map your process, your pain points and your tools, then spec exactly what gets built — with a fixed quote before any code.' },
  { title: 'Design & Prototype', desc: 'You see and click through the screens before we build them, so there are no surprises about how the software will work.' },
  { title: 'Build & Weekly Demos', desc: 'We build in weekly stages and demo real, working software every week. Your feedback shapes each next step.' },
  { title: 'Launch, Training & Support', desc: 'We deploy, move your data, train your team and stay on hand after launch while everyone settles in.' },
];

const faqs = [
  {
    question: 'How much does custom software cost?',
    answer: 'It depends on four things: how many features and screens you need, how complex the rules behind them are, how many other systems it must connect to, and how many types of users (staff, customers, admins) it serves. A focused internal tool starts at $2,999; connected business platforms are typically $5,999; full SaaS platforms start at $9,999. Every project gets a fixed quote after a free discovery session — the price we agree is the price you pay.',
  },
  {
    question: 'How long does it take to build?',
    answer: 'A working first version usually takes 4–10 weeks. Starter systems typically launch in 6–8 weeks, business platforms in 8–12, and larger SaaS platforms in 12–16. We build in stages with a live demo every week, so you are using real software early instead of waiting months for one big reveal.',
  },
  {
    question: 'Do I own the software and the code?',
    answer: 'Yes — 100%. The source code, the data and the system are yours, delivered in full at launch. There is no lock-in and no per-seat licence fee for your own software: you can host it where you like and hire any developer to extend it in future.',
  },
  {
    question: 'Do you only work with Chicago businesses?',
    answer: 'No. Chicago is one of the cities we focus on, and we work with companies across the United States and the United Kingdom. Wherever your team is based, the process is the same: a free discovery session, a fixed quote, weekly demos and 100% code ownership.',
  },
  {
    question: 'Can it connect to the tools we already use?',
    answer: 'In most cases, yes. We regularly integrate payments (Stripe, PayPal), accounting (QuickBooks), Google services, shipping carriers, CRMs and existing websites through their APIs. During discovery we check every tool on your list and confirm exactly what can be connected before you commit.',
  },
];

export default function ChicagoCustomSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chicagoSchema) }}
      />
      <Navbar />
      <div className="pt-32 bg-white dark:bg-slate-950">

        {/* HERO */}
        <section className="container mx-auto px-4 pb-24">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 z-10">
              <BlurIn>
                <Link
                  href="/services"
                  className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-primary mb-8 transition-colors"
                >
                  <ArrowRight className="rotate-180" size={16} />
                  Back to Services
                </Link>
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary border border-blue-100 dark:border-blue-800 w-fit">
                  <Code2 size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Custom Development Service</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-8 leading-[0.95]">
                  Custom Software Development Chicago | CRM & Dashboards
                </h1>
                <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-10 font-medium">
                  DezignLoop designs and builds custom software for Chicago companies — internal tools, CRMs, dashboards, portals and automations that fit your exact process. We work with clients across Chicago, the United States and the United Kingdom, with fixed quotes, weekly demos and 100% code ownership.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link
                    href="/questionnaire"
                    className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors text-center"
                  >
                    Take the 2-Minute Questionnaire
                  </Link>
                  <a
                    href="#pricing"
                    className="px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-center"
                  >
                    View Packages
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-400 dark:text-slate-500">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>Fixed Quotes, Weekly Demos &amp; 100% Code Ownership</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-4">
                  Prefer to talk first?{' '}
                  <Link href="/contact" className="text-primary font-bold hover:underline">
                    Contact us
                  </Link>{' '}
                  or{' '}
                  <Link href="/services/custom-development" className="text-primary font-bold hover:underline">
                    see the full custom development service
                  </Link>
                  .
                </p>
              </BlurIn>
            </div>

            <div className="lg:w-1/2 w-full">
              <BlurIn delay={0.2}>
                <div className="h-[400px] lg:h-[600px] w-full rounded-[3rem] overflow-hidden relative">
                  <div className="relative w-full h-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent z-0" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0 mix-blend-overlay" />
                    <div className="w-64 h-64 bg-primary/20 rounded-full blur-[80px] absolute top-1/4 right-1/4 animate-pulse z-0" />
                    <div className="w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] absolute bottom-1/4 left-1/4 animate-pulse animation-delay-2000 z-0" />
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
                      alt="Custom software development in Chicago"
                      className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay grayscale group-hover:grayscale-0 transition-all duration-700 z-0"
                    />
                    <div className="relative z-10 w-32 h-32 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-500 border border-white/20 dark:border-white/5 backdrop-blur-md">
                      <Code2 size={48} className="text-primary drop-shadow-lg" />
                    </div>
                  </div>
                </div>
              </BlurIn>
            </div>
          </div>
        </section>

        {/* WHAT WE BUILD */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
          <div className="container mx-auto px-4">
            <SectionHeader tag="What We Build" title="Custom Software, Built for the Work You Actually Do" description="If your Chicago team does it every week in a spreadsheet, a paper form or three disconnected apps, it can probably live in one system built for you." center={true} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {buildItems.map((item, idx) => {
                const BuildIcon = item.icon;
                return (
                  <BlurIn key={idx} delay={idx * 0.1}>
                    <div className="bg-white dark:bg-slate-950 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all h-full">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary mb-6">
                        <BuildIcon size={28} />
                      </div>
                      <h3 className="text-xl font-black mb-4 text-slate-900 dark:text-white">{item.title}</h3>
                      <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </BlurIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* DELIVERABLES & METRICS */}
        <section className="py-24 bg-gradient-to-br from-[#1C9FF0] to-[#010FFF] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-[0.05]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-7">
                <div className="mb-16">
                  <div className="inline-block mb-4">
                    <span className="text-xs font-black text-primary uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
                      What You Get
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white">
                    Everything Needed to Run Your Business Your Way
                  </h2>
                  <p className="text-lg text-white mt-4 max-w-2xl">
                    Clear deliverables, staged builds and weekly demos — you always know what is done, what is next and what it costs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 mb-12">
                  {[
                    'Discovery & requirements blueprint',
                    'UX/UI design your team will find easy to use',
                    'Custom web application built to your spec',
                    'Database design & secure data storage',
                    'Admin dashboard & role-based user accounts',
                    'Third-party API integrations',
                    'Automated workflows & email notifications',
                    'Testing, QA & deployment on cloud hosting',
                    'Staff training & plain-English documentation',
                    'Full source code & 100% ownership',
                    '30 days post-launch bug fixes & support',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                        <Check size={16} className="text-primary" strokeWidth={4} />
                      </div>
                      <span className="font-bold text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="flex flex-col gap-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-6 gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                          <Calendar className="text-primary" size={20} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white uppercase tracking-widest">Typical Timeline</div>
                          <div className="font-black text-xl text-white mt-1">6–16 Weeks (depending on scope)</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                          <MessageCircle className="text-primary" size={20} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white uppercase tracking-widest">Communication</div>
                          <div className="font-black text-xl text-white mt-1">WhatsApp, Email &amp; Weekly Demo Updates</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { value: '100%', label: 'You Own the Software, Code & Data' },
                    { value: '4–10', label: 'Weeks to a Working First Version' },
                    { value: '30+', label: 'Admin Hours a Month Saved (Typical)' },
                  ].map((metric, i) => (
                    <BlurIn key={i} delay={0.2 + i * 0.1}>
                      <div className="bg-white/5 border border-white/5 p-8 rounded-[2rem] flex items-center justify-between hover:bg-white/10 transition-colors group">
                        <div>
                          <div className="text-5xl lg:text-6xl font-black mb-2 tracking-tighter group-hover:text-primary transition-colors">{metric.value}</div>
                          <div className="text-sm font-bold text-white uppercase tracking-widest">{metric.label}</div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                          <TrendingUp size={32} />
                        </div>
                      </div>
                    </BlurIn>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <PortfolioSection
          service="custom-development"
          title="Custom Solutions We’ve Built"
        />

        {/* PROCESS */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900 overflow-x-hidden">
          <div className="container mx-auto px-4">
            <SectionHeader tag="How It Works" title="From Process Map to Working Software" center={true} />

            <div className="relative mt-20">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {process.map((step, i) => (
                  <BlurIn key={i} delay={i * 0.1}>
                    <div className="relative group text-center md:pt-12">
                      <div className="w-24 h-24 mx-auto bg-white dark:bg-slate-800 rounded-full border-4 border-slate-100 dark:border-slate-700 flex items-center justify-center relative z-10 shadow-lg group-hover:scale-110 group-hover:border-primary transition-all duration-300 mb-6 md:absolute md:-top-12 md:left-1/2 md:-translate-x-1/2">
                        <span className="text-3xl font-black text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">0{i + 1}</span>
                      </div>

                      <div className="bg-white dark:bg-slate-950 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all h-full">
                        <h3 className="text-xl font-black mb-4 text-slate-900 dark:text-white">{step.title}</h3>
                        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </BlurIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-24 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <SectionHeader tag="Investment" title="Transparent Pricing for Custom Software" description="Fixed quotes after a free discovery session — no hourly meters, no surprise invoices." center={true} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
              {packages.map((pkg, i) => (
                <BlurIn key={i} delay={i * 0.1}>
                  <div className={`relative p-8 rounded-[2.5rem] border transition-all duration-300 h-full flex flex-col ${pkg.popular ? 'bg-gradient-to-br from-[#1C9FF0] to-[#010FFF] text-white shadow-2xl scale-105 z-10 border-slate-900 dark:border-slate-700' : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xl'}`}>
                    {pkg.popular && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg border border-black dark:border-white">
                        Most Popular
                      </div>
                    )}

                    <div className="mb-8">
                      <h3 className="text-2xl font-black mb-2">{pkg.name}</h3>
                      <div className="text-sm opacity-70 font-medium mb-6 min-h-[40px]">{pkg.description}</div>
                      <div className="text-4xl font-black tracking-tight">{pkg.price}</div>
                    </div>

                    <div className="overflow-y-auto h-[20em] space-y-4 mb-8 flex-grow text-sm">
                      {pkg.features.map((feat, j) => (
                        <div key={j} className="flex items-start gap-3 font-bold">
                          <CheckCircle2 size={18} className={`flex-shrink-0 ${pkg.popular ? 'text-white' : 'text-green-500'}`} />
                          <span className={pkg.popular ? 'text-slate-200' : 'text-slate-600 dark:text-slate-400'}>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <a href="#booking-form" className={`w-full py-4 rounded-xl font-black text-center transition-all cursor-pointer block ${pkg.popular ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200'}`}>
                      Get Started
                    </a>
                  </div>
                </BlurIn>
              ))}
            </div>

            <div className="mt-16 max-w-3xl mx-auto">
              <h4 className="text-center font-black text-xl mb-8 text-slate-900 dark:text-white">Helpful Add-Ons</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: 'Extra API Integration', price: '$499', desc: 'Connect an additional platform — accounting, payments, shipping, CRM and more.' },
                  { title: 'Data Migration', price: '$399', desc: 'We clean and move your spreadsheets or old-system data into the new software.' },
                  { title: 'Care & Maintenance Plan', price: '$249/month', desc: 'Hosting checks, security updates, backups and priority support after launch.' },
                ].map((addon, i) => (
                  <div key={i} className="flex flex-col p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        <Plus size={16} className="text-slate-400" />
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white">{addon.title}</div>
                    </div>
                    <div className="text-xs text-slate-500 font-medium mb-3 flex-grow">{addon.desc}</div>
                    <div className="font-black text-slate-900 dark:text-white text-lg">{addon.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section className="py-24 bg-gradient-to-br from-[#1C9FF0] to-[#010FFF] dark:bg-black text-white">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-black mb-12">Why Owners Choose DezignLoop for Custom Software</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <Settings className="text-white mb-6" size={32} />
                <h3 className="text-xl font-black mb-4">Built Around Your Process</h3>
                <p className="text-white font-medium">Your business does not have to change to fit the software — the software is built to fit your business.</p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <Code2 className="text-white mb-6" size={32} />
                <h3 className="text-xl font-black mb-4">You Own Everything</h3>
                <p className="text-white font-medium">Full source code, your data, your system. No lock-in, no per-seat fees for your own software, ever.</p>
              </div>
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                <Clock className="text-white mb-6" size={32} />
                <h3 className="text-xl font-black mb-4">Fixed Price, Weekly Proof</h3>
                <p className="text-white font-medium">A fixed quote before we start and a live demo every week — you watch your software take shape, step by step.</p>
              </div>
            </div>
          </div>
        </section>

        <TestimonialsSection />

        <section className="py-24 bg-slate-50 dark:bg-slate-900">
          <div className="container mx-auto px-4 max-w-3xl">
            <SectionHeader tag="Questions" title="Common Questions Answered" center={true} />
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 p-2">
                  <AccordionItem question={faq.question} answer={faq.answer} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="booking-form">
          <BookingSection />
        </section>

        <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-black mb-12 text-center text-slate-900 dark:text-white">Complete Your Digital Presence</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/services/custom-development" className="group block bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight size={20} />
                  </div>
                  <span className="font-bold text-lg text-slate-900 dark:text-white">Custom Development</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Software built around how your business actually works.</p>
              </Link>
              <Link href="/services/web-design" className="group block bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight size={20} />
                  </div>
                  <span className="font-bold text-lg text-slate-900 dark:text-white">Web Design</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">A public website that feeds your software.</p>
              </Link>
              <Link href="/services/mobile-app-development" className="group block bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight size={20} />
                  </div>
                  <span className="font-bold text-lg text-slate-900 dark:text-white">Mobile App Development</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Put your system in everyone’s pocket.</p>
              </Link>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}
