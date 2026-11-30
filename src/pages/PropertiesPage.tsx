import React, { useState } from 'react';
import { PropertiesHero } from '../components/properties/PropertiesHero';
import { PropertiesGrid } from '../components/properties/PropertiesGrid';
import { PropertiesCTA } from '../components/properties/PropertiesCTA';
import { PropertyDetailView } from '../components/properties/PropertyDetailView';
import { Footer } from '../components/layout/Footer';

interface PropertiesPageProps {
  onOpenValuation: () => void;
  onOpenBooking: () => void;
  onNavigate: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
  initialPropertySlug?: string | null;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  onOpenValuation,
  onOpenBooking,
  onNavigate,
  initialPropertySlug = null
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialPropertySlug);

  const handleSelectProperty = (slug: string) => {
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const handleBackToGrid = () => {
    setSelectedSlug(null);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const handleBrowseListings = () => {
    const el = document.getElementById('listings-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (selectedSlug) {
    return (
      <main>
        <PropertyDetailView
          propertySlug={selectedSlug}
          onBack={handleBackToGrid}
          onSelectProperty={handleSelectProperty}
          onOpenBooking={onOpenBooking}
          onOpenValuation={onOpenValuation}
          onNavigateHome={() => onNavigate('home')}
        />
        <Footer
          onOpenValuation={onOpenValuation}
          onOpenBooking={onOpenBooking}
          onNavigate={onNavigate}
        />
      </main>
    );
  }

  return (
    <main>
      {/* 1. Hero with Westlake Terrace Villa featured card */}
      <PropertiesHero
        onBrowseListings={handleBrowseListings}
        onOpenValuation={onOpenValuation}
        onSelectProperty={handleSelectProperty}
        onNavigateHome={() => onNavigate('home')}
      />

      {/* 2. 12 Austin Properties Grid with live filters & search */}
      <PropertiesGrid onSelectProperty={handleSelectProperty} />

      {/* 3. Austin skyline CTA banner */}
      <PropertiesCTA onOpenBooking={onOpenBooking} />

      {/* 4. Dark Mega Footer */}
      <Footer
        onOpenValuation={onOpenValuation}
        onOpenBooking={onOpenBooking}
        onNavigate={onNavigate}
      />
    </main>
  );
};
