import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { NEIGHBORHOOD_PINS } from '../../data/mockData';
import { NeighborhoodPin } from '../../types/realestate';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

export const InteractiveMap: React.FC = () => {
  const [activePin, setActivePin] = useState<NeighborhoodPin>(NEIGHBORHOOD_PINS[0]);

  return (
    <section id="map" className="py-20 md:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <Badge variant="orange">Areas & Neighbourhoods</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Neighbourhoods we know well
            </h2>
          </div>
          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            From the rolling hills of Westlake to high-rise lofts along Lady Bird Lake, explore our curated pockets across Austin and Central Texas.
          </p>
        </div>

        {/* Mobile / Quick Selection Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 lg:hidden">
          {NEIGHBORHOOD_PINS.map((pin) => (
            <button
              key={pin.id}
              onClick={() => setActivePin(pin)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                activePin.id === pin.id
                  ? 'bg-brand-dark text-white shadow-soft'
                  : 'bg-white text-brand-dark border border-brand-border'
              }`}
            >
              {pin.name} ({pin.homesCount})
            </button>
          ))}
        </div>

        {/* Interactive Map Canvas Container (Matching Video Frames 10 & 12) */}
        <div className="relative w-full h-[540px] sm:h-[620px] md:h-[680px] rounded-3xl overflow-hidden shadow-float bg-[#f3f4ee] border border-brand-border">
          {/* Stylized SVG Map Grid, Roads, and Waterways */}
          <div className="absolute inset-0 z-0">
            <svg
              className="w-full h-full object-cover opacity-80"
              viewBox="0 0 1000 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Grid background */}
              <defs>
                <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e4e6dc" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="1000" height="600" fill="url(#mapGrid)" />

              {/* Colorado River / Lady Bird Lake curves */}
              <path
                d="M -50 350 C 150 280, 250 420, 450 380 C 650 340, 800 440, 1050 400"
                stroke="#bed2dc"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 50 120 C 120 180, 160 250, 200 360"
                stroke="#cde0e8"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
              />

              {/* Soft green parks / preserve blobs */}
              <ellipse cx="220" cy="190" rx="90" ry="60" fill="#e2ebd8" opacity="0.7" />
              <ellipse cx="780" cy="220" rx="110" ry="80" fill="#e2ebd8" opacity="0.6" />
              <ellipse cx="320" cy="490" rx="80" ry="50" fill="#e2ebd8" opacity="0.7" />
              <ellipse cx="850" cy="480" rx="90" ry="70" fill="#e2ebd8" opacity="0.5" />

              {/* Major Roads / Highways */}
              <path d="M 100 0 L 900 600" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
              <path d="M 0 300 L 1000 240" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
              <path d="M 480 0 L 520 600" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
              <path d="M 280 100 Q 500 200 750 100" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
              <path d="M 150 500 Q 400 450 850 550" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
            </svg>
          </div>

          {/* Map Interactive Hotspot Pins */}
          {NEIGHBORHOOD_PINS.map((pin) => {
            const isActive = activePin.id === pin.id;
            return (
              <div
                key={pin.id}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer group"
                onClick={() => setActivePin(pin)}
                onMouseEnter={() => setActivePin(pin)}
              >
                {/* Clickable Pin Pill */}
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl shadow-float transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-dark text-white ring-4 ring-brand-orange/30 scale-105'
                      : 'bg-white/95 text-brand-dark hover:bg-white hover:scale-102 border border-brand-border'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isActive ? 'bg-brand-orange animate-ping' : 'bg-brand-orange'
                    }`}
                  />
                  <div className="text-left">
                    <span className="text-xs font-bold block leading-tight">
                      {pin.name}
                    </span>
                    <span
                      className={`text-[10px] block leading-none ${
                        isActive ? 'text-brand-orange font-semibold' : 'text-brand-muted'
                      }`}
                    >
                      {pin.homesCount} homes
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Floating Neighborhood Preview Card (Exact Replica of Video Frame 10 & 12) */}
          <div className="absolute top-6 right-6 sm:top-10 sm:right-10 z-30 w-72 sm:w-84 md:w-92">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePin.id}
                initial={{ opacity: 0, y: 15, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="p-5 sm:p-6 rounded-3xl bg-white shadow-float border border-white/80"
              >
                {/* Neighborhood Photo */}
                <div className="w-full h-36 sm:h-44 rounded-2xl overflow-hidden mb-4 shadow-soft">
                  <img
                    src={activePin.image}
                    alt={activePin.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Region Tag */}
                <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-brand-orange block mb-1">
                  {activePin.code} · {activePin.region}
                </span>

                {/* Title */}
                <h3 className="font-serif text-2xl sm:text-3xl text-brand-dark font-medium mb-3">
                  {activePin.name}
                </h3>

                {/* Spec badges */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-light text-brand-dark">
                    {activePin.homesCount} homes
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-orange/10 text-brand-orange">
                    {activePin.villasCount} villas
                  </span>
                </div>

                {/* Description */}
                <p className="text-brand-muted text-xs sm:text-sm leading-relaxed mb-5">
                  {activePin.summary}
                </p>

                {/* Link to Listings */}
                <a
                  href="#properties"
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-dark hover:text-brand-orange transition-colors group"
                >
                  <span>View {activePin.homesCount} homes</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Left Quick Hint */}
          <div className="absolute bottom-5 left-5 z-20 hidden sm:flex items-center gap-2 glass-panel px-3.5 py-1.5 rounded-full text-xs font-medium text-brand-dark/80 shadow-soft">
            <MapPin className="w-3.5 h-3.5 text-brand-orange" />
            <span>Hover or tap any pin to explore neighborhood</span>
          </div>
        </div>
      </div>
    </section>
  );
};
