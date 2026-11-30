import React from 'react';
import { Badge } from '../ui/Badge';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutHeroBg from '../../assets/about-hero.webp';

interface AboutHeroProps {
  onScrollToStory?: () => void;
}

export const AboutHero: React.FC<AboutHeroProps> = ({ onScrollToStory }) => {
  return (
    <section className="relative w-full min-h-[92vh] flex flex-col justify-between overflow-hidden bg-brand-dark pt-28 pb-12 px-4 sm:px-6">
      {/* Background Luxury Dusk Villa with Sail Shades - Instant Local Asset */}
      <div className="absolute inset-0 z-0">
        <img
          src={aboutHeroBg}
          alt="VillaNest Austin Estate"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center filter brightness-[0.68]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 pointer-events-none" />
      </div>

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-10 sm:pt-16">
        <div className="max-w-3xl space-y-6">
          <Badge variant="dark" className="border-white/20">
            About VillaNest
          </Badge>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif text-white font-medium tracking-tight leading-[1.1] drop-shadow-lg"
          >
            Homes that fit how Austin lives
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/80 text-base sm:text-lg max-w-2xl leading-relaxed drop-shadow-md font-sans"
          >
            Thirteen years of helping Austin families buy and sell homes, for people who want a place that fits their life, not just a listing.
          </motion.p>
        </div>
      </div>

      {/* Bottom Row: 3 Glass Stat Cards + Story Teaser Card (Exact Replica of Frame 0) */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* 3 Glass Stat Cards */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <div className="p-4 sm:p-5 rounded-2xl dark-glass shadow-float text-white min-w-[110px] sm:min-w-[130px]">
              <span className="font-serif text-3xl sm:text-4xl font-medium block leading-none">
                13
              </span>
              <span className="text-[11px] sm:text-xs text-white/70 block mt-1.5">
                Years in Austin
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl dark-glass shadow-float text-white min-w-[130px] sm:min-w-[150px]">
              <span className="font-serif text-3xl sm:text-4xl font-medium block leading-none">
                1,850+
              </span>
              <span className="text-[11px] sm:text-xs text-white/70 block mt-1.5">
                Homes sold
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl dark-glass shadow-float text-white min-w-[110px] sm:min-w-[130px]">
              <span className="font-serif text-3xl sm:text-4xl font-medium block leading-none">
                12
              </span>
              <span className="text-[11px] sm:text-xs text-white/70 block mt-1.5">
                Local agents
              </span>
            </div>
          </div>

          {/* Bottom Right Story Teaser Box */}
          <div
            onClick={onScrollToStory}
            className="p-4 sm:p-5 rounded-2xl dark-glass shadow-float max-w-md flex items-center gap-4 cursor-pointer group hover:bg-white/15 transition-all border border-white/20"
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-brand-sand">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=300&q=80"
                alt="VillaNest first office"
                loading="eager"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange block mb-0.5">
                Since 2013
              </span>
              <p className="text-xs text-white/80 leading-snug mb-2">
                From one small office on South Congress to a team that helps families move across the city.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange group-hover:text-white transition-colors">
                <span>Read our story</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
