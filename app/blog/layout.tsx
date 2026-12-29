import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/**
 * Every blog page gets the DezignLoop navbar (top) and footer (last) from
 * here, at template level — the same header/footer as the homepage.
 * Individual blog pages must NOT add their own Navbar or Footer: that is
 * how pages end up missing them or showing them twice.
 * New blogs only write the article plus <BlogArticleTop slug="..." /> above
 * the body and <BlogArticleEnd slug="..." /> below it (hero photo, key
 * takeaways, related services/guides, CTA and internal links).
 */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-slate-50 text-slate-900 selection:bg-primary/20 selection:text-primary dark:from-slate-950 dark:via-slate-950 dark:to-black dark:text-white">
      {/* Brand glow behind the header, same blue as the homepage hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(60rem_20rem_at_50%_-6rem,rgba(28,159,240,0.28),transparent_70%)]"
      />
      <Navbar />
      <div className="relative">{children}</div>
      <Footer />
    </div>
  );
}
