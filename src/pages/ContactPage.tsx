import React from 'react';
import { ContactHero } from '../components/contact/ContactHero';
import { ContactFormSection } from '../components/contact/ContactFormSection';
import { ContactOffices } from '../components/contact/ContactOffices';
import { Footer } from '../components/layout/Footer';

interface ContactPageProps {
  onOpenValuation: () => void;
  onOpenBooking: () => void;
  onNavigate: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenValuation,
  onOpenBooking,
  onNavigate
}) => {
  return (
    <main className="w-full">
      {/* 1. Hero with 4 Frosted Glass Contact Method Cards */}
      <ContactHero onNavigateHome={() => onNavigate('home')} />

      {/* 2. Interactive Inquiry Form + Direct Dialing & Office Hours */}
      <ContactFormSection />

      {/* 3. Two Offices (Round Rock & Westlake) */}
      <ContactOffices />

      {/* 4. Mega Footer */}
      <Footer
        onOpenValuation={onOpenValuation}
        onOpenBooking={onOpenBooking}
        onNavigate={onNavigate}
      />
    </main>
  );
};
