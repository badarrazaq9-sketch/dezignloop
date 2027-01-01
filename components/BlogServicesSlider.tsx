'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
const SERVICES = [
  ['Logo Design','Build a brand people remember','Professional logo designs that make your business look trustworthy, modern, and memorable from day one.','logo-design'],
  ['Custom Development','Tailored digital solutions','Custom web applications and software solutions built around your unique business goals.','custom-development'],
  ['3D Logo Design','Premium logos with depth & style','Modern 3D logo concepts designed to give your brand a premium and visually powerful identity.','ThreeDlogo'],
  ['Mascot Logo Design','Bold mascot branding that stands out','Creative mascot logos perfect for gaming, sports, esports, and modern digital brands.','mascot-logo'],
  ['Branding','Complete brand identity systems','From colors to typography and brand style guides, branding that builds trust and recognition.','branding'],
  ['Web Design','Professional websites that convert','Fast, modern, and mobile-friendly websites designed to turn visitors into paying customers.','web-design'],
  ['E-commerce Development','Online stores built to sell','Scalable e-commerce websites with smooth shopping experiences and high-converting product pages.','ecommerce-web-development'],
  ['Mobile App Development','Apps your customers love to use','Custom iOS and Android apps built for startups, businesses, and growing digital brands.','mobile-app-development'],
  ['SEO','Rank higher on Google','SEO strategies that increase your visibility, drive organic traffic, and grow long-term revenue.','search-engine-optimization-seo'],
  ['AI Chatbot Development','Answer customers and capture leads','A trained AI chat assistant that answers common questions and collects serious enquiries.','ai-chatbot-development'],
  ['AEO / GEO AI Search Visibility','Get found in AI search answers','Help AI search tools understand and cite your business.','answer-engine-optimization-aeo-geo'],
  ['Shopify CRO','Turn more store visitors into buyers','Product page, cart and mobile buying fixes in priority order.','shopify-conversion-rate-optimization'],
  ['Landing Page Design','Pages built to convert campaign clicks','Dedicated landing pages with one clear offer and one clear call to action.','landing-page-design'],
  ['Enterprise Software Development','Custom systems for growing teams','Custom software, SaaS, portals, dashboards and integrations, scoped for your requirements.','enterprise-software-development'],
  ['Custom CRM Development','A CRM around your sales process','Pipelines, contacts, tasks, dashboards and integrations built around how your team sells.','custom-crm-development'],
  ['Website Redesign','A modern site that wins enquiries','Redesigns that look current, load fast on mobile and protect your SEO.','website-redesign'],
];
function ordered(slug: string) {
  const key = /chatbot|ai-/.test(slug) ? 'ai-chatbot-development' : /seo|google/.test(slug) ? 'search-engine-optimization-seo' : /shopify|ecommerce|woocommerce/.test(slug) ? 'ecommerce-web-development' : /logo|brand/.test(slug) ? 'logo-design' : 'web-design';
  return [...SERVICES].sort((a,b) => (b[3]===key?1:0)-(a[3]===key?1:0));
}
export default function BlogServicesSlider({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d:number)=>ref.current?.scrollBy({left:d*320,behavior:'smooth'});
  return (
    <section aria-label="Our services" className="mt-14">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div><p className="mb-1 text-xs font-black uppercase tracking-[0.2em] text-primary">Services</p><h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Want this done for your business?</h2></div>
        <div className="flex items-center gap-2">
          <Link href="/services" className="mr-1 hidden font-black text-primary hover:underline sm:inline">See more</Link>
          <button type="button" aria-label="Previous services" onClick={()=>scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"><ChevronLeft size={20}/></button>
          <button type="button" aria-label="Next services" onClick={()=>scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"><ChevronRight size={20}/></button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ordered(slug).map(([title,tagline,desc,s])=>(
          <article key={s} className="w-[85%] shrink-0 snap-start rounded-[1.75rem] border border-slate-200 bg-white p-6 transition-shadow hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <p className="mb-2 text-[11px] font-black uppercase tracking-widest text-primary">{tagline}</p>
            <h3 className="mb-3 text-xl font-black text-slate-900 dark:text-white">{title}</h3>
            <p className="mb-5 min-h-[5.5rem] text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{desc}</p>
            <Link href={`/services/${s}`} className="inline-flex items-center gap-2 font-black text-primary hover:underline">Explore service <ArrowRight size={16}/></Link>
          </article>
        ))}
      </div>
      <Link href="/services" className="inline-flex items-center gap-2 font-black text-primary hover:underline">See more services <ArrowRight size={16}/></Link>
    </section>
  );
}
