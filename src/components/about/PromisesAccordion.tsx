import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ArrowRight, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface PromiseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

const PROMISES_DATA: PromiseItem[] = [
  {
    id: 'truly-local',
    number: '01',
    title: 'Truly local',
    description: 'Every agent and property manager lives in the neighbourhoods they serve, so advice comes from knowing the street, not a spreadsheet.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    tags: ['AUSTIN-BASED AGENTS', 'STREET-LEVEL ADVICE']
  },
  {
    id: 'open-books',
    number: '02',
    title: 'Open books',
    description: 'Flat published fees for sellers, zero surprise charges at closing, and 0% markup on vendor repairs. What you see is what you pay.',
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    tags: ['FLAT PUBLISHED FEES', '0% REPAIR MARKUP']
  },
  {
    id: 'one-team',
    number: '03',
    title: 'One team',
    description: 'One licensed agent stays with you from the first tour to closing keys, backed by in-house property managers ready when you close.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    tags: ['SINGLE DEDICATED AGENT', 'IN-HOUSE CARE']
  },
  {
    id: 'always-on',
    number: '04',
    title: 'Always on',
    description: '24/7 emergency dispatch, prompt under-24-hour response on all inquiries, and direct messaging through your owner portal.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    tags: ['24/7 EMERGENCY LINE', '< 24H RESPONSE']
  }
];

export const PromisesAccordion: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(PROMISES_DATA[0].id);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">What We Believe</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Four promises we always keep
            </h2>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              The way we work hasn't changed since our first sale. Hover a promise to see what it means for you.
            </p>
          </div>

          <Button variant="dark" size="md" withArrow={true}>
            MEET OUR AGENTS
          </Button>
        </div>

        {/* 
          Interactive Expanding Cards (Exact Replica of Video Frames 12–19)
          Hovering or clicking any card smoothly expands it while others collapse slightly.
        */}
        <div className="flex flex-col lg:flex-row gap-4 h-[600px] sm:h-[650px] w-full">
          {PROMISES_DATA.map((promise) => {
            const isActive = activeId === promise.id;

            return (
              <motion.div
                key={promise.id}
                layout
                onClick={() => setActiveId(promise.id)}
                onMouseEnter={() => setActiveId(promise.id)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out flex flex-col justify-between p-6 sm:p-8 ${
                  isActive
                    ? 'lg:flex-[2.4] shadow-float ring-2 ring-brand-orange/20'
                    : 'lg:flex-[1] shadow-soft opacity-85 hover:opacity-100'
                }`}
              >
                {/* Background Image with Dark Vignette */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={promise.image}
                    alt={promise.title}
                    className="w-full h-full object-cover object-center filter brightness-[0.7]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 pointer-events-none" />
                </div>

                {/* Top Row: Number & Action Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white font-mono text-xs font-bold flex items-center justify-center border border-white/20">
                    {promise.number}
                  </span>

                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-brand-orange text-white rotate-0 shadow-soft'
                        : 'bg-white/20 text-white/80 backdrop-blur-md border border-white/20'
                    }`}
                  >
                    {isActive ? <ArrowRight className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div className="relative z-10 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-tight">
                    {promise.title}
                  </h3>

                  {/* Expandable Paragraph & Tags */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 pt-1"
                    >
                      <p className="text-white/85 text-xs sm:text-sm leading-relaxed">
                        {promise.description}
                      </p>

                      <div className="flex items-center gap-2 flex-wrap pt-1">
                        {promise.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/15 backdrop-blur-md text-white border border-white/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
