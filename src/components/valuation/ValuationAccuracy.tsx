import React from 'react';
import { Star } from 'lucide-react';

export const ValuationAccuracy: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-brand-border/60">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span>ACCURACY</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark">
            Numbers you can plan on
          </h2>
        </div>
        <p className="text-sm text-brand-muted max-w-md font-light leading-relaxed">
          We track every valuation against the final sale price, so you know how much to trust the number.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column: Testimonial Photo Card matching Video Frame 07 */}
        <div className="lg:col-span-6 rounded-3xl overflow-hidden relative min-h-[420px] bg-brand-dark flex flex-col justify-end p-7 sm:p-8 text-white shadow-xl group">
          <img
            src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adf19140566d2247d6b6f0e_home%2520(5).webp"
            alt="Westlake Hills Home"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
            }}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/60 to-transparent" />

          <div className="relative z-10 space-y-4">
            {/* 5 Orange Stars */}
            <div className="flex items-center gap-1 text-brand-orange">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-brand-orange" />
              ))}
            </div>

            <p className="font-serif text-xl sm:text-2xl font-light italic leading-snug">
              “Their valuation was within $6,000 of what we sold for, and we had three offers in the first weekend.”
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs">
                JR
              </div>
              <div className="text-xs">
                <span className="font-bold text-white block">Jonah R.</span>
                <span className="text-white/70 text-[11px]">Sold in Westlake Hills · 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Copy & 3 Stats Cards */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-4 text-brand-muted text-sm leading-relaxed font-light">
            <p className="text-brand-dark font-medium text-base">
              Every estimate is checked against the final sale price.
            </p>
            <p>
              Our agents price homes from what actually sold on your street, not from an algorithm. Each report shows the comparable sales, the adjustments we made and a suggested list price, so you can see exactly how we got there.
            </p>
            <p>
              If the market shifts before you list, we update your valuation for free.
            </p>
          </div>

          {/* 3 Stats Boxes */}
          <div className="space-y-3 pt-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-brand-sand/50 border border-brand-border/70 flex items-center justify-between">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark">
                  98.7%
                </div>
                <div className="text-xs text-brand-muted font-light mt-0.5">
                  of valuations land within 3% of the final sale price
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-brand-sand/50 border border-brand-border/70 flex items-center justify-between">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark">
                  1,240
                </div>
                <div className="text-xs text-brand-muted font-light mt-0.5">
                  Austin homes valued since 2016
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-brand-sand/50 border border-brand-border/70 flex items-center justify-between">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark">
                  48 hrs
                </div>
                <div className="text-xs text-brand-muted font-light mt-0.5">
                  average time from request to written report
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
