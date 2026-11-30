import React from 'react';
import { Edit3, Compass, Mail } from 'lucide-react';

export const ValuationThreeSteps: React.FC = () => {
  const steps = [
    {
      num: '01',
      time: '2 MINUTES',
      title: 'Tell us about your home',
      desc: 'Share the address, size and any upgrades in the short form above.',
      icon: Edit3,
      isDark: false
    },
    {
      num: '02',
      time: 'WITHIN 24 HOURS',
      title: 'We study your street',
      desc: 'An agent pulls sold, pending and active homes nearby and visits if needed.',
      icon: Compass,
      isDark: false
    },
    {
      num: '03',
      time: 'WITHIN 48 HOURS',
      title: 'Get your report',
      desc: 'A written valuation and pricing plan in your inbox, plus a call to walk you through it.',
      icon: Mail,
      isDark: true
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-brand-border/60">
      <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
          <span>HOW IT WORKS</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark">
          Three steps, 48 hours
        </h2>
        <p className="text-sm text-brand-muted font-light leading-relaxed">
          No sign-up, no automated estimate. A licensed local agent prepares every report by hand.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.num}
              className={`p-7 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                st.isDark
                  ? 'bg-brand-dark text-white border-brand-dark shadow-xl'
                  : 'bg-white text-brand-dark border-brand-border/70 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      st.isDark ? 'bg-brand-orange text-white' : 'bg-brand-sand text-brand-dark'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`font-serif text-3xl font-bold ${
                      st.isDark ? 'text-brand-orange' : 'text-brand-sand/80'
                    }`}
                  >
                    {st.num}
                  </span>
                </div>

                <div
                  className={`text-[10px] font-bold tracking-wider uppercase mb-1.5 ${
                    st.isDark ? 'text-brand-orange' : 'text-brand-orange'
                  }`}
                >
                  {st.time}
                </div>

                <h3 className="font-serif text-2xl font-normal mb-3">
                  {st.title}
                </h3>
              </div>

              <p
                className={`text-xs leading-relaxed font-light ${
                  st.isDark ? 'text-white/80' : 'text-brand-muted'
                }`}
              >
                {st.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
