import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  CONTACT_LINK,
  PRICING_LINK,
  type InternalLink,
} from '@/lib/internal-links';

type Props = {
  services?: InternalLink[];
  blogs?: InternalLink[];
  stories?: InternalLink[];
  questionnaire?: InternalLink;
  /** inline = inside an article column; section = full-width page block */
  variant?: 'inline' | 'section';
  showPricing?: boolean;
  showContact?: boolean;
};

function LinkList({ heading, links }: { heading: string; links: InternalLink[] }) {
  if (links.length === 0) return null;
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
        {heading}
      </div>
      <ul className="space-y-2">
        {links.map((link) => (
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
    </div>
  );
}

export default function RelatedLinks({
  services = [],
  blogs = [],
  stories = [],
  questionnaire,
  variant = 'section',
  showPricing = true,
  showContact = true,
}: Props) {
  const card = (
    <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
      <div className={`grid grid-cols-1 gap-8 ${stories.length > 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        <LinkList heading="Related services" links={services} />
        <LinkList heading="Keep reading" links={blogs} />
        <LinkList heading="Client stories" links={stories} />
      </div>
      {(showPricing || showContact || questionnaire) && (
        <p className="mt-6 text-slate-500 dark:text-slate-400 font-medium">
          {showPricing && (
            <Link href={PRICING_LINK.href} className="text-primary font-bold hover:underline">
              {PRICING_LINK.label}
            </Link>
          )}
          {showPricing && showContact && ' or '}
          {showContact && (
            <Link href={CONTACT_LINK.href} className="text-primary font-bold hover:underline">
              {CONTACT_LINK.label}
            </Link>
          )}
          {questionnaire && (showPricing || showContact) && ' or '}
          {questionnaire && (
            <Link href={questionnaire.href} className="text-primary font-bold hover:underline">
              {questionnaire.label}
            </Link>
          )}
          .
        </p>
      )}
    </div>
  );

  if (variant === 'inline') {
    return <div className="mt-12">{card}</div>;
  }
  return (
    <section className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">{card}</div>
      </div>
    </section>
  );
}
