import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface ValuationFAQProps {
  onNavigateContact?: () => void;
}

export const ValuationFAQ: React.FC<ValuationFAQProps> = ({ onNavigateContact }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is the valuation really free?',
      a: 'Yes. There’s no fee and no obligation. Most owners use it to plan their next step, whether that’s selling now, renting out or waiting for a better market.'
    },
    {
      q: 'How is this different from an online estimate?',
      a: 'Online tools guess from public records. A local agent checks your actual upgrades, condition and the sales on your street, then explains the number in writing.'
    },
    {
      q: 'Do I have to list with VillaNest afterwards?',
      a: 'No. The report is yours to keep. If you decide to sell, we’d love to help, but there’s no contract and no follow-up pressure.'
    },
    {
      q: 'Can you value a rental or investment property?',
      a: 'Yes. Choose “Rent it out” in the form and we’ll add a rent estimate, likely yield and comparable leases nearby.'
    },
    {
      q: 'Will an agent need to visit my home?',
      a: 'Not always. Most reports are prepared from your answers and recent sales. For unique or heavily renovated homes, we may ask for a short visit.'
    },
    {
      q: 'How long is the valuation valid for?',
      a: 'Austin prices move quickly, so we treat a report as current for about 90 days. We’re happy to refresh it for free after that.'
    }
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-brand-border/60">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Header & Support Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
              <span>FAQ</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark">
              Valuation questions
            </h2>
            <p className="text-sm text-brand-muted font-light leading-relaxed">
              Straight answers about how our free home valuations work, what they cost and what happens next.
            </p>
          </div>

          {/* Support Callout Card */}
          <div className="p-6 rounded-3xl bg-brand-dark text-white space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
                  src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adf50f24926463d18b5649e_agent%2520(2).webp"
                  alt="Agent"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
                  }}
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
                  src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adf50e2b623e5fa2a7d71e0_agent%2520(6).webp"
                  alt="Agent"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80';
                  }}
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
                  src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adf50e2222165de3d2d22c7_agent%2520(7).webp"
                  alt="Agent"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80';
                  }}
                />
              </div>
              <div className="text-xs text-white/90">
                <span className="font-semibold block">12 local agents</span>
                <span className="text-emerald-400 text-[11px]">Replies in under 24h</span>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg text-white mb-1">
                Still have a question?
              </h4>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Send it to our team and a local agent will reply within one business day.
              </p>
            </div>

            <button
              onClick={onNavigateContact}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-orange hover:text-white transition-colors cursor-pointer"
            >
              <span>Ask us anything →</span>
            </button>
          </div>
        </div>

        {/* Right Column: Accordion Items */}
        <div className="lg:col-span-7 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-brand-border/70 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-brand-orange font-mono">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-brand-dark">
                      {faq.q}
                    </h3>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-brand-sand flex items-center justify-center text-brand-dark shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-brand-muted font-light leading-relaxed border-t border-brand-border/40">
                    <p className="pl-7">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
