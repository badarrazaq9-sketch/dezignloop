import Link from 'next/link';
import { ArrowRight, Building2, Store } from 'lucide-react';

const smallBusinessLinks = [
  { href: '/services/web-design', label: 'Websites' },
  { href: '/services/logo-design', label: 'Logos' },
  { href: '/services/branding', label: 'Branding' },
  { href: '/services/ecommerce-web-development', label: 'Online stores' },
];

const enterpriseLinks = [
  { href: '/services/enterprise-software-development', label: 'Enterprise software development' },
  { href: '/services/custom-crm-development', label: 'Custom CRM development' },
  { href: '/services/custom-development', label: 'Custom development' },
  { href: '/services/mobile-app-development', label: 'Mobile apps' },
];

export default function TwoLanesSection() {
  return (
    <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">
            Two ways to work with us
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-5">
            Websites, brands and digital systems for small businesses, growing companies and enterprise teams.
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Launch fast with a fixed-price website or build a custom platform with a dedicated product team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <article className="bg-white dark:bg-slate-950 rounded-3xl p-8 md:p-10 shadow-sm border border-slate-200/70 dark:border-slate-800 flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
              <Store size={28} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
              For Small Businesses
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Websites, logos, branding and online stores in clear fixed packages, so you know what is included
              before we start and can launch without a long custom build.
            </p>
            <ul className="space-y-3 mb-10">
              {smallBusinessLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-white hover:text-primary transition-colors"
                  >
                    {link.label} <ArrowRight size={16} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/pricing"
              className="mt-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-[#1C9FF0] to-[#010FFF] text-white font-black hover:scale-[1.02] transition-transform"
            >
              See packages
            </Link>
          </article>

          <article className="bg-slate-900 dark:bg-slate-950 rounded-3xl p-8 md:p-10 shadow-sm border border-slate-800 flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6">
              <Building2 size={28} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white mb-4">
              For Growing and Enterprise Teams
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Custom software, CRM and ERP systems, SaaS products, customer portals, dashboards and integrations,
              scoped properly and quoted for your exact requirements.
            </p>
            <ul className="space-y-3 mb-10">
              {enterpriseLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 font-bold text-white hover:text-primary transition-colors"
                  >
                    {link.label} <ArrowRight size={16} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-slate-900 font-black hover:scale-[1.02] transition-transform"
            >
              Book a discovery call
            </Link>
            <p className="text-sm text-slate-400 mt-4 text-center">
              Custom quote after discovery. No fixed starter package.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
