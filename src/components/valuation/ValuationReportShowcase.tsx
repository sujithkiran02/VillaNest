import React from 'react';
import { DollarSign, Home, TrendingUp, CheckCircle2 } from 'lucide-react';

export const ValuationReportShowcase: React.FC = () => {
  const features = [
    {
      icon: DollarSign,
      title: 'Written value range',
      desc: 'A clear price range with a suggested list price, explained line by line.'
    },
    {
      icon: Home,
      title: "Your street's sold comps",
      desc: 'The closest recent sales, adjusted for size, condition and upgrades.'
    },
    {
      icon: TrendingUp,
      title: 'Market timing advice',
      desc: 'How fast homes like yours are selling and the best weeks to list.'
    },
    {
      icon: CheckCircle2,
      title: 'Prep tips that pay',
      desc: 'The small fixes that add value, and the ones to skip.'
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-brand-border/60">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Sample Valuation Report Mockup Card matching Video Frame 03 */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-lg rounded-3xl bg-brand-sand/60 border border-brand-border/80 p-4 sm:p-5 shadow-2xl">
            <div className="rounded-2xl bg-white p-6 sm:p-7 border border-brand-border/60 shadow-sm space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-brand-border/60 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block">
                    VALUATION REPORT
                  </span>
                  <h4 className="font-serif font-bold text-lg text-brand-dark">
                    1802 Oak Hollow Drive
                  </h4>
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-orange text-white text-[11px] font-bold tracking-wider uppercase shadow-sm">
                  VILLANEST
                </span>
              </div>

              {/* Estimated Value */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">
                  ESTIMATED MARKET VALUE
                </span>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark mt-1">
                  $842K – $878K
                </div>

                {/* Range Bar */}
                <div className="mt-4 space-y-1.5">
                  <div className="relative w-full h-2 rounded-full bg-brand-sand overflow-hidden">
                    <div className="absolute left-[30%] right-[30%] top-0 bottom-0 bg-brand-orange rounded-full" />
                  </div>
                  <div className="flex justify-between text-[11px] font-medium text-brand-muted">
                    <span>$800K</span>
                    <span className="text-brand-orange font-bold">Suggested list: $849K</span>
                    <span>$920K</span>
                  </div>
                </div>
              </div>

              {/* Closest Sold Comps */}
              <div className="space-y-3 pt-3 border-t border-brand-border/60">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">
                  CLOSEST SOLD COMPS
                </span>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-brand-sand/40 text-xs">
                    <div>
                      <div className="font-medium text-brand-dark">1716 Oak Hollow Dr</div>
                      <div className="text-[11px] text-brand-muted">0.1 mi · Sold Sep 2026</div>
                    </div>
                    <span className="font-bold text-brand-dark font-mono text-sm">$861,000</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-brand-sand/40 text-xs">
                    <div>
                      <div className="font-medium text-brand-dark">2004 Ridgeview Ln</div>
                      <div className="text-[11px] text-brand-muted">0.3 mi · Sold Aug 2026</div>
                    </div>
                    <span className="font-bold text-brand-dark font-mono text-sm">$848,500</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-brand-sand/40 text-xs">
                    <div>
                      <div className="font-medium text-brand-dark">1930 Cedar Bend Ct</div>
                      <div className="text-[11px] text-brand-muted">0.4 mi · Sold Jul 2026</div>
                    </div>
                    <span className="font-bold text-brand-dark font-mono text-sm">$872,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Features List matching Video Frame 04 */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span>WHAT YOU'LL GET</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark leading-tight">
            A real report, <br />
            <span className="italic font-normal">not a guess</span>
          </h2>

          <div className="space-y-6 pt-2 divide-y divide-brand-border/60">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={`flex items-start gap-4 ${idx > 0 ? 'pt-6' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg text-brand-dark">{item.title}</h4>
                    <p className="text-sm text-brand-muted font-light leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
