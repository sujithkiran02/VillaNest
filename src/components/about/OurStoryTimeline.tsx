import React, { useState, useEffect, useRef } from 'react';
import { Badge } from '../ui/Badge';
import { motion, AnimatePresence } from 'framer-motion';

interface StoryChapter {
  id: string;
  year: string;
  step: string;
  title: string;
  description: string;
  image: string;
  stats: { label: string; value: string }[];
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-2013',
    year: '2013',
    step: '01 / 04',
    title: 'The first sale',
    description: 'Tom Whitaker helps his parents sell their first home and sees how hard it is for families to get straight answers.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { value: '1', label: 'Home sold' },
      { value: '0', label: 'Hidden fees' }
    ]
  },
  {
    id: 'chapter-2016',
    year: '2016',
    step: '02 / 04',
    title: 'VillaNest opens',
    description: 'A two-person office in Round Rock opens its doors, focused on honest pricing and buyer-first advice.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { value: '2', label: 'Founders' },
      { value: '48', label: 'Homes in year one' }
    ]
  },
  {
    id: 'chapter-2020',
    year: '2020',
    step: '03 / 04',
    title: 'Management arrives',
    description: 'Clients who bought with us ask us to look after their homes, so we add rental and HOA management with dedicated owner portals.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { value: '18', label: 'Associations' },
      { value: '410', label: 'Leases managed' }
    ]
  },
  {
    id: 'chapter-2026',
    year: '2026',
    step: '04 / 04',
    title: 'Central Texas wide',
    description: '12 local licensed agents, four regional offices and over 1,850 families moved across Central Texas.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { value: '1,850+', label: 'Homes moved' },
      { value: '98%', label: 'Repeat & referral' }
    ]
  }
];

export const OurStoryTimeline: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.innerHeight * 0.45;
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setActiveIdx(idx);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeChapter = CHAPTERS[activeIdx];

  return (
    <section id="story" className="py-20 md:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Timeline Card (Exact Replica of Video Frames 4–11) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-4">
              <Badge variant="orange">Our Story</Badge>
              <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
                From one sale to 1,850 homes
              </h2>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                Every chapter started with a family who wanted moving to feel simpler. Scroll through how a single sale became Austin's most personal real estate team.
              </p>
            </div>

            {/* Dark Sticky Indicator Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-brand-dark text-white shadow-float border border-white/10 space-y-6">
              <div className="flex items-baseline justify-between">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeChapter.year}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="font-serif text-5xl sm:text-6xl font-bold text-brand-orange block leading-none"
                  >
                    {activeChapter.year}
                  </motion.span>
                </AnimatePresence>

                <span className="font-mono text-xs text-white/60 tracking-wider">
                  {activeChapter.step}
                </span>
              </div>

              {/* Connected Year Timeline Progress Bar */}
              <div className="space-y-2 pt-2">
                <div className="relative w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-brand-orange rounded-full"
                    animate={{ width: `${((activeIdx + 1) / CHAPTERS.length) * 100}%` }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                </div>

                <div className="flex justify-between text-[11px] font-mono text-white/50 pt-1">
                  {CHAPTERS.map((ch, i) => (
                    <span
                      key={ch.year}
                      className={`cursor-pointer transition-colors ${
                        i === activeIdx ? 'text-brand-orange font-bold' : 'hover:text-white/80'
                      }`}
                      onClick={() => {
                        chapterRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                    >
                      {ch.year}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story Chapter Cards (Scrolls naturally past the sticky card) */}
          <div className="lg:col-span-7 space-y-12">
            {CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.id}
                ref={(el) => (chapterRefs.current[idx] = el)}
                className={`p-6 sm:p-8 rounded-3xl bg-white border shadow-soft transition-all duration-400 space-y-6 ${
                  activeIdx === idx
                    ? 'border-brand-orange/40 shadow-float ring-2 ring-brand-orange/10'
                    : 'border-brand-border'
                }`}
              >
                {/* Header Tag and Step */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-brand-dark text-white">
                    {chapter.year}
                  </span>
                  <span className="font-mono text-xs text-brand-muted">
                    {chapter.step}
                  </span>
                </div>

                {/* Chapter Title & Description */}
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-brand-dark mb-2">
                    {chapter.title}
                  </h3>
                  <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                    {chapter.description}
                  </p>
                </div>

                {/* 2 Stats Chips */}
                <div className="grid grid-cols-2 gap-4">
                  {chapter.stats.map((s) => (
                    <div key={s.label} className="p-3.5 sm:p-4 rounded-2xl bg-brand-light">
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark block">
                        {s.value}
                      </span>
                      <span className="text-[11px] text-brand-muted block mt-0.5">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Chapter Photograph */}
                <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-brand-sand">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
