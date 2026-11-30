import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroBg from '../../assets/hero-sunset-villa.webp';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll-driven parallax: image slowly zooms in as user scrolls down
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Background scales from 1.08 → 1.18 and shifts up slightly as we scroll
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  // Text fades out and rises as we scroll away
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-18%']);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[640px] flex flex-col justify-center items-center overflow-hidden bg-brand-dark"
    >
      {/* ── Background with scroll-driven parallax zoom ── */}
      <motion.div
        className="absolute inset-0 z-0 w-full h-full"
        style={{ scale: bgScale, y: bgY }}
      >
        <img
          src={heroBg}
          alt="Luxury Villa Sunset Pool"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25 pointer-events-none" />
      </motion.div>

      {/* ── Center Editorial Typography ── */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4"
      >
        {/* Eyebrow — DISCOVER LUXURY — with flanking lines */}
        <motion.div
          initial={{ opacity: 0, y: -20, letterSpacing: '0.28em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.42em' }}
          transition={{ duration: 2.2, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
          className="flex items-center gap-4 mb-4"
        >
          <div className="w-12 sm:w-20 h-px bg-white/55" />
          <span className="text-white/90 text-[11px] sm:text-sm font-sans font-semibold tracking-[0.42em] uppercase drop-shadow-sm">
            Discover Luxury
          </span>
          <div className="w-12 sm:w-20 h-px bg-white/55" />
        </motion.div>

        {/* VILLAS — massive Fraunces serif headline with slow, elegant luxury ease */}
        <motion.h1
          initial={{ opacity: 0, y: 56, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 2.6, delay: 0.55, ease: [0.19, 1, 0.22, 1] }}
          className="font-serif text-[5.5rem] sm:text-[8rem] md:text-[11rem] lg:text-[13rem] font-medium text-white tracking-tight drop-shadow-2xl select-none leading-none"
        >
          Villas
        </motion.h1>

        {/* Thin underline accent smoothly expanding */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 2.2, delay: 1.1, ease: [0.19, 1, 0.22, 1] }}
          className="origin-center w-20 sm:w-28 h-[1.5px] bg-white/60 rounded-full mt-5"
        />
      </motion.div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-light via-transparent to-transparent pointer-events-none z-20" />
    </section>
  );
};
