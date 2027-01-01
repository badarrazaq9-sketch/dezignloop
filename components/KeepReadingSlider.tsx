'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

type Post = { href: string; label: string; description: string; image: { src: string; alt: string; label: string } };

export default function KeepReadingSlider({ posts }: { posts: Post[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  return (
    <section aria-label="Related guides" className="mt-14">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Keep reading</h2>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous guides" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition-colors hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next guides" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition-colors hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {posts.map((post) => (
          <article key={post.href} className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white transition-shadow hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <Link href={post.href} className="flex h-full flex-col">
              <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 640px) 85vw, 300px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-2 block text-[11px] font-black uppercase tracking-widest text-primary">{post.image.label}</span>
                <h3 className="mb-2 line-clamp-3 min-h-[4.5rem] font-black leading-snug text-slate-900 group-hover:text-primary dark:text-white">{post.label}</h3>
                {post.description && <p className="line-clamp-3 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{post.description}</p>}
                <span className="mt-auto inline-flex items-center gap-2 pt-4 font-black text-slate-900 dark:text-white">Read Article <ArrowRight size={16} aria-hidden /></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-2 font-medium text-slate-500 dark:text-slate-400"><Link href="/blog" className="font-bold text-primary hover:underline">Browse all DezignLoop guides</Link></p>
    </section>
  );
}
