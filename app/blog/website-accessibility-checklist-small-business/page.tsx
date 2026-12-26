import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from 'lucide-react';
import RelatedLinks from '@/components/RelatedLinks';
import { relatedForBlog } from '@/lib/internal-links';

export const metadata: Metadata = {
  title: 'Website Accessibility Checklist for Small Business: What to Fix First',
  description: 'A website accessibility checklist for small business owners: keyboard access, contrast, alt text, forms and headings, plus what the ADA and WCAG actually require.',
  keywords: ['website accessibility checklist for small business', 'ADA website compliance', 'WCAG checklist small business'],
  alternates: {
    canonical: 'https://www.dezignloop.com/blog/website-accessibility-checklist-small-business',
  },
  openGraph: {
    title: 'Website Accessibility Checklist for Small Business: What to Fix First',
    description: 'A website accessibility checklist for small business owners: keyboard access, contrast, alt text, forms and headings, plus what the ADA and WCAG actually require.',
    url: 'https://www.dezignloop.com/blog/website-accessibility-checklist-small-business',
    siteName: 'DezignLoop',
    type: 'article',
    publishedTime: '2026-12-11T12:00:00-05:00',
    section: 'Guides',
    tags: [
    'website accessibility checklist for small business',
    'website accessibility',
    'ADA compliance'
    ],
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
    title: 'Website Accessibility Checklist for Small Business: What to Fix First',
    description: 'A website accessibility checklist for small business owners: keyboard access, contrast, alt text, forms and headings, plus what the ADA and WCAG actually require.',
    images: ['https://www.dezignloop.com/icon-512x512.png'],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Website Accessibility Checklist for Small Business: What to Fix First",
  "description": "A website accessibility checklist for small business owners: keyboard access, contrast, alt text, forms and headings, plus what the ADA and WCAG actually require.",
  "url": "https://www.dezignloop.com/blog/website-accessibility-checklist-small-business",
  "image": "https://www.dezignloop.com/icon-512x512.png",
  "articleSection": "Guides",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
  "author": {
    "@type": "Organization",
    "name": "DezignLoop",
    "url": "https://www.dezignloop.com/"
  },
  "publisher": {
    "@type": "Organization",
    "name": "DezignLoop",
    "url": "https://www.dezignloop.com/"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.dezignloop.com/blog/website-accessibility-checklist-small-business"
  }
};

const articleHtml: string = `<h1>Website Accessibility Checklist for Small Business: What to Fix First</h1>
<p>A website accessibility checklist for small business owners sounds like paperwork, but it is really a customer list in disguise. If someone cannot read your text or complete your contact form, they cannot become a customer. Accessibility removes those barriers, and most fixes are simpler than owners expect.</p>
<h2>What the Law Actually Requires, in Plain Terms</h2>
<p>This is general information, not legal advice. If you have received a complaint or demand letter, speak to an attorney. For UK businesses, the Equality Act 2010 requires reasonable adjustments for disabled people, and WCAG AA is again the practical yardstick.</p>
<p>In the US, private businesses open to the public fall under Title III of the Americans with Disabilities Act, and there is no small business exemption for websites. A one person online store is covered on the same terms as a national retailer,</p>
<p>The ADA itself does not set out detailed technical rules for private business websites. In practice, courts, settlements and contracts consistently point to the Web Content Accessibility Guidelines, known as WCAG, at Level AA. WCAG 2.1 AA is the benchmark most often cited, and WCAG 2.2 is the current version, adding criteria such as a minimum size for touch targets. Building new work to WCAG 2.2 AA therefore covers the standard usually referenced, plus the newer expectations on top.</p>
<h2>The Website Accessibility Checklist for Small Business, in Fix Order</h2>
<p>Work through these on your homepage, one main service or product page, and your contact or checkout form first. Those pages carry most of your enquiries and sales, and fixes there usually repeat across the whole site because they share the same templates.</p>
<h3>1. Keyboard access</h3>
<p>Put the mouse aside and use only the Tab key to move through the page, Enter or Space to activate links and buttons, and Escape to close menus and popups. Everything a mouse user can do, a keyboard user should be able to do too. You should always be able to see where the focus is, shown by a clear outline, and that focus should never disappear behind a sticky header. If you get stuck, or cannot reach the contact form at all, that is a priority fix.</p>
<h3>2. Colour contrast and readable text</h3>
<p>Normal text needs a contrast ratio of at least 4.5 to 1 against its background, and large text and interface elements such as buttons and form borders need at least 3 to 1. Pale grey text on white is the most common failure on small business sites, and it affects far more people than those with a diagnosed visual impairment, including anyone reading a phone in bright sunlight. Colour should also never be the only way something is communicated, so a form error shown in red alone needs words as well.</p>
<h3>3. Alt text on images</h3>
<p>Every image that carries meaning needs a short text description, called alt text, that a screen reader can read aloud. Describe the purpose, not just the appearance. A product photo might read as the product name and key detail, an icon button should say what it does, and a chart should state the point it makes. Purely decorative images should have empty alt text so screen readers skip them. File names like IMG 2041 tell a visitor nothing and are a clear sign this step was missed.</p>
<h3>4. Forms people can actually complete</h3>
<p>Every form field needs a visible label connected to it properly in the code, not just placeholder text that vanishes as soon as someone starts typing. Required fields should be marked in words, not colour alone. When something goes wrong, the error message should say what happened and how to fix it, in text a screen reader announces, and the visitor should not lose everything they already typed. Since the contact form is where enquiries live or die, test it with a keyboard and at large zoom before anything else.</p>
<h3>5. Headings, links and page structure</h3>
<p>Use one main heading per page, subheadings in order, and link text that makes sense alone, such as see our pricing rather than click here. Screen reader users navigate by headings, so structure is navigation.</p>
<h3>6. Zoom, mobile and touch targets</h3>
<p>Zoom the browser to 200 percent and check that nothing is cut off, overlaps, or forces sideways scrolling. Then look at the site on a phone at a narrow width. Buttons and links should be easy to tap, at least 24 by 24 pixels under WCAG 2.2, with enough spacing that a thumb does not hit the wrong one. Carousels, popups and anything that moves should be pausable, and nothing should flash more than three times a second.</p>
<h3>7. Video, audio and documents</h3>
<p>Caption videos with speech, transcribe audio, never autoplay sound, and put PDF information such as menus or price lists as normal page text where you can.</p>
<h2>Free Tools and a Caution About Widgets</h2>
<p>Free tools find most problems: WAVE from WebAIM shows errors in place on the page, the axe DevTools extension explains each WCAG issue with a suggested fix, Lighthouse in Chrome lists failing checks, and a free contrast checker settles text colour questions in seconds. Pair those scans with your own keyboard test, and listen to your homepage with a free screen reader such as NVDA or VoiceOver if you can.</p>
<p>Overlay widgets promise instant compliance from one script and a small icon in the corner. Treat that promise carefully. Regulators and courts have not accepted overlays as a substitute for fixing the underlying site, businesses running widgets have still faced claims, and the US Federal Trade Commission fined one major overlay provider over claims its tool could make sites compliant. Responsibility stays with the website owner either way. Spend the money on real fixes to code and content, which also make the site better for every visitor.</p>
<h2>Where to Start This Week</h2>
<p>Pick your five most important pages. Run WAVE or axe on each and note the issues that repeat, because repeats point to a template fix that improves every page at once. Do the keyboard test on your contact form. Check contrast on your body text and buttons. Then fix in the order above: keyboard access, contrast, alt text, form labels, headings and links. Add an accessibility statement page explaining what you have done and how someone can contact you if they hit a barrier, Our guide to <a href="https://www.dezignloop.com/blog/signs-website-losing-customers">signs your website is losing customers</a> covers several of the same warning signs from the visitor's side.</p>
<h2>Bottom Line</h2>
<p>Accessibility is not a rebuild and it is not a widget. It is a short list of practical fixes, most of them in templates and content you already control, that open your business to customers currently locked out. If you would rather have it handled as part of a wider refresh, <a href="https://www.dezignloop.com/services/web-design">our web design service</a> builds accessible, mobile-first websites for US and UK businesses from the start, rather than patching barriers afterwards.</p>
<hr />
<p><strong>Not sure where your site stands?</strong> <a href="https://www.dezignloop.com/contact">Book a free launch strategy session with DezignLoop</a> and we will talk through the fixes that matter most for your pages, in plain language and in the right order.</p>`;

const bodyHtml: string = articleHtml.replace(/^<h1>[\s\S]*?<\/h1>\s*/, "");

export default function BlogArticle() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <section className="pt-40 pb-28 bg-white dark:bg-slate-950 min-h-screen">
        <div className="container mx-auto px-4">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-4 block">
              Guides
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-6">
              Website Accessibility Checklist for Small Business: What to Fix First
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              A website accessibility checklist for small business owners: keyboard access, contrast, alt text, forms and headings, plus what the ADA and WCAG actually require.
            </p>
          </div>

          {/* Article body */}
          <div className="max-w-3xl mx-auto">
            <div
              className="blog-article [&>h2]:text-3xl [&>h2]:font-black [&>h2]:tracking-tighter [&>h2]:text-slate-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-black [&>h3]:text-slate-900 [&>h3]:dark:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-slate-500 [&>p]:dark:text-slate-400 [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-primary [&_a]:font-bold [&_a]:hover:underline [&_strong]:text-slate-900 [&_strong]:dark:text-white [&_em]:text-slate-500 [&_em]:dark:text-slate-400 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-slate-500 [&_li]:dark:text-slate-400 [&_li]:font-medium [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-slate-200 [&>hr]:dark:border-slate-800 [&_th]:text-xs [&_th]:font-black [&_th]:uppercase [&_th]:tracking-widest [&_th]:text-slate-400 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_td]:px-4 [&_td]:py-3 [&_td]:text-slate-500 [&_td]:dark:text-slate-400 [&_td]:font-medium [&_td]:border-t [&_td]:border-t [&_td]:border-t [&_td]:border-slate-100 [&_td]:dark:border-slate-800"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            <RelatedLinks variant="inline" {...relatedForBlog('website-accessibility-checklist-small-business')} />

            {/* CTA */}
            <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mt-12">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">
                Free Strategy Session
              </div>
              <div className="text-2xl font-black text-primary mb-4">
                Ready for a website that actually brings in customers?
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6">
                Book a free launch strategy session and we&apos;ll map out exactly
                what your business needs, what it should cost, and how fast it can
                pay for itself. No pressure, no jargon.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-black text-slate-900 dark:text-white hover:text-primary transition-colors w-fit"
              >
                Book Your Free Strategy Session <ArrowRight size={20} />
              </Link>
              <p className="mt-4 text-sm text-slate-400">
                Prefer to talk?{' '}
                <a href="tel:+18432843078" className="text-primary font-semibold">
                  +1 (843) 284 3078
                </a>{' '}
                &middot;{' '}
                <a href="mailto:support@dezignloop.com" className="text-primary font-semibold">
                  support@dezignloop.com
                </a>
              </p>
            </div>
          </div>

        </div>
      </section>
      <Footer />
    </>
  );
}
