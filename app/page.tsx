// app/page.tsx
import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'Web Design for Small Businesses in the USA & UK | DezignLoop',
  description:
    'Websites that bring enquiries: web design, branding, SEO and apps for small businesses in the USA and UK. Fixed quote before we start. Book a free strategy call.',
  alternates: {
    canonical: 'https://www.dezignloop.com',
  },
  openGraph: {
    title: 'Web Design for Small Businesses in the USA & UK | DezignLoop',
    description:
      'Websites that bring enquiries: web design, branding, SEO and apps for small businesses in the USA and UK. Fixed quote before we start. Book a free strategy call.',
    url: 'https://www.dezignloop.com',
    siteName: 'DezignLoop',
    images: [
      {
        url: '/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop – Small Business Digital Agency',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DezignLoop | Small Business Web & Growth Agency',
    description:
      'Professional digital solutions for small businesses: websites, branding, SEO, apps & marketing. Get online and grow fast.',
    images: ['/og-home.jpg'],
    creator: '@dezignloop',
  },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/#webpage",  // ← FIXED: was missing / before #
      "url": "https://www.dezignloop.com",
      "name": "Web Design for Small Businesses in the USA & UK | DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Websites that bring enquiries: web design, branding, SEO and apps for small businesses in the USA and UK. Fixed quote before we start. Book a free strategy call.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.dezignloop.com"
          }
        ]
      }
    },
    {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "Web Design",
            "url": "https://www.dezignloop.com/services/web-design",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "Branding",
            "url": "https://www.dezignloop.com/services/branding",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "SEO",
            "url": "https://www.dezignloop.com/services/search-engine-optimization-seo",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Service",
            "name": "Mobile App Development",
            "url": "https://www.dezignloop.com/services/mobile-app-development",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Service",
            "name": "E-commerce Development",
            "url": "https://www.dezignloop.com/services/ecommerce-web-development",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        }
      ]
    }
  ]
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <HomeClient />
    </>
  );
}