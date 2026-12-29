import Link from 'next/link';

const moneyLinks = [
  { href: '/services/web-design', label: 'Web design for small businesses' },
  { href: '/services/ai-chatbot-development', label: 'AI chatbot for your website' },
  { href: '/services/answer-engine-optimization-aeo-geo', label: 'Get cited by ChatGPT and AI search' },
  { href: '/services/shopify-conversion-rate-optimization', label: 'Shopify CRO agency' },
  { href: '/pricing', label: 'See fixed packages and pricing' },
  { href: '/questionnaire', label: 'Get a straight quote in 2 minutes' },
];

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <nav aria-label="Related DezignLoop services" className="mx-auto max-w-4xl px-6 pb-16">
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
    </>
  );
}
