import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface PropertiesCTAProps {
  onOpenBooking: () => void;
}

export const PropertiesCTA: React.FC<PropertiesCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-dark text-white">
      {/* Background Image with Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1531218150217-54595bc2b934?auto=format&fit=crop&w=1920&q=80"
          alt="Austin Aerial Skyline"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/60" />
        <div className="absolute inset-0 bg-brand-dark/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
        {/* Badge matching video */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider uppercase text-white">
          <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
          <span>READY WHEN YOU ARE</span>
        </div>

        {/* Heading */}
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-tight">
          Your next home starts <br />
          <span className="italic font-normal">with one call</span>
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/80 max-w-2xl font-light leading-relaxed">
          Tell us what you are looking for and a local VillaNest agent will line up private viewings, honest pricing advice and a clear plan within one business day.
        </p>

        {/* Action Button */}
        <div className="pt-4">
          <Button
            variant="primary"
            size="lg"
            onClick={onOpenBooking}
            className="!bg-brand-orange hover:!bg-brand-orange-hover text-white shadow-xl shadow-brand-orange/30 group cursor-pointer"
          >
            <span>BOOK A VIEWING</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};
