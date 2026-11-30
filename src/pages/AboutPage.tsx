import React from 'react';
import { AboutHero } from '../components/about/AboutHero';
import { OurStoryTimeline } from '../components/about/OurStoryTimeline';
import { PromisesAccordion } from '../components/about/PromisesAccordion';
import { TeamDirectory } from '../components/about/TeamDirectory';
import { ByTheNumbers } from '../components/about/ByTheNumbers';
import { VideoBannerCTA } from '../components/sections/VideoBannerCTA';
import { Footer } from '../components/layout/Footer';

interface AboutPageProps {
  onOpenValuation: () => void;
  onOpenBooking: () => void;
  onNavigate?: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenValuation,
  onOpenBooking,
  onNavigate
}) => {
  const scrollToStory = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* 1. Hero with stats & story teaser */}
      <AboutHero onScrollToStory={scrollToStory} />

      {/* 2. Scroll-driven sticky timeline: 2013 -> 2026 */}
      <OurStoryTimeline />

      {/* 3. Four promises we always keep: interactive expanding accordion */}
      <PromisesAccordion />

      {/* 4. The people behind VillaNest: Agents directory */}
      <TeamDirectory />

      {/* 5. By the numbers: Results clients can measure */}
      <ByTheNumbers />

      {/* 6. Full-bleed video CTA */}
      <VideoBannerCTA onOpenBooking={onOpenBooking} />

      {/* 7. Mega branded footer */}
      <Footer onOpenValuation={onOpenValuation} onOpenBooking={onOpenBooking} onNavigate={onNavigate} />
    </div>
  );
};
