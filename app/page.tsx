// app/page.tsx
import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'Websites, Brands and Digital Systems | DezignLoop',
  description:
    'Websites, brands and digital systems for small businesses, growing companies and enterprise teams in the USA and UK. Launch fast with a fixed-price website or build a custom platform with a dedicated product team.',
  alternates: {
    canonical: 'https://www.dezignloop.com',
  },
  openGraph: {
    title: 'Websites, Brands and Digital Systems | DezignLoop',
    description:
      'Websites, brands and digital systems for small businesses, growing companies and enterprise teams in the USA and UK. Launch fast with a fixed-price website or build a custom platform with a dedicated product team.',
    url: 'https://www.dezignloop.com',
    siteName: 'DezignLoop',
    images: [
      {
        url: '/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop – Websites, Brands and Digital Systems',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DezignLoop | Websites, Brands and Digital Systems',
    description:
      'Websites, brands and digital systems for small businesses, growing companies and enterprise teams. Fixed packages or a custom platform with a dedicated product team.',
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
      "name": "Websites, Brands and Digital Systems | DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Websites, brands and digital systems for small businesses, growing companies and enterprise teams in the USA and UK. Launch fast with a fixed-price website or build a custom platform with a dedicated product team.",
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
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Service",
            "name": "Enterprise Software Development",
            "url": "https://www.dezignloop.com/services/enterprise-software-development",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Service",
            "name": "Custom CRM Development",
            "url": "https://www.dezignloop.com/services/custom-crm-development",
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