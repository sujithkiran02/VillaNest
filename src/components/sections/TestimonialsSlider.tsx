import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { TESTIMONIALS_DATA } from '../../data/mockData';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import testimonialsBg from '../../assets/contact-hero.webp';

export const TestimonialsSlider: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevReview = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS_DATA[activeIdx];

  // Helper to get relative offset for neighboring cards
  const getIndex = (offset: number) => {
    return (activeIdx + offset + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length;
  };

  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 overflow-hidden bg-brand-dark">
      {/* Background Twilight Villa Image with Dark Overlay - Instant Local Asset */}
      <div className="absolute inset-0 z-0">
        <img
          src={testimonialsBg}
          alt="Villa at dusk"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center filter brightness-[0.4] blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/80" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <Badge variant="dark" className="border-white/20">
            Client Stories
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-serif text-white leading-[1.15]">
            Loved by buyers and sellers
          </h2>
          <p className="text-white/70 text-sm sm:text-base">
            Over 230 families and property investors trust VillaNest for honest guidance and record-breaking outcomes.
          </p>
        </div>

        {/* 3D Frosted Glass Carousel Showcase (Exact Replica of Video Frame 18) */}
        <div className="relative flex items-center justify-center min-h-[380px] sm:min-h-[420px]">
          {/* Left Blurred Neighbor Card */}
          <div
            onClick={prevReview}
            className="hidden lg:block absolute left-4 w-80 p-6 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 text-white/60 shadow-2xl cursor-pointer scale-90 -rotate-3 transition-all duration-300 hover:scale-95 hover:text-white/80"
          >
            <div className="flex gap-1 text-brand-orange mb-3 opacity-60">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="font-serif text-base line-clamp-3 mb-4 italic">
              "{TESTIMONIALS_DATA[getIndex(-1)].quote}"
            </p>
            <div className="flex items-center gap-2.5">
              <img
                src={TESTIMONIALS_DATA[getIndex(-1)].avatar}
                alt=""
                className="w-8 h-8 rounded-full object-cover grayscale"
              />
              <span className="text-xs font-semibold">{TESTIMONIALS_DATA[getIndex(-1)].author}</span>
            </div>
          </div>

          {/* Center Active Focused White Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              className="relative z-20 w-full max-w-xl p-7 sm:p-10 rounded-3xl bg-white shadow-float border border-white/80 text-brand-dark"
            >
              {/* 5 Orange Stars */}
              <div className="flex items-center gap-1.5 text-brand-orange mb-6">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current stroke-none" />
                ))}
              </div>

              {/* Quote in Fraunces serif */}
              <blockquote className="font-serif text-xl sm:text-2xl text-brand-dark leading-snug mb-8">
                "{activeTestimonial.quote}"
              </blockquote>

              {/* Author & Avatar */}
              <div className="flex items-center justify-between pt-6 border-t border-brand-border">
                <div className="flex items-center gap-3.5">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.author}
                    className="w-12 h-12 rounded-full object-cover shadow-soft ring-2 ring-brand-orange/20"
                  />
                  <div>
                    <h4 className="font-serif text-base font-bold text-brand-dark">
                      {activeTestimonial.author}
                    </h4>
                    <p className="text-xs text-brand-muted">
                      {activeTestimonial.role} · <span className="text-brand-orange font-medium">{activeTestimonial.location}</span>
                    </p>
                  </div>
                </div>

                {/* Navigation arrows */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevReview}
                    className="w-9 h-9 rounded-full bg-brand-light hover:bg-brand-sand text-brand-dark flex items-center justify-center transition-colors"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextReview}
                    className="w-9 h-9 rounded-full bg-brand-dark hover:bg-black text-white flex items-center justify-center transition-colors shadow-soft"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Blurred Neighbor Card */}
          <div
            onClick={nextReview}
            className="hidden lg:block absolute right-4 w-80 p-6 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 text-white/60 shadow-2xl cursor-pointer scale-90 rotate-3 transition-all duration-300 hover:scale-95 hover:text-white/80"
          >
            <div className="flex gap-1 text-brand-orange mb-3 opacity-60">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="font-serif text-base line-clamp-3 mb-4 italic">
              "{TESTIMONIALS_DATA[getIndex(1)].quote}"
            </p>
            <div className="flex items-center gap-2.5">
              <img
                src={TESTIMONIALS_DATA[getIndex(1)].avatar}
                alt=""
                className="w-8 h-8 rounded-full object-cover grayscale"
              />
              <span className="text-xs font-semibold">{TESTIMONIALS_DATA[getIndex(1)].author}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
