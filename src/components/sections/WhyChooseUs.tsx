import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SITE_METRICS } from '../../data/mockData';
import { ShieldCheck, Receipt, MapPinned } from 'lucide-react';
import { motion } from 'framer-motion';

interface WhyChooseUsProps {
  onOpenValuation?: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenValuation }) => {
  const cards = [
    {
      icon: ShieldCheck,
      title: 'Verified listings only',
      desc: 'Every home is visited, photographed and checked by our team before it goes live. No bait listings, ever.'
    },
    {
      icon: Receipt,
      title: 'Flat, published fees',
      desc: 'One flat listing fee for sellers, free for buyers and no surprise costs at closing. What you see is what you pay.'
    },
    {
      icon: MapPinned,
      title: 'Local by design',
      desc: 'Licensed agents who live in the neighbourhoods they sell, from Westlake Hills to Round Rock.'
    }
  ];

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-brand-sand/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Architectural Building with Overlaid Dark Cards */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-float bg-white">
              {/* Architecture image */}
              <img
                src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6add9f9efc1021a5c26f4775_five_floor_villa_transparent_under_1MB.webp"
                alt="Austin Modern Architecture"
                className="w-full h-[520px] sm:h-[580px] object-cover object-center"
              />

              {/* Overlaid dark glass cards */}
              <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3">
                {cards.map((c, idx) => {
                  const Icon = c.icon;
                  return (
                    <motion.div
                      key={c.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15 }}
                      className="p-4 sm:p-5 rounded-2xl dark-glass shadow-lg transition-transform duration-300 hover:translate-x-1"
                    >
                      <div className="flex items-center gap-3 mb-1.5">
                        <div className="w-7 h-7 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="font-serif text-white text-base sm:text-lg font-medium">
                          {c.title}
                        </h4>
                      </div>
                      <p className="text-white/70 text-xs sm:text-sm pl-10 leading-relaxed">
                        {c.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy, Metrics, & Valuation CTA */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <Badge variant="orange">Why Choose Us</Badge>
              <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
                Why Austin chooses VillaNest
              </h2>
              <p className="text-brand-muted text-base leading-relaxed">
                Verified homes, published fees and agents who actually live here. Four things our buyers and sellers say they could not get from a typical agency, and why most come back for their next move.
              </p>
            </div>

            {/* Three Live Stats Counters */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-brand-border shadow-soft text-center sm:text-left">
                <span className="font-serif text-2xl sm:text-4xl text-brand-dark font-medium block">
                  {SITE_METRICS.homesSold}
                </span>
                <span className="text-[11px] sm:text-xs text-brand-muted mt-1 block">
                  Homes sold in 2026
                </span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-brand-border shadow-soft text-center sm:text-left">
                <span className="font-serif text-2xl sm:text-4xl text-brand-dark font-medium block">
                  {SITE_METRICS.agentsCount}
                </span>
                <span className="text-[11px] sm:text-xs text-brand-muted mt-1 block">
                  Local agents
                </span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-brand-border shadow-soft text-center sm:text-left">
                <span className="font-serif text-2xl sm:text-4xl text-brand-dark font-medium block">
                  {SITE_METRICS.replyTime}
                </span>
                <span className="text-[11px] sm:text-xs text-brand-muted mt-1 block">
                  Reply time
                </span>
              </div>
            </div>

            {/* Action Trigger */}
            <div className="pt-2">
              <Button size="lg" onClick={onOpenValuation}>
                Get a Free Valuation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
