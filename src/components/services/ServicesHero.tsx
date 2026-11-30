import React from 'react';
import { motion } from 'framer-motion';
import servicesHeroBg from '../../assets/services-hero.webp';

interface ServicesHeroProps {
  activeTab: string;
  onSelectTab: (id: string) => void;
  onNavigateHome?: () => void;
}

export const SERVICES_TABS = [
  { id: 'buy', num: '01', label: 'Buy a home' },
  { id: 'sell', num: '02', label: 'Sell a home' },
  { id: 'rent', num: '03', label: 'Rent a home' },
  { id: 'invest', num: '04', label: 'Invest' },
  { id: 'valuation', num: '05', label: 'Home valuation' },
  { id: 'management', num: '06', label: 'Management' }
];

export const ServicesHero: React.FC<ServicesHeroProps> = ({
  activeTab,
  onSelectTab,
  onNavigateHome
}) => {
  return (
    <section className="relative w-full min-h-[92vh] sm:min-h-screen flex flex-col justify-between overflow-hidden bg-brand-dark pt-28 sm:pt-36 pb-8 px-4 sm:px-8">
      {/* ── Background Villa Image (Instant Local Asset) ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={servicesHeroBg}
          alt="Modern Austin villa with pool terrace managed by VillaNest"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center filter brightness-[0.88]"
        />
        {/* Cinematic dark gradient from left & bottom for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
      </div>

      {/* ── Middle Row: Editorial Copy + Glass 1,850+ Stat Card ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left Column: Breadcrumb, Heading, Paragraph */}
          <div className="lg:col-span-8 space-y-5">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold tracking-wider text-white/70">
              <button
                onClick={onNavigateHome}
                className="hover:text-brand-orange transition-colors cursor-pointer"
              >
                Home
              </button>
              <span className="text-white/40">/</span>
              <span className="text-white">Services</span>
            </nav>

            {/* Huge Fraunces Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-4xl sm:text-6xl md:text-7xl font-serif text-white font-medium tracking-tight leading-[1.08] max-w-2xl drop-shadow-lg"
            >
              One local team, every service
            </motion.h1>

            {/* Subhead Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
              className="text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-sans drop-shadow-md"
            >
              Buy, sell, rent or invest with one Austin team, plus property and HOA management when you need it. Six services, flat published fees and one point of contact from first call to final key.
            </motion.p>
          </div>

          {/* Right Column: 1,850+ Dark Glass Card (Exact from Image) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-4 flex justify-start lg:justify-end"
          >
            <div className="p-6 sm:p-7 rounded-3xl dark-glass shadow-float border border-white/20 text-white max-w-xs backdrop-blur-xl">
              <span className="font-serif text-4xl sm:text-5xl font-bold block text-white leading-none mb-2.5">
                1,850+
              </span>
              <p className="text-xs sm:text-sm text-white/80 leading-snug font-sans">
                homes bought and sold with Austin families since 2013
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom: Massive White Floating Filter Pill Bar ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-4">
        <div className="w-full overflow-x-auto no-scrollbar">
          <div className="bg-white rounded-full p-1.5 sm:p-2 shadow-2xl border border-white/80 flex items-center justify-between gap-1 min-w-[700px]">
            {SERVICES_TABS.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#18181b] text-white shadow-soft'
                      : 'text-brand-dark/75 hover:text-brand-dark hover:bg-brand-sand/60'
                  }`}
                >
                  <span className={`text-[11px] font-mono font-bold ${isActive ? 'text-brand-orange' : 'text-brand-muted'}`}>
                    {tab.num}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
