import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoriesPage from "@/components/StoriesPage";
import RelatedLinks from "@/components/RelatedLinks";
import { STORIES_RELATED } from "@/lib/internal-links";

export const metadata: Metadata = {
  title: 'Success Stories & Case Studies',
  description:
    'See how DezignLoop helped small businesses grow with custom websites, branding, SEO, and digital marketing. Real results, real success stories.',
  alternates: {
    canonical: 'https://www.dezignloop.com/stories',
  },
  openGraph: {
    title: 'Client Success Stories – DezignLoop',
    description: 'Real results for small businesses: websites, branding, SEO, and marketing that drive growth.',
    url: 'https://www.dezignloop.com/stories',
    images: [
      {
        url: '/og-stories.jpg',
        width: 1200,
        height: 630,
        alt: 'DezignLoop Client Success Stories',
      },
    ],
  },
};

const storiesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.dezignloop.com/stories/#webpage",
      "url": "https://www.dezignloop.com/stories",
      "name": "Success Stories & Case Studies – DezignLoop",
      "isPartOf": {
        "@id": "https://www.dezignloop.com/#website"
      },
      "about": {
        "@id": "https://www.dezignloop.com/#organization"
      },
      "description": "See how DezignLoop helped small businesses grow with custom websites, branding, SEO, and digital marketing.",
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
            "name": "Success Stories",
            "item": "https://www.dezignloop.com/stories"
          }
        ]
      }
    }
  ]
};

export default function Stories() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storiesSchema) }}
      />
      <Navbar />
      <StoriesPage />
      <RelatedLinks {...STORIES_RELATED} />
      <Footer />
    </>
  );
}