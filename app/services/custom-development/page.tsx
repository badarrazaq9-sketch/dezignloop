import type { Metadata } from 'next';
import CustomDevelopmentClient from './CustomDevelopmentClient';

export const metadata: Metadata = {
  title: 'Custom Software, CRM & Dashboard Development',
  description:
    'Custom software, CRM, ERP and dashboards for growing USA and UK companies. Packages from $2,999, fixed quote after a free discovery call.',
  alternates: {
    canonical: 'https://www.dezignloop.com/services/custom-development',
  },
  openGraph: {
    title: 'Custom Software, CRM & Dashboard Development – DezignLoop',
    description: 'Custom software, CRM, ERP and dashboards for growing USA and UK companies. Packages from $2,999, fixed quote after a free discovery call.',
    url: 'https://www.dezignloop.com/services/custom-development',
    images: [
      {
        url: '/og-custom-development.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop Custom Web & Software Development',
      },
    ],
  },
};

// ────────────────────────────────────────────────
// SCHEMA.ORG JSON-LD for Custom Development Page
// ────────────────────────────────────────────────
const customDevSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/services/custom-development/#webpage",
      "url": "https://www.dezignloop.com/services/custom-development",
      "name": "Custom Software, CRM & Dashboard Development – DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Custom software, CRM, ERP and dashboards for growing USA and UK companies. Packages from $2,999, fixed quote after a free discovery call.",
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
            "name": "Custom Web & Software Development",
            "item": "https://www.dezignloop.com/services/custom-development"
          }
        ]
      }
    },
    {
      "@type": "Service",
      "serviceType": "Custom Web & Software Development",
      "provider": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Chicago",
          "containedInPlace": {
            "@type": "State",
            "name": "Illinois"
          }
        },
        {
          "@type": "Country",
          "name": "United States"
        },
        {
          "@type": "Country",
          "name": "United Kingdom"
        }
      ],
      "description": "Custom software, CRM, ERP and dashboards for growing USA and UK companies. Packages from $2,999, fixed quote after a free discovery call.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    }
  ]
};


export default function CustomDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(customDevSchema) }}
      />
      <CustomDevelopmentClient />
    </>
  );
}