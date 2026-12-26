'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingCategoriesPage from '@/components/PricingCategoriesPage';
import RelatedLinks from '@/components/RelatedLinks';
import { PRICING_RELATED } from '@/lib/internal-links';

export default function PricingPage() {
  return (
    <div className="bg-white dark:bg-black min-h-screen transition-colors duration-300 selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <PricingCategoriesPage />
      <RelatedLinks {...PRICING_RELATED} showPricing={false} />
      <Footer />
    </div>
  );
}
