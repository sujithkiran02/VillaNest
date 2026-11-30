import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { PROPERTIES_DATA } from '../../data/propertiesData';
import propertiesHeroBg from '../../assets/properties-hero.webp';

interface PropertiesHeroProps {
  onBrowseListings: () => void;
  onOpenValuation: () => void;
  onSelectProperty: (slug: string) => void;
  onNavigateHome: () => void;
}

export const PropertiesHero: React.FC<PropertiesHeroProps> = ({
  onBrowseListings,
  onOpenValuation,
  onSelectProperty,
  onNavigateHome
}) => {
  const featuredVilla = PROPERTIES_DATA.find((p) => p.slug === 'westlake-terrace-villa') || PROPERTIES_DATA[0];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-dark">
      {/* Background Image with Dark Vignette & Gradient Overlays - Instant Local Asset */}
      <div className="absolute inset-0 z-0">
        <img
          src={propertiesHeroBg}
          alt="Luxury Austin Architecture"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Cinematic dark gradients matching the video frame */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/60" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-white">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-xs sm:text-sm text-white/70">
            <button
              onClick={onNavigateHome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-white font-medium">Properties</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider uppercase text-white">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            <span>PROPERTIES</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.08] text-white">
            Austin homes for <br />
            <span className="italic font-normal">sale and rent</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-white/80 max-w-xl font-light leading-relaxed">
            Hand-picked villas, family homes and rentals across Greater Austin, each one visited and verified by a local VillaNest agent.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button
              variant="primary"
              size="lg"
              onClick={onBrowseListings}
              className="!bg-brand-orange hover:!bg-brand-orange-hover text-white shadow-lg shadow-brand-orange/25 group cursor-pointer"
            >
              <span>BROWSE LISTINGS</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <button
              onClick={onOpenValuation}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-brand-dark/80 hover:bg-brand-dark backdrop-blur-md border border-white/20 text-white text-sm font-semibold tracking-wide transition-all duration-300 shadow-md group cursor-pointer"
            >
              <span>GET A FREE VALUATION</span>
              <span className="w-7 h-7 rounded-full bg-brand-orange flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Featured Floating Card matching video */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/20 p-5 sm:p-6 shadow-2xl text-white">
            <div className="text-[11px] font-bold tracking-widest uppercase text-white/70 mb-3.5">
              FEATURED THIS WEEK
            </div>

            {/* Property Item Box */}
            <div
              onClick={() => onSelectProperty(featuredVilla.slug)}
              className="group cursor-pointer rounded-2xl bg-white text-brand-dark p-3.5 flex items-center justify-between gap-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden shrink-0 relative">
                  <img
                    src={featuredVilla.image}
                    alt={featuredVilla.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80';
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <div className="text-xs text-brand-muted font-medium">
                    {featuredVilla.neighborhood} · {featuredVilla.type}
                  </div>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-brand-dark group-hover:text-brand-orange transition-colors">
                    {featuredVilla.title}
                  </h4>
                  <div className="text-sm font-semibold text-brand-dark">
                    {featuredVilla.price}
                  </div>
                </div>
              </div>

              <div className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors duration-300">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </div>

            {/* Quick Metrics Bottom Bar */}
            <div className="grid grid-cols-3 gap-3 pt-5 mt-4 border-t border-white/15 text-center">
              <div>
                <div className="font-serif text-2xl font-bold text-white">134</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">Listings</div>
              </div>
              <div className="border-x border-white/15 px-2">
                <div className="font-serif text-2xl font-bold text-white">24</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">Areas</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-white">8 days</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">To sell</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
