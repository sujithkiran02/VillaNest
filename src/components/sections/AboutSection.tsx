import React, { useRef } from 'react';
import { Badge } from '../ui/Badge';
import { Video, MapPin, Eye } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroSunsetVilla from '../../assets/hero-sunset-villa.webp';

export const AboutSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  // Track scroll progress through this 220vh track
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end']
  });

  // Scroll-driven door transformation:
  // As user swipes up on the trackpad (scrolls down):
  // 1. Cards fade out smoothly (0.05 -> 0.35)
  // 2. Left half slides completely to the left (-102%)
  // 3. Right half slides completely to the right (+102%)
  // 4. Background video subtly scales up for cinematic depth
  const leftDoorX = useTransform(scrollYProgress, [0.08, 0.75], ['0%', '-103%']);
  const rightDoorX = useTransform(scrollYProgress, [0.08, 0.75], ['0%', '103%']);
  const cardsOpacity = useTransform(scrollYProgress, [0.05, 0.32], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0.08, 0.85], [1, 1.1]);
  const hintOpacity = useTransform(scrollYProgress, [0.02, 0.2], [1, 0]);

  return (
    <section id="about" className="relative w-full bg-brand-light pt-20">
      {/* Top Section Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-4 flex-wrap">
              <Badge variant="orange">About VillaNest</Badge>

              {/* Satisfaction Rating Pill */}
              <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-brand-border shadow-soft">
                <div className="flex -space-x-1.5 overflow-hidden">
                  <img
                    className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover"
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80"
                    alt="Team member"
                  />
                  <img
                    className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover"
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
                    alt="Team member"
                  />
                  <img
                    className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover"
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80"
                    alt="Team member"
                  />
                </div>
                <span className="text-xs font-bold text-brand-dark">98%</span>
                <span className="text-[11px] text-brand-muted hidden sm:inline">Satisfaction</span>
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Built on local insight and honest advice
            </h2>
          </div>

          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            Since 2013, VillaNest has helped Austin families buy, sell and rent homes. One local agent stays with you from first viewing to final keys, and every listing is visited, filmed and checked in person before it goes live.
          </p>
        </div>
      </div>

      {/* 
        Scroll-Driven Split Door / Curtain Reveal Feature (Matching Video Clip)
        Track length: 220vh gives comfortable scroll distance on the trackpad.
        Stage: sticky at top-[8vh] with luxury rounded corners.
      */}
      <div ref={trackRef} className="relative w-full h-[220vh]">
        <div className="sticky top-[8vh] sm:top-[10vh] max-w-6xl mx-auto px-4 sm:px-6 w-full h-[78vh] sm:h-[82vh] min-h-[520px] max-h-[780px]">
          <div className="relative w-full h-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl bg-brand-dark border border-white/20 ring-1 ring-black/10">
            {/* 
              Layer 1: The Interior Video / Spatial Panorama Revealed Behind 
            */}
            <motion.div
              style={{ scale: videoScale }}
              className="absolute inset-0 z-0 w-full h-full"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b%2F6ae050b5e8bbc9ad012dda68_Drone_video_of_luxury_villa_1080p_20261027131558_poster.0000000.jpg"
                className="w-full h-full object-cover object-center"
              >
                <source
                  src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b%2F6ae050b5e8bbc9ad012dda68_Drone_video_of_luxury_villa_1080p_20261027131558_mp4.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
            </motion.div>

            {/* 
              Layer 2: Left Sliding Door Panel 
              (Sliding to -103% as you scroll down)
            */}
            <motion.div
              style={{ x: leftDoorX }}
              className="absolute inset-y-0 left-0 w-1/2 z-20 overflow-hidden will-change-transform"
            >
              {/* Left half image scaled 200% and aligned left */}
              <div className="relative w-[200%] h-full">
                <img
                  src={heroSunsetVilla}
                  alt="Villa Exterior Left"
                  loading="eager"
                  className="w-full h-full object-cover object-left"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
              </div>

              {/* Bottom Left Feature Card: Aerial home tours */}
              <motion.div
                style={{ opacity: cardsOpacity }}
                className="absolute bottom-6 left-6 z-30 max-w-xs p-5 rounded-2xl dark-glass shadow-float text-white"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                    <Video className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif text-lg font-medium text-white">
                    Aerial home tours
                  </h4>
                </div>
                <div className="w-5 h-0.5 bg-brand-orange rounded-full mb-2" />
                <p className="text-white/75 text-xs leading-relaxed">
                  Every villa is filmed from the air and walked room by room before it lists.
                </p>
              </motion.div>

              {/* Vertical center edge shadow */}
              <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-black/30 to-transparent pointer-events-none" />
            </motion.div>

            {/* 
              Layer 3: Right Sliding Door Panel 
              (Sliding to +103% as you scroll down)
            */}
            <motion.div
              style={{ x: rightDoorX }}
              className="absolute inset-y-0 right-0 w-1/2 z-20 overflow-hidden will-change-transform"
            >
              {/* Right half image scaled 200% and offset left */}
              <div className="relative w-[200%] h-full -translate-x-1/2">
                <img
                  src={heroSunsetVilla}
                  alt="Villa Exterior Right"
                  loading="eager"
                  className="w-full h-full object-cover object-right"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
              </div>

              {/* Top Right Feature Card: Local in 12 areas */}
              <motion.div
                style={{ opacity: cardsOpacity }}
                className="absolute top-6 right-6 z-30 max-w-xs p-5 rounded-2xl dark-glass shadow-float text-white"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif text-lg font-medium text-white">
                    Local in 12 areas
                  </h4>
                </div>
                <div className="w-5 h-0.5 bg-brand-orange rounded-full mb-2" />
                <p className="text-white/75 text-xs leading-relaxed">
                  From Westlake to Lake Travis, our agents live in the neighbourhoods they sell.
                </p>
              </motion.div>

              {/* Vertical center edge shadow */}
              <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-black/30 to-transparent pointer-events-none" />
            </motion.div>

            {/* 
              Center Seam Indicator:
              A subtle warm light bar where the doors meet, fading as doors part
            */}
            <motion.div
              style={{ opacity: hintOpacity }}
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-brand-orange/70 z-25 shadow-glow"
            />

            {/* Bottom Scroll Hint Pill */}
            <motion.div
              style={{ opacity: hintOpacity }}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 glass-panel px-4 py-2 rounded-full text-xs font-semibold text-brand-dark shadow-soft flex items-center gap-2"
            >
              <Eye className="w-3.5 h-3.5 text-brand-orange" />
              <span>Scroll on trackpad to step inside</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
