import { useState, useEffect, useLayoutEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { FeaturedListings } from './components/sections/FeaturedListings';
import { InteractiveMap } from './components/sections/InteractiveMap';
import { ServicesSlider } from './components/sections/ServicesSlider';
import { AgentsGrid } from './components/sections/AgentsGrid';
import { ClientPortalBanner } from './components/sections/ClientPortalBanner';
import { TestimonialsSlider } from './components/sections/TestimonialsSlider';
import { FAQSection } from './components/sections/FAQSection';
import { VideoBannerCTA } from './components/sections/VideoBannerCTA';
import { Footer } from './components/layout/Footer';
import { ValuationModal } from './components/ui/ValuationModal';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { ContactPage } from './pages/ContactPage';
import { ValuationPage } from './pages/ValuationPage';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation'>('home');
  const [valuationModalOpen, setValuationModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'valuation' | 'viewing'>('valuation');

  // Disable browser automatic scroll restoration and always reset to Home page on reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    setCurrentView('home');
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Handle in-session back/forward navigation
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#about-page' || hash === '#/about') {
        setCurrentView('about');
      } else if (hash === '#services-page' || hash === '#/services') {
        setCurrentView('services');
      } else if (hash === '#properties-page' || hash === '#/properties' || hash === '#properties') {
        setCurrentView('properties');
      } else if (hash === '#contact-page' || hash === '#/contact' || hash === '#contact') {
        setCurrentView('contact');
      } else if (hash === '#valuation' || hash === '#/valuation' || hash === '#free-valuation') {
        setCurrentView('valuation');
      } else if (hash === '#home' || hash === '#/home' || !hash) {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Guarantee that whenever the user navigates to ANY page, it always starts at the beginning (top: 0)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });

    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 20);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [currentView]);

  const openValuation = () => {
    setModalTab('valuation');
    setValuationModalOpen(true);
  };

  const openBooking = () => {
    setModalTab('viewing');
    setValuationModalOpen(true);
  };

  const handleNavigate = (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  return (
    <div className="min-h-screen bg-brand-light font-sans text-brand-dark selection:bg-brand-orange selection:text-white">
      {/* 1. Floating Pill Header with Live Page Switcher */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenValuation={openValuation}
      />

      {/* Render Selected View */}
      {currentView === 'home' && (
        <main>
          {/* 2. Balcony Hero Stage */}
          <HeroSection />

          {/* 3. About VillaNest with Interactive Split Architecture View */}
          <AboutSection />

          {/* 4. Why Austin Chooses VillaNest & Live Stats */}
          <WhyChooseUs onOpenValuation={openValuation} />

          {/* 5. Homes for Sale & Rent Featured Showcase */}
          <FeaturedListings onNavigate={() => handleNavigate('properties')} />

          {/* 6. Interactive Neighborhood Map & Dynamic Hotspots */}
          <InteractiveMap />

          {/* 7. 4-Step Horizontal Services Progress Carousel */}
          <ServicesSlider />

          {/* 8. Local Austin Agents Directory */}
          <AgentsGrid />

          {/* 9. Mobile Client Portal Mockup Banner */}
          <ClientPortalBanner />

          {/* 10. 3D Frosted Glass Testimonials Showcase */}
          <TestimonialsSlider />

          {/* 11. FAQ Accordion & Quick Inquiry */}
          <FAQSection />

          {/* 12. Full-Bleed Drone Aerial Video Banner with Play/Pause */}
          <VideoBannerCTA onOpenBooking={openBooking} />

          {/* 13. Dark Mega Footer with Branded Watermark */}
          <Footer
            onOpenValuation={openValuation}
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {currentView === 'about' && (
        <main>
          {/* Full Dedicated About Page Matching Video Recording */}
          <AboutPage
            onOpenValuation={openValuation}
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {currentView === 'services' && (
        <main>
          {/* Full Dedicated Services Page Matching Video Recording */}
          <ServicesPage
            onOpenValuation={openValuation}
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {currentView === 'properties' && (
        <main>
          {/* Full Dedicated Properties Page & Property Detail View Matching Video Recording */}
          <PropertiesPage
            onOpenValuation={openValuation}
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {currentView === 'contact' && (
        <main>
          {/* Full Dedicated Contact Page Matching Video Recording */}
          <ContactPage
            onOpenValuation={openValuation}
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {currentView === 'valuation' && (
        <main>
          {/* Full Dedicated Free Valuation Page Matching Video Recording */}
          <ValuationPage
            onOpenValuation={openValuation}
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
          />
        </main>
      )}

      {/* 14. Interactive Valuation & Tour Booking Modal */}
      <ValuationModal
        isOpen={valuationModalOpen}
        onClose={() => setValuationModalOpen(false)}
        defaultTab={modalTab}
      />
    </div>
  );
}
