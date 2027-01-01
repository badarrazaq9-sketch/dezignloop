import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingSection from '@/components/BookingForm';
import TestimonialsSection from '@/components/TestimonialsSection';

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
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary/20 selection:text-primary dark:bg-slate-950 dark:text-white">
      <Navbar />
      <div className="relative">{children}</div>
      <TestimonialsSection />
      <BookingSection />
      <Footer />
    </div>
  );
}
