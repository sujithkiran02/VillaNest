import React from 'react';
import { Badge } from '../ui/Badge';
import { ShieldCheck, Tag, FileText, Clock } from 'lucide-react';

export const GuaranteesSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-brand-light border-t border-brand-border/60">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-brand-border/60">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">Our Guarantees</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Promises we put in writing
            </h2>
          </div>
          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            Every buying, selling and management agreement includes these four promises. If we miss one, we make it right at our cost.
          </p>
        </div>

        {/* Guarantees Layout (Matching Frame 08) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Big Featured Dark Guarantee Card (Left) */}
          <div className="lg:col-span-7 bg-[#18181b] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between shadow-xl border border-white/10">
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <ShieldCheck className="w-6 h-6 text-brand-orange" />
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/90 border border-white/20">
                  Most valued by sellers
                </span>
              </div>

              <div className="pt-8">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-3">
                  60-Day Easy-Exit Guarantee
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-white font-medium leading-snug">
                  Not happy in the first 60 days? Cancel your agreement with zero penalty.
                </h3>
              </div>
            </div>

            <p className="text-white/60 text-xs sm:text-sm pt-8 border-t border-white/10 mt-8 relative z-10 leading-relaxed">
              We earn your business every week. If you feel our marketing, pricing advice or communication isn’t what we promised, you can walk away anytime with no fees owed.
            </p>

            {/* Subtle background glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* 3 Right Stat Guarantee Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Card 1: $0 No upfront fees */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-border shadow-soft flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-brand-sand flex items-center justify-center text-brand-dark mb-2">
                  <Tag className="w-4 h-4 text-brand-orange" />
                </div>
                <h4 className="font-serif text-xl font-medium text-brand-dark">
                  No upfront fees
                </h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  You pay nothing until your home sells or you get the keys.
                </p>
              </div>
              <span className="font-serif text-3xl font-bold text-brand-dark shrink-0">
                $0
              </span>
            </div>

            {/* Card 2: 48h Written price plan */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-border shadow-soft flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-brand-sand flex items-center justify-center text-brand-dark mb-2">
                  <FileText className="w-4 h-4 text-brand-orange" />
                </div>
                <h4 className="font-serif text-xl font-medium text-brand-dark">
                  Written price plan
                </h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  A written price range and launch plan within 48 hours of your first call.
                </p>
              </div>
              <span className="font-serif text-3xl font-bold text-brand-dark shrink-0">
                48h
              </span>
            </div>

            {/* Card 3: 30 days Leased in 30 days */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-border shadow-soft flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-brand-sand flex items-center justify-center text-brand-dark mb-2">
                  <Clock className="w-4 h-4 text-brand-orange" />
                </div>
                <h4 className="font-serif text-xl font-medium text-brand-dark">
                  Leased in 30 days
                </h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  If we don’t place a qualified tenant in 30 days, your first month of management is free.
                </p>
              </div>
              <span className="font-serif text-3xl font-bold text-brand-dark shrink-0">
                30d
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
