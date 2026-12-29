import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const moneyLinks = [
  { href: '/services/web-design', label: 'Web design for small businesses' },
  { href: '/services/ai-chatbot-development', label: 'AI chatbot for your website' },
  { href: '/services/answer-engine-optimization-aeo-geo', label: 'Get cited by ChatGPT and AI search' },
  { href: '/services/shopify-conversion-rate-optimization', label: 'Shopify CRO agency' },
  { href: '/pricing', label: 'See fixed packages and pricing' },
  { href: '/questionnaire', label: 'Get a straight quote in 2 minutes' },
];

/**
 * Blog pages get the site navbar (top) and footer (very last) from here.
 * Individual blog pages must NOT render their own Navbar/Footer: previously
 * each page included the footer inside {children}, so the "Next step" links
 * below landed underneath the footer. Order here is fixed:
 * navbar, article, next-step links, footer.
 */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <nav aria-label="Related DezignLoop services" className="mx-auto max-w-4xl px-6 pb-16 pt-4">
        <h2 className="text-xl font-semibold">Next step: turn readers into enquiries</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {moneyLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="underline underline-offset-4">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Footer />
    </>
  );
}
