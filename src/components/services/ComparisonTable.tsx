import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { X, Check } from 'lucide-react';

export const ComparisonTable: React.FC<{ onTalkToAgent?: () => void }> = ({ onTalkToAgent }) => {
  const comparisonRows = [
    {
      service: 'Pricing',
      alone: 'Guesswork from online estimates',
      villanest: 'Priced from live sold comps on your street'
    },
    {
      service: 'Marketing',
      alone: 'Phone photos and one portal',
      villanest: 'Pro photos, 3D tour and every major portal'
    },
    {
      service: 'Viewings',
      alone: 'Weekday evenings around your job',
      villanest: 'Open houses and booked private tours'
    },
    {
      service: 'Offers & paperwork',
      alone: 'Negotiating alone with the buyer’s agent',
      villanest: 'Offer review, negotiation and closing handled'
    },
    {
      service: 'Average days to offer',
      alone: '38 days',
      villanest: '18 days'
    },
    {
      service: 'Sale to list price',
      alone: '97.2%',
      villanest: '101.4%'
    }
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-brand-light border-t border-brand-border/60">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">Property Management & HOA</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Selling alone vs. VillaNest
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-brand-muted text-sm sm:text-base max-w-sm leading-relaxed">
              What changes when a local agent sells your home: better pricing, more buyers and far less stress.
            </p>
            <Button size="md" withArrow={true} onClick={onTalkToAgent}>
              TALK TO AN AGENT
            </Button>
          </div>
        </div>

        {/* Comparison Table (Exact frame 04 styling) */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-card border border-brand-border">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-brand-border bg-brand-light/60">
                  <th className="py-5 px-6 sm:px-8 text-xs font-bold uppercase tracking-wider text-brand-muted w-1/4">
                    Service
                  </th>
                  <th className="py-5 px-6 sm:px-8 text-xs font-bold uppercase tracking-wider text-brand-muted w-3/8">
                    Selling It Yourself
                  </th>
                  <th className="py-5 px-6 sm:px-8 text-xs font-bold uppercase tracking-wider text-white bg-[#18181b] w-3/8 rounded-t-2xl">
                    With VillaNest
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/60 text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 1 ? 'bg-brand-sand/20' : 'bg-white'}>
                    <td className="py-5 px-6 sm:px-8 font-serif text-base sm:text-lg font-medium text-brand-dark">
                      {row.service}
                    </td>
                    <td className="py-5 px-6 sm:px-8 text-brand-muted flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-red-50 text-red-400 flex items-center justify-center shrink-0">
                        <X className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span>{row.alone}</span>
                    </td>
                    <td className="py-5 px-6 sm:px-8 bg-[#18181b] text-white font-medium">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{row.villanest}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
