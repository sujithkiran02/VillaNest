import React from 'react';
import { ValuationHero } from '../components/valuation/ValuationHero';
import { ValuationFormSection } from '../components/valuation/ValuationFormSection';
import { ValuationReportShowcase } from '../components/valuation/ValuationReportShowcase';
import { ValuationThreeSteps } from '../components/valuation/ValuationThreeSteps';
import { ValuationAccuracy } from '../components/valuation/ValuationAccuracy';
import { ValuationFAQ } from '../components/valuation/ValuationFAQ';
import { Footer } from '../components/layout/Footer';

interface ValuationPageProps {
  onOpenValuation: () => void;
  onOpenBooking: () => void;
  onNavigate: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
}

export const ValuationPage: React.FC<ValuationPageProps> = ({
  onOpenValuation,
  onOpenBooking,
  onNavigate
}) => {
  const handleScrollToForm = () => {
    const el = document.getElementById('valuation-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full">
      {/* 1. Hero with sample estimation card */}
      <ValuationHero
        onScrollToForm={handleScrollToForm}
        onNavigateHome={() => onNavigate('home')}
      />

      {/* 2. Interactive 4-step home valuation form */}
      <ValuationFormSection />

      {/* 3. Sample valuation report mockup & feature list */}
      <ValuationReportShowcase />

      {/* 4. Three steps, 48 hours workflow */}
      <ValuationThreeSteps />

      {/* 5. Accuracy stats & Westlake Hills testimonial */}
      <ValuationAccuracy />

      {/* 6. Valuation FAQ accordion */}
      <ValuationFAQ onNavigateContact={() => onNavigate('contact')} />

      {/* 7. Mega Footer */}
      <Footer
        onOpenValuation={onOpenValuation}
        onOpenBooking={onOpenBooking}
        onNavigate={onNavigate}
      />
    </main>
  );
};
