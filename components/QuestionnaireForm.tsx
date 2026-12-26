// components/QuestionnaireForm.tsx
// ─────────────────────────────────────────────────────────────────────────
// DezignLoop project questionnaire — the real form (replaces the Oct 2026
// scaffold). Four steps, modeled on TechCore Studio's proven Website
// Workbook, adapted to DezignLoop's services and light theme.
//
// Field mapping to POST /api/questionnaire:
//   name, email, phone, service, budget, timePreference, business,
//   message (all extra answers, labeled one per line — the API folds
//   `message` into the service value so no answer is ever lost).
// ─────────────────────────────────────────────────────────────────────────
'use client';

import { useEffect, useState } from 'react';
import { collectSourceInfo } from '@/lib/source-tracking';

const SERVICES = [
  'Web Design',
  'Logo Design',
  'Branding',
  'E-commerce Store',
  'App Development',
  'Custom Software',
  'SEO',
  'AI Chatbot',
  'AEO/GEO AI Search Visibility',
  'Shopify CRO',
  'Landing Page Design',
  'Website Redesign',
  'Social Media Marketing',
  'PPC / Google Ads',
  'Something Else',
];

// Direct links: /questionnaire?service=<slug> preselects that service,
// so a client can be sent straight to the right questions.
const SERVICE_SLUGS: Record<string, string> = {
  'web-design': 'Web Design',
  'logo-design': 'Logo Design',
  branding: 'Branding',
  'ecommerce-store': 'E-commerce Store',
  'e-commerce-store': 'E-commerce Store',
  'app-development': 'App Development',
  'custom-software': 'Custom Software',
  seo: 'SEO',
  'ai-chatbot': 'AI Chatbot',
  'aeo-geo': 'AEO/GEO AI Search Visibility',
  'aeo-geo-ai-search-visibility': 'AEO/GEO AI Search Visibility',
  'shopify-cro': 'Shopify CRO',
  'landing-page-design': 'Landing Page Design',
  'website-redesign': 'Website Redesign',
  'social-media-marketing': 'Social Media Marketing',
  'ppc-google-ads': 'PPC / Google Ads',
  ppc: 'PPC / Google Ads',
  'google-ads': 'PPC / Google Ads',
  'something-else': 'Something Else',
};

// Asked for every service, whatever was selected above.
const HEAR_ABOUT_OPTIONS = [
  'Google',
  'ChatGPT / AI search',
  'Facebook',
  'Instagram',
  'LinkedIn',
  'Referred by someone',
  'Other',
];

type ServiceQuestionField =
  | 'svcQ1'
  | 'svcQ2'
  | 'svcQ3'
  | 'svcQ4'
  | 'svcQ5'
  | 'svcQ6';

interface ServiceQuestion {
  field: ServiceQuestionField;
  label: string;
  placeholder?: string;
  options?: string[];
  rows?: number;
}

// Per-service questions for the newer services. Budget and timeline are
// asked for everyone on the next step, and reference examples plus
// "how did you hear about us" are asked for everyone below these.
const SERVICE_QUESTIONS: Record<string, ServiceQuestion[]> = {
  'AI Chatbot': [
    {
      field: 'svcQ1',
      label: 'Where should the chatbot live?',
      options: ['My website', 'WhatsApp', 'Instagram / Facebook', 'More than one place', 'Not sure yet'],
    },
    {
      field: 'svcQ2',
      label: 'What should the chatbot do for you?',
      placeholder: 'e.g. Answer common questions, capture leads, take bookings, help customers choose a product...',
      rows: 3,
    },
    {
      field: 'svcQ3',
      label: 'Your current website and any chat tool you use now',
      placeholder: 'Website URL, and e.g. live chat, WhatsApp button, or nothing yet',
    },
    {
      field: 'svcQ4',
      label: 'Do you have FAQs or content the chatbot should answer from?',
      placeholder: 'e.g. A list of common questions, service pages, price list — or we need help with this',
      rows: 3,
    },
    {
      field: 'svcQ5',
      label: 'What is the main goal, and should it connect to anything?',
      placeholder: 'e.g. More leads, less time answering repeat questions; connect to email, calendar, CRM or shop...',
      rows: 3,
    },
  ],
  'AEO/GEO AI Search Visibility': [
    {
      field: 'svcQ1',
      label: 'Your current website URL',
      placeholder: 'https://yourwebsite.com',
    },
    {
      field: 'svcQ2',
      label: 'Which services and locations do you want to be found for?',
      placeholder: 'e.g. Web design for dentists in Texas; emergency plumber in London...',
      rows: 3,
    },
    {
      field: 'svcQ3',
      label: 'What would customers ask ChatGPT or Google AI to find you?',
      placeholder: 'e.g. "Best web designer near me", "who can build a Shopify store for..."',
      rows: 3,
    },
    {
      field: 'svcQ4',
      label: 'Competitors who already show up in AI answers or search',
      placeholder: 'Names or website URLs of competitors you see recommended...',
      rows: 3,
    },
    {
      field: 'svcQ5',
      label: 'What SEO or content do you have in place already?',
      placeholder: 'e.g. Blog posts, Google Business Profile, reviews, an SEO tool — or starting from zero',
      rows: 3,
    },
  ],
  'Shopify CRO': [
    {
      field: 'svcQ1',
      label: 'Your Shopify store URL',
      placeholder: 'https://yourstore.com',
    },
    {
      field: 'svcQ2',
      label: 'What is the biggest problem right now?',
      placeholder: 'e.g. Visitors but few sales, carts abandoned at checkout, low average order value...',
      rows: 3,
    },
    {
      field: 'svcQ3',
      label: 'Roughly how much traffic and how many orders per month? (optional)',
      placeholder: 'e.g. About 5,000 visitors and 60 orders a month — a rough idea is fine',
    },
    {
      field: 'svcQ4',
      label: 'Which tools do you already use?',
      placeholder: 'e.g. Google Analytics, heatmaps, email marketing, reviews app — or none yet',
    },
    {
      field: 'svcQ5',
      label: 'What have you tried so far, and what is the goal?',
      placeholder: 'e.g. Changed the theme, ran discounts; goal is more completed checkouts...',
      rows: 3,
    },
  ],
  'Landing Page Design': [
    {
      field: 'svcQ1',
      label: 'What will the landing page promote?',
      placeholder: 'e.g. A service, product, offer, event or lead magnet...',
      rows: 3,
    },
    {
      field: 'svcQ2',
      label: 'Do you have a current page for this? Paste the link if so',
      placeholder: 'Current landing page or website URL, or "starting fresh"',
    },
    {
      field: 'svcQ3',
      label: 'Where will visitors come from?',
      options: ['Google Ads', 'Facebook / Instagram ads', 'Social media posts', 'Email', 'Not sure yet'],
    },
    {
      field: 'svcQ4',
      label: 'What is the one action visitors should take?',
      options: ['Call us', 'Book a call', 'Fill a form', 'Buy now', 'Something else'],
    },
    {
      field: 'svcQ5',
      label: 'Do you have copy, images and branding ready?',
      placeholder: 'e.g. Logo and photos ready, need help with the words — or everything needs creating',
      rows: 3,
    },
  ],
  'Website Redesign': [
    {
      field: 'svcQ1',
      label: 'Your current website URL',
      placeholder: 'https://yourwebsite.com',
    },
    {
      field: 'svcQ2',
      label: 'What is not working with the current website?',
      placeholder: 'e.g. Looks dated, slow on phones, visitors do not contact us, hard to update...',
      rows: 3,
    },
    {
      field: 'svcQ3',
      label: 'What should we keep, and what should change?',
      placeholder: 'e.g. Keep the logo and blog, change the layout, colors and service pages...',
      rows: 3,
    },
    {
      field: 'svcQ4',
      label: 'Which pages and features does the new site need?',
      placeholder: 'e.g. Home, Services, Booking, Shop, Blog, Contact...',
      rows: 3,
    },
    {
      field: 'svcQ5',
      label: 'What is the main goal of the redesign?',
      placeholder: 'e.g. More enquiries, more online sales, look more professional...',
      rows: 3,
    },
  ],
  'Social Media Marketing': [
    {
      field: 'svcQ1',
      label: 'Which platforms, and links to your profiles if you have them',
      placeholder: 'e.g. Instagram and Facebook — paste your profile links, or "not set up yet"',
      rows: 3,
    },
    {
      field: 'svcQ2',
      label: 'How is your social media handled right now?',
      placeholder: 'e.g. I post myself now and then, a staff member posts weekly, or nothing is happening',
      rows: 3,
    },
    {
      field: 'svcQ3',
      label: 'Organic posts, paid ads, or both?',
      options: ['Organic posts', 'Paid ads', 'Both', 'Not sure yet'],
    },
    {
      field: 'svcQ4',
      label: 'What is the main goal?',
      placeholder: 'e.g. More enquiries, more sales, more followers in our area...',
      rows: 3,
    },
    {
      field: 'svcQ5',
      label: 'Do you have photos or videos we can use, or should we create content?',
      placeholder: 'e.g. We have product photos; we need posts and captions created for us...',
      rows: 3,
    },
  ],
  'PPC / Google Ads': [
    {
      field: 'svcQ1',
      label: 'Your website or landing page URL',
      placeholder: 'https://yourwebsite.com',
    },
    {
      field: 'svcQ2',
      label: 'What do you want to advertise, and where?',
      placeholder: 'e.g. Emergency plumbing in Manchester; online course, sold across the USA...',
      rows: 3,
    },
    {
      field: 'svcQ3',
      label: 'Have you run Google Ads before?',
      options: ['Yes, currently running', 'Yes, in the past', 'No, first time', 'Not sure'],
    },
    {
      field: 'svcQ4',
      label: 'Rough monthly ad budget you have in mind (optional)',
      placeholder: 'e.g. Around $500 a month, or not sure yet — we will advise honestly',
    },
    {
      field: 'svcQ5',
      label: 'What is the main goal of the ads?',
      options: ['Phone calls', 'Form enquiries', 'Online sales', 'Bookings', 'Something else'],
    },
  ],
};

// Services whose questions are the shared website set below (purpose,
// existing website, colors, competitors, payment, pages). Logo Design,
// Branding and App Development get their own question blocks instead.
const WEBSITE_SERVICES = [
  'Web Design',
  'E-commerce Store',
  'Custom Software',
  'SEO',
];

const LOGO_STYLES = ['Modern', 'Minimalist', 'Bold', 'Playful', 'Luxury'];
const LOGO_USAGES = ['Website', 'Print', 'Social media', 'Packaging', 'All of the above'];
const APP_PLATFORMS = ['iOS', 'Android', 'Both'];
const APP_DESIGNS = ['I already have designs', 'I need design too'];

const INDUSTRIES = [
  'Technology & Software',
  'Healthcare & Medical',
  'Finance & Banking',
  'Retail & E-commerce',
  'Education & Training',
  'Real Estate',
  'Hospitality & Tourism',
  'Restaurant & Food',
  'Fitness & Wellness',
  'Fashion & Beauty',
  'Construction & Trades',
  'Consulting & Coaching',
  'Non-Profit',
  'Other',
];

const LOGO_OPTIONS = ['Yes, I have one', 'No, I need one', 'Not sure yet'];

const BUDGETS = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  'Over $10,000',
  'Not sure yet',
];

const TIMELINES = [
  'As soon as possible',
  'Within 1 month',
  '1 – 3 months',
  'Just researching',
];

const STEP_TITLES = [
  'Your details',
  'Your business & project',
  'Budget, timeline & setup',
  'Anything else?',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  industry: string;
  businessName: string;
  service: string;
  logo: string;
  slogan: string;
  purpose: string;
  hasWebsite: string;
  existingWebsiteUrl: string;
  colorPreferences: string;
  competitors: string;
  paymentIntegration: string;
  specificRequirements: string;
  contentPages: string;
  budget: string;
  timeline: string;
  hasDomain: string;
  domainProvider: string;
  domainUsername: string;
  hasHosting: string;
  hostingProvider: string;
  hostingUsername: string;
  notes: string;
  // Per-service answers (only the active service's fields are submitted).
  logoStyle: string;
  logoUsage: string;
  brandStory: string;
  targetAudience: string;
  brandAssets: string;
  appPlatform: string;
  appFeatures: string;
  appDesign: string;
  // Common to every service.
  hearAbout: string;
  hearAboutDetail: string;
  referenceExamples: string;
  // Generic slots for the per-service questions in SERVICE_QUESTIONS;
  // only the active service's answers are submitted, with its labels.
  svcQ1: string;
  svcQ2: string;
  svcQ3: string;
  svcQ4: string;
  svcQ5: string;
  svcQ6: string;
}

const INITIAL: FormState = {
  name: '',
  email: '',
  phone: '',
  industry: '',
  businessName: '',
  service: '',
  logo: '',
  slogan: '',
  purpose: '',
  hasWebsite: '',
  existingWebsiteUrl: '',
  colorPreferences: '',
  competitors: '',
  paymentIntegration: '',
  specificRequirements: '',
  contentPages: '',
  budget: '',
  timeline: '',
  hasDomain: '',
  domainProvider: '',
  domainUsername: '',
  hasHosting: '',
  hostingProvider: '',
  hostingUsername: '',
  notes: '',
  logoStyle: '',
  logoUsage: '',
  brandStory: '',
  targetAudience: '',
  brandAssets: '',
  appPlatform: '',
  appFeatures: '',
  appDesign: '',
  hearAbout: '',
  hearAboutDetail: '',
  referenceExamples: '',
  svcQ1: '',
  svcQ2: '',
  svcQ3: '',
  svcQ4: '',
  svcQ5: '',
  svcQ6: '',
};

const inputClass =
  'w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition';

const labelClass = 'block text-sm font-medium text-gray-700 mb-2';

function ChoiceRow({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`px-4 py-2.5 rounded-lg border-2 text-sm font-semibold transition ${
            value === opt
              ? 'border-primary bg-primary text-white'
              : 'border-gray-300 bg-white text-gray-700 hover:border-primary'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export default function QuestionnaireForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // The "Send my answers" button appears in the exact spot the step-3
  // "Continue" button just occupied, so a double-click / double-tap on
  // Continue can land on Send and submit step 4 with empty notes before
  // the user ever sees the notes box (observed in the 2026-11-23 live
  // test). Keep Send disarmed briefly after arriving on the last step.
  const [submitArmed, setSubmitArmed] = useState(false);

  // Preselect the service from a direct link, e.g.
  // /questionnaire?service=ai-chatbot. Read from the URL on mount so
  // the page needs no Suspense boundary for search params.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search)
      .get('service')
      ?.trim()
      .toLowerCase();
    const preselected = slug ? SERVICE_SLUGS[slug] : undefined;
    if (preselected) {
      setForm((prev) =>
        prev.service ? prev : { ...prev, service: preselected }
      );
    }
  }, []);

  useEffect(() => {
    if (step === STEP_TITLES.length - 1) {
      setSubmitArmed(false);
      const t = setTimeout(() => setSubmitArmed(true), 800);
      return () => clearTimeout(t);
    }
    setSubmitArmed(false);
  }, [step]);

  const set =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const setValue = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const stepValid = (): boolean => {
    if (step === 0) {
      return (
        form.name.trim().length > 1 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      );
    }
    if (step === 1) return form.service !== '';
    if (step === 2) return form.budget !== '' && form.timeline !== '';
    return true;
  };

  const handleNext = () => {
    if (!stepValid()) {
      setError(
        step === 0
          ? 'Please add your name and a valid email so we can reply.'
          : 'Please complete this step before continuing.'
      );
      return;
    }
    setError(null);
    setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Ignore a submit that lands within the arming window after step 4
    // appears (double-click carry-over from Continue) — the button is
    // also disabled then, this is the second line of defence.
    if (!submitArmed) return;
    setError(null);
    setIsSubmitting(true);

    // Only the active service's questions are submitted, so answers
    // from a previously selected service never leak into the message.
    const serviceLines = (): Array<[string, string]> => {
      const existingWebsite: [string, string] = [
        'Existing website',
        form.hasWebsite === 'yes'
          ? form.existingWebsiteUrl.trim() || 'Yes'
          : form.hasWebsite === 'no'
            ? 'No'
            : '',
      ];
      switch (form.service) {
        case 'Logo Design':
          return [
            ['Logo style', form.logoStyle],
            ['Logo usage', form.logoUsage],
            ['Color preferences', form.colorPreferences],
            ['Logos you like / competitors', form.competitors],
            ['Specific requirements', form.specificRequirements],
          ];
        case 'Branding':
          return [
            ['Brand story', form.brandStory],
            ['Target audience', form.targetAudience],
            ['Existing brand assets', form.brandAssets],
            ['Color preferences', form.colorPreferences],
            ['Brands admired / competitors', form.competitors],
            ['Specific requirements', form.specificRequirements],
          ];
        case 'App Development':
          return [
            ['Platform', form.appPlatform],
            ['Features needed', form.appFeatures],
            existingWebsite,
            ['App design', form.appDesign],
            ['Specific requirements', form.specificRequirements],
          ];
        case 'Something Else':
          return [
            ['What they need', form.purpose],
            ['Specific requirements', form.specificRequirements],
          ];
        case 'AI Chatbot':
        case 'AEO/GEO AI Search Visibility':
        case 'Shopify CRO':
        case 'Landing Page Design':
        case 'Website Redesign':
        case 'Social Media Marketing':
        case 'PPC / Google Ads':
          return (SERVICE_QUESTIONS[form.service] ?? []).map(
            (q): [string, string] => [q.label, form[q.field]]
          );
        default:
          // Website services: the shared website question set.
          return [
            ['Logo', form.logo],
            ['Slogan', form.slogan],
            ['Purpose of the website', form.purpose],
            existingWebsite,
            ['Color preferences', form.colorPreferences],
            ['Competitors / sites you like', form.competitors],
            ['Payment integration', form.paymentIntegration],
            ['Specific requirements', form.specificRequirements],
            ['Content pages', form.contentPages],
          ];
      }
    };

    const lines: Array<[string, string]> = [
      ['Industry', form.industry],
      ['Business name', form.businessName],
      [
        'How they heard about us',
        form.hearAbout
          ? form.hearAboutDetail.trim()
            ? `${form.hearAbout} — ${form.hearAboutDetail.trim()}`
            : form.hearAbout
          : '',
      ],
      ['Reference websites / examples they like', form.referenceExamples],
      ...serviceLines(),
      [
        'Domain',
        form.hasDomain === 'yes'
          ? `Yes — ${form.domainProvider.trim()}${form.domainUsername.trim() ? ` (${form.domainUsername.trim()})` : ''}`.trim()
          : form.hasDomain === 'no'
            ? 'No'
            : '',
      ],
      [
        'Hosting',
        form.hasHosting === 'yes'
          ? `Yes — ${form.hostingProvider.trim()}${form.hostingUsername.trim() ? ` (${form.hostingUsername.trim()})` : ''}`.trim()
          : form.hasHosting === 'no'
            ? 'No'
            : '',
      ],
      ['Anything else', form.notes],
    ];
    const message = lines
      .filter(([, v]) => v.trim() !== '')
      .map(([k, v]) => `${k}: ${v.trim()}`)
      .join('\n');

    try {
      const res = await fetch('/api/questionnaire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          business: form.businessName.trim() || undefined,
          service: form.service,
          budget: form.budget,
          timePreference: form.timeline,
          message: message || undefined,
          company_website: honeypot,
          // Source tracking: UTM params + referrer + landing page, read
          // at submit time (document.referrer is only available here).
          ...collectSourceInfo(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setSubmitted(true);
      } else {
        setError(
          data?.message ||
            'Something went wrong. Please try again or email support@dezignloop.com.'
        );
      }
    } catch {
      setError(
        'Connection error. Please check your internet and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-10 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Thanks, {form.name.split(' ')[0] || 'friend'}!
        </h2>
        <p className="text-gray-600">
          Your answers are in. Our team will review them and reach out shortly
          with next steps and a straight price.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
      {/* Progress */}
      <div className="px-8 pt-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold text-gray-900">
            Step {step + 1} of {STEP_TITLES.length}: {STEP_TITLES[step]}
          </p>
          <p className="text-sm text-gray-500">
            {Math.round(((step + 1) / STEP_TITLES.length) * 100)}%
          </p>
        </div>
        <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary-dark transition-all duration-300"
            style={{
              width: `${((step + 1) / STEP_TITLES.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <input type="text" name="company_website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {step === 0 && (
          <>
            <div>
              <label className={labelClass}>Full name *</label>
              <input
                type="text"
                value={form.name}
                onChange={set('name')}
                className={inputClass}
                placeholder="Jane Smith"
                required
              />
            </div>
            <div>
              <label className={labelClass}>Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                className={inputClass}
                placeholder="jane@mybusiness.com"
                required
              />
            </div>
            <div>
              <label className={labelClass}>Phone (optional)</label>
              <input
                type="tel"
                value={form.phone}
                onChange={set('phone')}
                className={inputClass}
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div>
              <label className={labelClass}>Industry</label>
              <select
                value={form.industry}
                onChange={set('industry')}
                className={inputClass}
              >
                <option value="">Select your industry...</option>
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <label className={labelClass}>Business name</label>
              <input
                type="text"
                value={form.businessName}
                onChange={set('businessName')}
                className={inputClass}
                placeholder="Your business or brand name"
              />
            </div>
            <div>
              <label className={labelClass}>What do you need? *</label>
              <select
                value={form.service}
                onChange={set('service')}
                className={inputClass}
                required
              >
                <option value="">Select a service...</option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            {/* Per-service questions: the website services share the
                block below; logo, branding and app work get their own
                questions; "Something Else" gets a short generic set. */}
            {WEBSITE_SERVICES.includes(form.service) && (
              <>
            <div>
              <label className={labelClass}>Do you have a logo?</label>
              <ChoiceRow
                value={form.logo}
                onChange={setValue('logo')}
                options={LOGO_OPTIONS}
              />
              {form.logo === 'Yes, I have one' && (
                <p className="mt-2 text-sm text-gray-500">
                  You can send it to us by reply email after submitting —
                  no upload needed here.
                </p>
              )}
            </div>
            <div>
              <label className={labelClass}>Business slogan (optional)</label>
              <input
                type="text"
                value={form.slogan}
                onChange={set('slogan')}
                className={inputClass}
                placeholder="Your tagline or slogan"
              />
            </div>
            <div>
              <label className={labelClass}>
                What is the main purpose of the website?
              </label>
              <textarea
                value={form.purpose}
                onChange={set('purpose')}
                className={inputClass}
                rows={3}
                placeholder="Generate leads, sell products, showcase a portfolio..."
              />
            </div>
            <div>
              <label className={labelClass}>
                Do you already have a website?
              </label>
              <ChoiceRow
                value={form.hasWebsite}
                onChange={setValue('hasWebsite')}
                options={['yes', 'no']}
              />
              {form.hasWebsite === 'yes' && (
                <input
                  type="text"
                  value={form.existingWebsiteUrl}
                  onChange={set('existingWebsiteUrl')}
                  className={`${inputClass} mt-3`}
                  placeholder="Your current website URL"
                />
              )}
            </div>
            <div>
              <label className={labelClass}>Any color preferences?</label>
              <input
                type="text"
                value={form.colorPreferences}
                onChange={set('colorPreferences')}
                className={inputClass}
                placeholder="e.g. Blue & white, dark theme, warm earth tones..."
              />
            </div>
            <div>
              <label className={labelClass}>
                Top 3 competitors or websites you like
              </label>
              <textarea
                value={form.competitors}
                onChange={set('competitors')}
                className={inputClass}
                rows={3}
                placeholder="Paste URLs of websites you like or compete with..."
              />
            </div>
            <div>
              <label className={labelClass}>
                Any payment integration needed?
              </label>
              <input
                type="text"
                value={form.paymentIntegration}
                onChange={set('paymentIntegration')}
                className={inputClass}
                placeholder="e.g. Stripe, PayPal, Square, or none..."
              />
            </div>
            <div>
              <label className={labelClass}>
                Specific requirements or preferences
              </label>
              <textarea
                value={form.specificRequirements}
                onChange={set('specificRequirements')}
                className={inputClass}
                rows={3}
                placeholder="Any special features, integrations, or requirements..."
              />
            </div>
            <div>
              <label className={labelClass}>Content pages you will need</label>
              <textarea
                value={form.contentPages}
                onChange={set('contentPages')}
                className={inputClass}
                rows={3}
                placeholder="e.g. Home, About Us, Services, Portfolio, Contact, FAQs..."
              />
            </div>
              </>
            )}

            {form.service === 'Logo Design' && (
              <>
                <div>
                  <label className={labelClass}>What style should the logo be?</label>
                  <ChoiceRow
                    value={form.logoStyle}
                    onChange={setValue('logoStyle')}
                    options={LOGO_STYLES}
                  />
                </div>
                <div>
                  <label className={labelClass}>Where will the logo be used?</label>
                  <ChoiceRow
                    value={form.logoUsage}
                    onChange={setValue('logoUsage')}
                    options={LOGO_USAGES}
                  />
                </div>
                <div>
                  <label className={labelClass}>Any color preferences?</label>
                  <input
                    type="text"
                    value={form.colorPreferences}
                    onChange={set('colorPreferences')}
                    className={inputClass}
                    placeholder="e.g. Blue & white, dark theme, warm earth tones..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Logos you like, or competitors&apos; logos
                  </label>
                  <textarea
                    value={form.competitors}
                    onChange={set('competitors')}
                    className={inputClass}
                    rows={3}
                    placeholder="Paste links or names of logos you like..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Specific requirements or preferences
                  </label>
                  <textarea
                    value={form.specificRequirements}
                    onChange={set('specificRequirements')}
                    className={inputClass}
                    rows={3}
                    placeholder="Anything the logo must include or avoid..."
                  />
                </div>
              </>
            )}

            {form.service === 'Branding' && (
              <>
                <div>
                  <label className={labelClass}>
                    What is your brand story?
                  </label>
                  <textarea
                    value={form.brandStory}
                    onChange={set('brandStory')}
                    className={inputClass}
                    rows={3}
                    placeholder="What does your brand stand for? What makes it different..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Who is your target audience?
                  </label>
                  <textarea
                    value={form.targetAudience}
                    onChange={set('targetAudience')}
                    className={inputClass}
                    rows={3}
                    placeholder="Who are your customers — age, interests, where they are..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Do you already have brand assets?
                  </label>
                  <input
                    type="text"
                    value={form.brandAssets}
                    onChange={set('brandAssets')}
                    className={inputClass}
                    placeholder="e.g. A logo, brand colors, fonts — or nothing yet"
                  />
                </div>
                <div>
                  <label className={labelClass}>Any color preferences?</label>
                  <input
                    type="text"
                    value={form.colorPreferences}
                    onChange={set('colorPreferences')}
                    className={inputClass}
                    placeholder="e.g. Blue & white, dark theme, warm earth tones..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Brands you admire, or competitors
                  </label>
                  <textarea
                    value={form.competitors}
                    onChange={set('competitors')}
                    className={inputClass}
                    rows={3}
                    placeholder="Brands whose look and feel you like..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Specific requirements or preferences
                  </label>
                  <textarea
                    value={form.specificRequirements}
                    onChange={set('specificRequirements')}
                    className={inputClass}
                    rows={3}
                    placeholder="What the branding must cover — logo, colors, guidelines..."
                  />
                </div>
              </>
            )}

            {form.service === 'App Development' && (
              <>
                <div>
                  <label className={labelClass}>Which platform?</label>
                  <ChoiceRow
                    value={form.appPlatform}
                    onChange={setValue('appPlatform')}
                    options={APP_PLATFORMS}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    What should the app do? (must-have features)
                  </label>
                  <textarea
                    value={form.appFeatures}
                    onChange={set('appFeatures')}
                    className={inputClass}
                    rows={3}
                    placeholder="e.g. User accounts, bookings, payments, push notifications..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Do you already have an app or website?
                  </label>
                  <ChoiceRow
                    value={form.hasWebsite}
                    onChange={setValue('hasWebsite')}
                    options={['yes', 'no']}
                  />
                  {form.hasWebsite === 'yes' && (
                    <input
                      type="text"
                      value={form.existingWebsiteUrl}
                      onChange={set('existingWebsiteUrl')}
                      className={`${inputClass} mt-3`}
                      placeholder="Your current app or website URL"
                    />
                  )}
                </div>
                <div>
                  <label className={labelClass}>Do you have app designs?</label>
                  <ChoiceRow
                    value={form.appDesign}
                    onChange={setValue('appDesign')}
                    options={APP_DESIGNS}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Specific requirements or preferences
                  </label>
                  <textarea
                    value={form.specificRequirements}
                    onChange={set('specificRequirements')}
                    className={inputClass}
                    rows={3}
                    placeholder="Any special features, integrations, or requirements..."
                  />
                </div>
              </>
            )}

            {form.service === 'Something Else' && (
              <>
                <div>
                  <label className={labelClass}>What do you need?</label>
                  <textarea
                    value={form.purpose}
                    onChange={set('purpose')}
                    className={inputClass}
                    rows={3}
                    placeholder="Tell us what you are looking for..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Specific requirements or preferences
                  </label>
                  <textarea
                    value={form.specificRequirements}
                    onChange={set('specificRequirements')}
                    className={inputClass}
                    rows={3}
                    placeholder="Any special features, integrations, or requirements..."
                  />
                </div>
              </>
            )}

            {SERVICE_QUESTIONS[form.service] && (
              <>
                {SERVICE_QUESTIONS[form.service].map((q) => (
                  <div key={q.field}>
                    <label className={labelClass}>{q.label}</label>
                    {q.options ? (
                      <ChoiceRow
                        value={form[q.field]}
                        onChange={setValue(q.field)}
                        options={q.options}
                      />
                    ) : q.rows ? (
                      <textarea
                        value={form[q.field]}
                        onChange={set(q.field)}
                        className={inputClass}
                        rows={q.rows}
                        placeholder={q.placeholder}
                      />
                    ) : (
                      <input
                        type="text"
                        value={form[q.field]}
                        onChange={set(q.field)}
                        className={inputClass}
                        placeholder={q.placeholder}
                      />
                    )}
                  </div>
                ))}
              </>
            )}

            {form.service !== '' && (
              <>
                <div>
                  <label className={labelClass}>
                    Reference websites or examples you like (optional)
                  </label>
                  <textarea
                    value={form.referenceExamples}
                    onChange={set('referenceExamples')}
                    className={inputClass}
                    rows={3}
                    placeholder="Paste links to websites, pages, ads or examples you like, and tell us what you like about them..."
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    How did you hear about us?
                  </label>
                  <ChoiceRow
                    value={form.hearAbout}
                    onChange={setValue('hearAbout')}
                    options={HEAR_ABOUT_OPTIONS}
                  />
                  {(form.hearAbout === 'Referred by someone' ||
                    form.hearAbout === 'Other') && (
                    <input
                      type="text"
                      value={form.hearAboutDetail}
                      onChange={set('hearAboutDetail')}
                      className={`${inputClass} mt-3`}
                      placeholder={
                        form.hearAbout === 'Referred by someone'
                          ? 'Who referred you? Their name helps us thank them'
                          : 'Tell us where you found us'
                      }
                    />
                  )}
                </div>
              </>
            )}

            {form.service === '' && (
              <p className="text-sm text-gray-500">
                Select a service above and the questions for that service
                will appear here.
              </p>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <label className={labelClass}>Budget range *</label>
              <select
                value={form.budget}
                onChange={set('budget')}
                className={inputClass}
                required
              >
                <option value="">Select a budget...</option>
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>When do you want to start? *</label>
              <select
                value={form.timeline}
                onChange={set('timeline')}
                className={inputClass}
                required
              >
                <option value="">Select a timeline...</option>
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Do you have a domain?</label>
              <ChoiceRow
                value={form.hasDomain}
                onChange={setValue('hasDomain')}
                options={['yes', 'no']}
              />
              {form.hasDomain === 'yes' && (
                <div className="grid sm:grid-cols-2 gap-3 mt-3">
                  <input
                    type="text"
                    value={form.domainProvider}
                    onChange={set('domainProvider')}
                    className={inputClass}
                    placeholder="Domain provider"
                  />
                  <input
                    type="text"
                    value={form.domainUsername}
                    onChange={set('domainUsername')}
                    className={inputClass}
                    placeholder="Domain username"
                  />
                </div>
              )}
            </div>
            <div>
              <label className={labelClass}>Do you have hosting?</label>
              <ChoiceRow
                value={form.hasHosting}
                onChange={setValue('hasHosting')}
                options={['yes', 'no']}
              />
              {form.hasHosting === 'yes' && (
                <div className="grid sm:grid-cols-2 gap-3 mt-3">
                  <input
                    type="text"
                    value={form.hostingProvider}
                    onChange={set('hostingProvider')}
                    className={inputClass}
                    placeholder="Hosting provider"
                  />
                  <input
                    type="text"
                    value={form.hostingUsername}
                    onChange={set('hostingUsername')}
                    className={inputClass}
                    placeholder="Hosting username"
                  />
                </div>
              )}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label className={labelClass}>
                Anything else we should know? (optional)
              </label>
              <textarea
                value={form.notes}
                onChange={set('notes')}
                className={inputClass}
                rows={5}
                placeholder="Links to sites you like, deadlines, questions — anything that helps us give you a straight answer."
              />
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 space-y-1">
              <p>
                <strong>Name:</strong> {form.name}
              </p>
              <p>
                <strong>Email:</strong> {form.email}
              </p>
              {form.businessName && (
                <p>
                  <strong>Business:</strong> {form.businessName}
                </p>
              )}
              <p>
                <strong>Service:</strong> {form.service}
              </p>
              <p>
                <strong>Budget:</strong> {form.budget}
              </p>
              <p>
                <strong>Timeline:</strong> {form.timeline}
              </p>
            </div>
          </>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            className="px-5 py-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Back
          </button>

          {step < STEP_TITLES.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-semibold hover:opacity-90 transition"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting || !submitArmed}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-semibold hover:opacity-90 transition disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                'Send my answers'
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
