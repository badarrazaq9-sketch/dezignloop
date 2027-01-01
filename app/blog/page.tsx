import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_CARDS } from '@/lib/blog-cards';
import { blogImageForSlug, BLOG_IMAGES } from '@/lib/blog-design';
import TestimonialsSection from '@/components/TestimonialsSection';
import BookingSection from '@/components/BookingForm';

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
  const hero = BLOG_IMAGES['web-design'];
  return (
    <>
    <section className="bg-transparent pb-24 pt-36">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-16 grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="mb-4 block text-xs font-black uppercase tracking-[0.2em] text-primary">
              Blog
            </span>
            <h1 className="mb-6 text-5xl font-black tracking-tighter leading-[0.95] text-slate-900 dark:text-white md:text-7xl">
              Guides &amp;<br /> <span className="gradient-text">Playbooks</span>
            </h1>
            <p className="mb-8 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Practical guides for US small businesses &mdash; websites, SEO, and
              marketing that win customers. {BLOG_CARDS.length} guides, written
              in plain English with real numbers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#booking-form"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-black text-white transition-opacity hover:opacity-90"
              >
                Get a straight quote in 2 minutes <ArrowRight size={18} aria-hidden />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 font-black text-slate-900 transition-colors hover:border-primary hover:text-primary dark:border-slate-700 dark:text-white"
              >
                See our services
              </Link>
            </div>
          </div>
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:shadow-black/40">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-right text-xs font-medium text-slate-400 dark:text-slate-500">
              Photo:{' '}
              <a href={hero.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary">
                {hero.credit} via Pexels
              </a>
            </figcaption>
          </figure>
        </div>

        {/* Articles */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_CARDS.map((post) => {
            const image = blogImageForSlug(post.slug);
            return (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white transition-shadow hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
              >
                <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-black uppercase tracking-widest text-slate-900 backdrop-blur">
                      {image.label}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="mb-3 text-xl font-black leading-snug tracking-tight text-slate-900 group-hover:text-primary dark:text-white">
                      {post.title}
                    </h2>
                    <p className="mb-4 line-clamp-3 font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                      {post.description}
                    </p>
                    {post.learn && (
                      <p className="mb-5 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <span className="mb-1 block text-[11px] font-black uppercase tracking-widest text-primary">
                          What you&apos;ll learn
                        </span>
                        {post.learn}
                      </p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-2 font-black text-slate-900 dark:text-white">
                      Read Article <ArrowRight size={18} aria-hidden />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        {/* Next step */}
        <div className="relative mx-auto mt-20 max-w-6xl overflow-hidden rounded-[2rem] bg-slate-900 p-8 text-white md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" aria-hidden />
          <div className="relative">
            <h2 className="mb-4 max-w-xl text-3xl font-black tracking-tight">
              Reading is good. A website that brings in customers is better.
            </h2>
            <p className="mb-8 max-w-xl font-medium leading-relaxed text-slate-300">
              See the services behind these guides, check fixed pricing, or tell
              us about your project and get a straight quote.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/services/web-design" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-black text-white transition-opacity hover:opacity-90">
                Web design for small businesses <ArrowRight size={18} aria-hidden />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-black text-white transition-colors hover:border-primary hover:text-sky-300">
                See pricing
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-black text-white transition-colors hover:border-primary hover:text-sky-300">
                Contact us
              </Link>
              <Link href="#booking-form" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-black text-white transition-colors hover:border-primary hover:text-sky-300">
                Get a straight quote in 2 minutes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <TestimonialsSection />
    <BookingSection />
    </>
  );
}