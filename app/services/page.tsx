// app/services/page.tsx
import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Web Design, AI Chatbot, SEO & App Services | DezignLoop',
  description:
    'Web design, ecommerce, AI chatbots, SEO, apps, enterprise software and custom CRM for USA and UK businesses. See fixed packages or request a custom quote today.',
  alternates: {
    canonical: 'https://www.dezignloop.com/services',
  },
  openGraph: {
    title: 'Our Services – DezignLoop',
    description: 'Web design, branding and online stores for small businesses, plus custom software, CRM, SaaS, portals and integrations for growing and enterprise teams.',
    url: 'https://www.dezignloop.com/services',
    images: [
      {
        url: '/og-services.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop Digital Services',
      },
    ],
  },
};

// ────────────────────────────────────────────────
// SCHEMA.ORG JSON-LD for Services Listing Page
// ────────────────────────────────────────────────
const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/services/#webpage",
      "url": "https://www.dezignloop.com/services",
      "name": "Web Design, AI Chatbot, SEO & App Services | DezignLoop – DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "Web design, branding and e-commerce for small businesses, plus enterprise software development and custom CRM development for growing companies and enterprise teams in the US and UK.",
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
            "description": "Professional websites that look great, load fast, and turn visitors into customers.",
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
            "name": "Custom Development",
            "description": "Web applications and software built around your unique business requirements.",
            "url": "https://www.dezignloop.com/services/custom-development",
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
            "name": "E-commerce Development",
            "description": "Custom e-commerce websites that scale and provide seamless shopping experiences.",
            "url": "https://www.dezignloop.com/services/ecommerce-web-development",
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
            "name": "Logo Design",
            "description": "Professional logo and brand identity that builds trust and makes your business stand out.",
            "url": "https://www.dezignloop.com/services/logo-design",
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
            "name": "Lead Generation",
            "description": "Targeted campaigns that generate high-quality leads ready to convert.",
            "url": "https://www.dezignloop.com/services/lead-generation",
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
            "name": "SEO",
            "description": "Proven search engine optimization strategies to improve visibility and drive traffic.",
            "url": "https://www.dezignloop.com/services/search-engine-optimization-seo",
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
            "name": "Social Media Marketing",
            "description": "Build your social presence, engage your audience, and generate leads.",
            "url": "https://www.dezignloop.com/services/social-media-marketing-smm",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Service",
            "name": "Branding",
            "description": "Strong branding that makes your business memorable and builds trust.",
            "url": "https://www.dezignloop.com/services/branding",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Service",
            "name": "App Development",
            "description": "iOS and Android apps designed to drive user engagement and business growth.",
            "url": "https://www.dezignloop.com/services/mobile-app-development",
            "provider": {
              "@id": "https://www.dezignloop.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Service",
            "name": "AI Chatbot Development",
            "description": "AI chat assistants that answer customer questions and capture leads for small businesses.",
            "url": "https://www.dezignloop.com/services/ai-chatbot-development",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "Service",
            "name": "AEO / GEO AI Search Visibility",
            "description": "Answer Engine Optimization and Generative Engine Optimization to help AI search tools understand and cite your business.",
            "url": "https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 12,
          "item": {
            "@type": "Service",
            "name": "Shopify Conversion Rate Optimization",
            "description": "CRO audits and fixes for Shopify product pages, cart and mobile buying journeys.",
            "url": "https://www.dezignloop.com/services/shopify-conversion-rate-optimization",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 13,
          "item": {
            "@type": "Service",
            "name": "Landing Page Design",
            "description": "Landing pages for ads, offers and campaigns, built around one offer and one call to action.",
            "url": "https://www.dezignloop.com/services/landing-page-design",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 14,
          "item": {
            "@type": "Service",
            "name": "Website Redesign",
            "description": "Modern, mobile-first website redesigns that protect existing SEO and content.",
            "url": "https://www.dezignloop.com/services/website-redesign",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 15,
          "item": {
            "@type": "Service",
            "name": "Enterprise Software Development",
            "description": "Custom software, CRM and ERP systems, SaaS, portals, dashboards and integrations for growing companies and enterprise teams. Custom quote after discovery.",
            "url": "https://www.dezignloop.com/services/enterprise-software-development",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 16,
          "item": {
            "@type": "Service",
            "name": "Custom CRM Development",
            "description": "Custom CRM systems with pipelines, contacts, tasks, dashboards, permissions and integrations built around your sales process. Custom quote after discovery.",
            "url": "https://www.dezignloop.com/services/custom-crm-development",
            "provider": { "@id": "https://www.dezignloop.com/#organization" }
          }
        }
      ]
    }
  ]
};
export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesClient />
    </>
  );
}