import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import case1Before from '../../assets/case-1-before.webp';
import case1After from '../../assets/case-1-after.webp';
import case2Before from '../../assets/case-2-before.webp';
import case2After from '../../assets/case-2-after.webp';
import case3Before from '../../assets/case-3-before.webp';
import case3After from '../../assets/case-3-after.webp';

interface ResultCase {
  id: string;
  location: string;
  headline: string;
  story: string;
  beforeImg: string;
  afterImg: string;
  stats: { value: string; label: string }[];
}

const CASES: ResultCase[] = [
  {
    id: 'case-1',
    location: 'Westlake Hills',
    headline: 'From 6 months stagnant to 11 days under contract',
    story: 'Previously listed with another broker for 180 days with no offers. VillaNest staged the terrace, shot 4K cinematic video and refreshed pricing to attract 4 cash offers.',
    beforeImg: case1Before,
    afterImg: case1After,
    stats: [
      { value: '11 days', label: 'Days on market' },
      { value: '+$115k', label: 'Over original reserve' },
      { value: '4 offers', label: 'Qualified buyers' }
    ]
  },
  {
    id: 'case-2',
    location: 'Downtown Austin',
    headline: 'Modern loft renovated & leased at 14% higher yield',
    story: 'Owner lived out of state and needed hands-off care. We completed turnkey kitchen improvements and placed a corporate tenant on a 2-year lease.',
    beforeImg: case2Before,
    afterImg: case2After,
    stats: [
      { value: '14%', label: 'Rental yield increase' },
      { value: '9 days', label: 'From listing to deposit' },
      { value: '24 mo', label: 'Lease term secured' }
    ]
  },
  {
    id: 'case-3',
    location: 'Barton Creek',
    headline: 'Family estate sold $90k above asking in 8 days',
    story: 'Empty nesters downsizing to a townhouse. Our team coordinated staging, high-touch open houses and secured an all-cash buyer with a 14-day close.',
    beforeImg: case3Before,
    afterImg: case3After,
    stats: [
      { value: '102.8%', label: 'Sale to list price' },
      { value: '8 days', label: 'Under contract' },
      { value: '0 repairs', label: 'Required by buyer' }
    ]
  }
];

export const OwnerResultsSlider: React.FC = () => {
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({
    'case-1': 50,
    'case-2': 50,
    'case-3': 50
  });

  const handleSliderChange = (id: string, val: number) => {
    setSliderPositions((prev) => ({ ...prev, [id]: val }));
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 bg-brand-light border-t border-brand-border/60">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-brand-border/60">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">Owner Results</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Real homes, real numbers
            </h2>
          </div>
          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            Three recent Austin clients: what they faced before VillaNest and what changed after. Real numbers from their closings and portal.
          </p>
        </div>

        {/* 3 Result Cards with Interactive Before/After Comparison */}
        <div className="space-y-12">
          {CASES.map((item) => {
            const pos = sliderPositions[item.id] || 50;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-brand-border shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Interactive Before/After Split Viewer (Left) */}
                <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[4/3] bg-brand-sand select-none group">
                  {/* After Image (Full background) */}
                  <img
                    src={item.afterImg}
                    alt="After VillaNest"
                    loading="eager"
                    decoding="sync"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Before Image (Crisp unstretched clipPath overlay) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                  >
                    <img
                      src={item.beforeImg}
                      alt="Before VillaNest"
                      loading="eager"
                      decoding="sync"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Vertical Divider Bar */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none z-20"
                    style={{ left: `${pos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-[10px] font-bold text-brand-dark cursor-ew-resize">
                      ❮❯
                    </div>
                  </div>

                  {/* Floating Labels */}
                  <div className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-black/60 text-white backdrop-blur-md">
                    Before
                  </div>
                  <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-brand-orange text-white shadow-soft">
                    After
                  </div>

                  {/* Transparent Drag Input Overlay */}
                  <input
                    type="range"
                    min="5"
                    max="95"
                    value={pos}
                    onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    aria-label="Drag to compare before and after"
                  />
                </div>

                {/* Case Story & Metrics (Right) */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-orange block mb-2">
                      {item.location}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif text-brand-dark font-medium mb-3">
                      {item.headline}
                    </h3>
                    <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                      {item.story}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-brand-border/60">
                    {item.stats.map((s, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-brand-light text-center sm:text-left">
                        <span className="font-serif text-xl sm:text-2xl font-bold text-brand-dark block">
                          {s.value}
                        </span>
                        <span className="text-[11px] text-brand-muted block mt-0.5 leading-tight">
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
