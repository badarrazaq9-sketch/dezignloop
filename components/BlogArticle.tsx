import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { blogImageForSlug } from '@/lib/blog-design';
import { BLOG_CARDS, BLOG_TAKEAWAYS } from '@/lib/blog-cards';
import { relatedForBlog } from '@/lib/internal-links';
import KeepReadingSlider from '@/components/KeepReadingSlider';
import BlogEnhancements from '@/components/BlogEnhancements';
import BlogPricingSlider from '@/components/BlogPricingSlider';
import BlogServicesSlider from '@/components/BlogServicesSlider';
import TestimonialsSection from '@/components/TestimonialsSection';
import BookingSection from '@/components/BookingForm';

/**
 * Shared blog article template pieces (2026-12-30 design update).
 * Every article renders <BlogArticleTop slug="..." /> above its body and
 * <BlogArticleEnd slug="..." /> below it. The site navbar/footer come from
 * app/blog/layout.tsx — articles must not add their own.
 * BlogArticleEnd guarantees the internal links on every post: related
 * services, three related guides, pricing, contact and the questionnaire.
 */

export function BlogArticleTop({ slug }: { slug: string }) {
  const image = blogImageForSlug(slug);
  const takeaways = BLOG_TAKEAWAYS[slug] ?? [];
  return (
    <div className="mx-auto mb-12 max-w-5xl">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm font-bold text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={16} aria-hidden />
        <Link href="/blog" className="hover:text-primary">Blog</Link>
        <ChevronRight size={16} aria-hidden />
        <span className="text-primary">{image.label}</span>
      </nav>

      <figure>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:shadow-black/40">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-slate-900 backdrop-blur">
            {image.label}
          </span>
        </div>
      </figure>

      {takeaways.length > 0 && (
        <aside className="mt-8 rounded-[2rem] border border-primary/25 bg-gradient-to-br from-sky-50 to-white p-7 dark:from-slate-900 dark:to-slate-900 md:p-9">
          <h2 className="mb-2 text-xl font-black tracking-tight text-slate-900 dark:text-white">
            Key takeaways
          </h2>
          <p className="mb-5 font-medium text-slate-500 dark:text-slate-400">
            The main points this guide covers:
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {takeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 font-semibold leading-snug text-slate-700 dark:text-slate-200">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href="#booking-form" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-black text-white shadow-lg shadow-sky-200 transition hover:opacity-90 dark:shadow-black/40">
          Get a quote <ArrowRight size={18} aria-hidden />
        </a>
        <Link href="/pricing" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-3.5 font-black text-slate-900 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-white">
          See pricing from $244
        </Link>
      </div>
      <BlogEnhancements />
    </div>
  );
}

export function BlogArticleEnd({ slug }: { slug: string }) {
  const related = relatedForBlog(slug);
  const relatedBlogs = related.blogs.slice(0, 9).map((link) => {
    const cardSlug = link.href.replace('/blog/', '');
    const card = BLOG_CARDS.find((c) => c.slug === cardSlug);
    return { ...link, slug: cardSlug, image: blogImageForSlug(cardSlug), description: card?.description ?? '' };
  });

  return (
    <>
      <div className="mx-auto mt-16 max-w-5xl">
        <BlogServicesSlider slug={slug} />
        <BlogPricingSlider slug={slug} />
      </div>
      {/* Full-bleed breakout: same width as homepage/other pages, not the
          narrow article column (Muzammil 2027-01-01). */}
      <div className="relative left-1/2 w-[100dvw] max-w-[100dvw] -translate-x-1/2 overflow-x-clip">
        <TestimonialsSection />
      </div>
      <div className="mx-auto max-w-5xl">
        {relatedBlogs.length > 0 && <KeepReadingSlider posts={relatedBlogs} />}
      </div>
      <div className="relative left-1/2 w-[100dvw] max-w-[100dvw] -translate-x-1/2 overflow-x-clip">
        <BookingSection />
      </div>
    </>
  );
}
