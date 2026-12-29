import type { Metadata } from 'next';
import SeoClient from './SeoClient';


export const metadata: Metadata = {
  title: 'Local SEO Services for Small Businesses | DezignLoop',
  description:
    'Local SEO for small businesses: Google Business Profile, citations, reviews and keyword pages that help nearby customers find and call you.',
  alternates: {
    canonical: 'https://www.dezignloop.com/services/search-engine-optimization-seo',
  },
  openGraph: {
    title: 'Local SEO Services – DezignLoop',
    description: 'Rank higher on Google and attract more local customers with proven SEO strategies.',
    url: 'https://www.dezignloop.com/services/search-engine-optimization-seo',
    images: [
      {
        url: '/og-seo.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop Local SEO Services',
      },
    ],
  },
};

// ────────────────────────────────────────────────
// SCHEMA.ORG JSON-LD for SEO Services Page
// ────────────────────────────────────────────────
const seoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/services/search-engine-optimization-seo/#webpage",
      "url": "https://www.dezignloop.com/services/search-engine-optimization-seo",
      "name": "Local SEO Services for Small Businesses | DezignLoop – DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Local SEO for small businesses: Google Business Profile, citations, reviews and keyword pages that help nearby customers find and call you.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.dezignloop.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.dezignloop.com/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Local SEO",
            "item": "https://www.dezignloop.com/services/search-engine-optimization-seo"
          }
        ]
      }
    },
    {
      "@type": "Service",
      "serviceType": "Local SEO & Search Engine Optimization",
      "provider": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      },
      "description": "Local SEO for small businesses: Google Business Profile, citations, reviews and keyword pages that help nearby customers find and call you.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    }
  ]
};


export default function SeoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }}
      />
      <SeoClient />
    </>
  );
}