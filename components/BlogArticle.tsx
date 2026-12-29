import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { blogImageForSlug } from '@/lib/blog-design';
import { BLOG_CARDS, BLOG_TAKEAWAYS } from '@/lib/blog-cards';
import { relatedForBlog } from '@/lib/internal-links';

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
    <div className="mx-auto mb-12 max-w-4xl">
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
        <figcaption className="mt-3 text-right text-xs font-medium text-slate-400 dark:text-slate-500">
          Photo:{' '}
          <a href={image.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary">
            {image.credit} via Pexels
          </a>
        </figcaption>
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
    </div>
  );
}

export function BlogArticleEnd({ slug }: { slug: string }) {
  const related = relatedForBlog(slug);
  const relatedBlogs = related.blogs.slice(0, 3).map((link) => {
    const cardSlug = link.href.replace('/blog/', '');
    const card = BLOG_CARDS.find((c) => c.slug === cardSlug);
    return { ...link, slug: cardSlug, image: blogImageForSlug(cardSlug), description: card?.description ?? '' };
  });

  return (
    <div className="mx-auto mt-16 max-w-4xl">
      {/* Related services */}
      <section aria-label="Related DezignLoop services" className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900 md:p-9">
        <h2 className="mb-2 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          Related services
        </h2>
        <p className="mb-6 font-medium text-slate-500 dark:text-slate-400">
          Want this done for your business instead of doing it yourself?
        </p>
        <ul className="flex flex-wrap gap-3">
          {related.services.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-black text-slate-900 transition-colors hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {link.label} <ArrowRight size={16} aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-black text-slate-900 transition-colors hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              All services <ArrowRight size={16} aria-hidden />
            </Link>
          </li>
        </ul>
      </section>

      {/* Related guides */}
      {relatedBlogs.length > 0 && (
        <section aria-label="Related guides" className="mt-14">
          <h2 className="mb-6 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Keep reading
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {relatedBlogs.map((post) => (
              <article
                key={post.href}
                className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white transition-shadow hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
              >
                <Link href={post.href} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="mb-2 block text-[11px] font-black uppercase tracking-widest text-primary">
                      {post.image.label}
                    </span>
                    <h3 className="mb-2 font-black leading-snug text-slate-900 group-hover:text-primary dark:text-white">
                      {post.label}
                    </h3>
                    {post.description && (
                      <p className="line-clamp-3 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {post.description}
                      </p>
                    )}
                    <span className="mt-4 inline-flex items-center gap-2 font-black text-slate-900 dark:text-white">
                      Read Article <ArrowRight size={16} aria-hidden />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 font-medium text-slate-500 dark:text-slate-400">
            <Link href="/blog" className="font-bold text-primary hover:underline">
              Browse all DezignLoop guides
            </Link>
          </p>
        </section>
      )}

      {/* CTA */}
      <section className="relative mt-14 overflow-hidden rounded-[2rem] bg-slate-900 p-8 text-white md:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" aria-hidden />
        <div className="relative">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-sky-300">
            Free Strategy Session
          </div>
          <h2 className="mb-4 max-w-xl text-3xl font-black tracking-tight">
            Ready for a website that actually brings in customers?
          </h2>
          <p className="mb-8 max-w-xl font-medium leading-relaxed text-slate-300">
            Book a free launch strategy session and we&apos;ll map out exactly
            what your business needs, what it should cost, and how fast it can
            pay for itself. No pressure, no jargon.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/questionnaire"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-black text-white transition-opacity hover:opacity-90"
            >
              Get a straight quote in 2 minutes <ArrowRight size={18} aria-hidden />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-black text-white transition-colors hover:border-primary hover:text-sky-300"
            >
              See pricing
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-black text-white transition-colors hover:border-primary hover:text-sky-300"
            >
              Book Your Free Strategy Session
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Prefer to talk?{' '}
            <a href="tel:+18432843078" className="font-semibold text-sky-300">
              +1 (843) 284 3078
            </a>{' '}
            &middot;{' '}
            <a href="mailto:support@dezignloop.com" className="font-semibold text-sky-300">
              support@dezignloop.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
