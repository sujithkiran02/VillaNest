import React from 'react';
import { ArrowDown, Home } from 'lucide-react';
import { Button } from '../ui/Button';
import valuationHeroBg from '../../assets/valuation-hero.webp';

interface ValuationHeroProps {
  onScrollToForm: () => void;
  onNavigateHome: () => void;
}

export const ValuationHero: React.FC<ValuationHeroProps> = ({
  onScrollToForm,
  onNavigateHome
}) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-brand-dark text-white overflow-hidden">
      {/* Background Image with Dark Vignette - Instant Local Asset */}
      <div className="absolute inset-0 z-0">
        <img
          src={valuationHeroBg}
          alt="Austin Luxury Villa"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-brand-dark/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading, Subtitle & CTA */}
        <div className="lg:col-span-7 space-y-6">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-xs sm:text-sm text-white/70">
            <button
              onClick={onNavigateHome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-white font-medium">Free Valuation</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider uppercase text-white">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            <span>FREE · WRITTEN HOME VALUATION IN 48 HOURS</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white leading-tight">
            What’s your home <br />
            <span className="italic font-normal">worth today?</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-white/80 max-w-xl font-light leading-relaxed">
            A local Austin agent values your home from real sold comps on your street. No online guess, no obligation.
          </p>

          {/* Action Button & Subpill */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={onScrollToForm}
              className="!bg-brand-orange hover:!bg-brand-orange-hover text-white shadow-xl shadow-brand-orange/30 group cursor-pointer"
            >
              <span>START VALUATION</span>
              <ArrowDown className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-y-1" />
            </Button>
            <span className="text-xs text-white/70 font-light">
              Start below · takes 2 minutes
            </span>
          </div>
        </div>

        {/* Right Column: Floating Valuation Preview Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/20 p-6 sm:p-7 shadow-2xl text-white space-y-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                  ESTIMATED VALUE
                </span>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
                  $842K – $878K
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                +6.2%
              </span>
            </div>

            {/* Comps List */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/70 block mb-2">
                SOLD NEARBY · LAST 90 DAYS
              </span>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/10 backdrop-blur-md text-xs">
                <div className="flex items-center gap-2">
                  <Home className="w-3.5 h-3.5 text-brand-orange" />
                  <span>1716 Oak Hollow Dr</span>
                </div>
                <span className="font-bold text-white font-mono">$861K</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/10 backdrop-blur-md text-xs">
                <div className="flex items-center gap-2">
                  <Home className="w-3.5 h-3.5 text-brand-orange" />
                  <span>2004 Ridgeview Ln</span>
                </div>
                <span className="font-bold text-white font-mono">$848K</span>
              </div>
            </div>

            {/* Agent Footer */}
            <div className="pt-4 border-t border-white/15 flex items-center gap-3">
              <img
                src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adf50e2260e7ba59bf2f6be_agent%2520(8).webp"
                alt="Grace Miller"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80';
                }}
                className="w-10 h-10 rounded-full object-cover border border-white/30"
              />
              <div className="text-xs">
                <span className="text-white/70 block">Your local agent</span>
                <span className="font-semibold text-white">Grace Miller</span>
                <span className="text-emerald-400 block text-[11px]">Replies in under 2 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
