'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, ListOrdered, UserRound } from 'lucide-react';

export default function BlogEnhancements() {
  const [toc, setToc] = useState<{ id: string; text: string }[]>([]);
  const [minutes, setMinutes] = useState<number | null>(null);
  useEffect(() => {
    const article = document.querySelector('.blog-article');
    if (!article) return;
    const words = (article.textContent || '').trim().split(/\s+/).length;
    setMinutes(Math.max(1, Math.round(words / 200)));
    const heads = Array.from(article.querySelectorAll(':scope > h2'));
    const items = heads.map((h, i) => {
      const id = `section-${i + 1}`;
      h.id = id;
      return { id, text: h.textContent || '' };
    });
    setToc(items.slice(0, 12));
    if (heads.length >= 4 && !article.querySelector('[data-mid-cta]')) {
      const cta = document.createElement('div');
      cta.setAttribute('data-mid-cta', '1');
      cta.className = 'my-10 rounded-[1.75rem] bg-gradient-to-br from-sky-500 to-blue-700 p-7 text-white md:p-9';
      cta.innerHTML = '<p class="mb-2 text-xs font-black uppercase tracking-[0.2em] text-sky-100">Free strategy session</p><p class="mb-5 text-2xl font-black tracking-tight">Want this done for your business?</p><a href="#booking-form" class="inline-flex rounded-full bg-white px-6 py-3 font-black text-blue-700">Schedule your free call</a>';
      heads[Math.floor(heads.length / 2)].before(cta);
    }
  }, []);
  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-slate-200 py-4 text-sm font-bold text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="inline-flex items-center gap-2"><UserRound size={16} className="text-primary" /> DezignLoop Team</span>
        {minutes && <span className="inline-flex items-center gap-2"><Clock size={16} className="text-primary" /> {minutes} min read</span>}
        <Link href="/services" className="text-primary hover:underline">Our services</Link>
      </div>
      {toc.length > 2 && (
        <nav aria-label="Table of contents" className="mt-8 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 md:p-8">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white"><ListOrdered size={18} className="text-primary" /> In this guide</p>
          <ol className="grid gap-2.5 sm:grid-cols-2">
            {toc.map((item, i) => (
              <li key={item.id}><a href={`#${item.id}`} className="font-semibold text-slate-600 hover:text-primary dark:text-slate-300"><span className="mr-2 font-black text-primary">{i + 1}.</span>{item.text}</a></li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
