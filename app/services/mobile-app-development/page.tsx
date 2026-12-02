import type { Metadata } from 'next';
import AppDevelopmentClient from './AppDevelopmentClient';


export const metadata: Metadata = {
  title: 'Mobile App Development for Small Businesses',
  description:
    'Custom iOS & Android apps for bookings, orders, loyalty programs & customer engagement. User-friendly, scalable, built for small business budgets and growth.',
  alternates: {
    canonical: 'https://www.dezignloop.com/services/mobile-app-development',
  },
  openGraph: {
    title: 'Mobile App Development – DezignLoop',
    description: 'Custom iOS & Android apps for bookings, orders, loyalty programs & customer engagement.',
    url: 'https://www.dezignloop.com/services/mobile-app-development',
    images: [
      {
        url: '/og-mobile-app-development.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop Mobile App Development Services',
      },
    ],
  },
};

// ────────────────────────────────────────────────
// SCHEMA.ORG JSON-LD for Mobile App Development Page
// ────────────────────────────────────────────────
const appDevSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/services/mobile-app-development/#webpage",
      "url": "https://www.dezignloop.com/services/mobile-app-development",
      "name": "Mobile App Development for Small Businesses – DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Custom iOS & Android apps for bookings, orders, loyalty programs & customer engagement. User-friendly, scalable, built for small business budgets and growth.",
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
            "name": "Mobile App Development",
            "item": "https://www.dezignloop.com/services/mobile-app-development"
          }
        ]
      }
    },
    {
      "@type": "Service",
      "serviceType": "Mobile App Development",
      "provider": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      },
      "description": "Custom iOS & Android apps for bookings, orders, loyalty programs & customer engagement. User-friendly, scalable, built for small business budgets and growth.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    }
  ]
};


export default function AppDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appDevSchema) }}
      />
      <AppDevelopmentClient />
    </>
  );
}