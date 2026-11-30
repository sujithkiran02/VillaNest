import React, { useState } from 'react';
import { ServicesHero } from '../components/services/ServicesHero';
import { ServicePanels } from '../components/services/ServicePanels';
import { ComparisonTable } from '../components/services/ComparisonTable';
import { PricingPlans } from '../components/services/PricingPlans';
import { GuaranteesSection } from '../components/services/GuaranteesSection';
import { OwnerResultsSlider } from '../components/services/OwnerResultsSlider';
import { FAQSection } from '../components/sections/FAQSection';
import { VideoBannerCTA } from '../components/sections/VideoBannerCTA';
import { Footer } from '../components/layout/Footer';

interface ServicesPageProps {
  onOpenValuation: () => void;
  onOpenBooking: () => void;
  onNavigate: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenValuation,
  onOpenBooking,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<string>('buy');

  const handleSelectTab = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(`service-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="w-full">
      {/* 1. Services Hero with Pill Filters (Matching Reference Image) */}
      <ServicesHero
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onNavigateHome={() => onNavigate('home')}
      />

      {/* 2. Six Detailed Service Panels with Scroll-Driven Sticky Deck Stacking */}
      <ServicePanels />

      {/* 3. Selling alone vs. VillaNest Table */}
      <ComparisonTable onTalkToAgent={onOpenBooking} />

      {/* 4. Simple, Flat Pricing Plans */}
      <PricingPlans
        onOpenValuation={onOpenValuation}
        onOpenBooking={onOpenBooking}
      />

      {/* 5. Four Guarantees in Writing */}
      <GuaranteesSection />

      {/* 6. Real Homes, Real Numbers: Before/After Results */}
      <OwnerResultsSlider />

      {/* 7. FAQ Section */}
      <FAQSection />

      {/* 8. Full-Bleed Video CTA Banner */}
      <VideoBannerCTA onOpenBooking={onOpenBooking} />

      {/* 9. Mega Dark Footer */}
      <Footer
        onOpenValuation={onOpenValuation}
        onOpenBooking={onOpenBooking}
        onNavigate={onNavigate}
      />
    </div>
  );
};
