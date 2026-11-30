import React from 'react';
import { Badge } from '../ui/Badge';
import { Check } from 'lucide-react';
import serviceBuyImg from '../../assets/service-01-buy.webp';
import serviceSellImg from '../../assets/service-02-sell.webp';
import serviceRentImg from '../../assets/service-03-rent.webp';
import serviceInvestImg from '../../assets/service-04-invest.webp';
import serviceValuationImg from '../../assets/service-05-valuation.webp';
import serviceManagementImg from '../../assets/service-06-management.webp';

export interface ServiceItem {
  id: string;
  step: string;
  category: string;
  watermark: string;
  mediaBadge: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  metrics: { value: string; label: string }[];
}

export const SERVICES_STACK_DATA: ServiceItem[] = [
  {
    id: 'buy',
    step: 'SERVICE 01 / 06',
    category: 'REAL ESTATE',
    watermark: '01',
    mediaBadge: '142 homes bought with us in 2026',
    title: 'Buy a home',
    description: 'Private search alerts, guided viewings and offers backed by real sold data, so you find the right Austin home and never overpay for it.',
    image: serviceBuyImg,
    features: [
      'Off-market and pre-market access',
      'Comparable sales review before every offer',
      'Inspection, appraisal and closing handled for you' 
    ],
    metrics: [
      { value: 'Free', label: 'For buyers' },
      { value: '30–45 days', label: 'Typical search to keys' },
      { value: '4.9 ★', label: 'Buyer rating' }
    ]
  },
  {
    id: 'sell',
    step: 'SERVICE 02 / 06',
    category: 'REAL ESTATE',
    watermark: '02',
    mediaBadge: '96 homes sold with us in 2026',
    title: 'Sell a home',
    description: 'Pricing from live comparable sales, pro photos and a 3D tour, and a launch plan that brings serious buyers through the door in the first weekend.',
    image: serviceSellImg,
    features: [
      'Pricing from live comparable sales',
      'Pro photos, 3D tour and staging advice',
      'Offer review and negotiation support'
    ],
    metrics: [
      { value: '5.5%', label: 'Total listing fee' },
      { value: '18 days', label: 'Average to offer' },
      { value: '101%', label: 'Sale to list price' }
    ]
  },
  {
    id: 'rent',
    step: 'SERVICE 03 / 06',
    category: 'REAL ESTATE',
    watermark: '03',
    mediaBadge: '1,200+ renters placed since 2013',
    title: 'Rent a home',
    description: 'Verified rentals, quick viewings and a simple online application, so you find a home that fits your budget and move in without the back-and-forth.',
    image: serviceRentImg,
    features: [
      'Every rental visited and verified',
      'One application to see multiple homes',
      'Move-in walk and condition check'
    ],
    metrics: [
      { value: '0$', label: 'Application markup' },
      { value: '1,200+', label: 'Renters placed' },
      { value: '< 24h', label: 'Application response' }
    ]
  },
  {
    id: 'invest',
    step: 'SERVICE 04 / 06',
    category: 'REAL ESTATE',
    watermark: '04',
    mediaBadge: '64 investment homes bought in 2026',
    title: 'Invest in property',
    description: 'Rent estimates, yield maths and off-market deals, so every rental or flip you buy in Austin works from the first month.',
    image: serviceInvestImg,
    features: [
      'Cash-flow and yield analysis',
      'Off-market and pre-market deals',
      '1031 exchange timing support'
    ],
    metrics: [
      { value: 'Free', label: 'For investors' },
      { value: '6.4%', label: 'Average gross yield' },
      { value: '21 days', label: 'Typical search to offer' }
    ]
  },
  {
    id: 'valuation',
    step: 'SERVICE 05 / 06',
    category: 'REAL ESTATE',
    watermark: '05',
    mediaBadge: '1,240 homes valued since 2016',
    title: 'Home valuation',
    description: 'A written market value from a local agent, not an algorithm, with your street’s sold comps and a suggested list price within 48 hours.',
    image: serviceValuationImg,
    features: [
      'Written value range and list price',
      'Your street’s closest sold comps',
      'Prep tips that add real value'
    ],
    metrics: [
      { value: '$0', label: 'No obligation' },
      { value: '48h', label: 'Delivery turnaround' },
      { value: '1,240', label: 'Homes valued' }
    ]
  },
  {
    id: 'management',
    step: 'SERVICE 06 / 06',
    category: 'MANAGEMENT',
    watermark: '06',
    mediaBadge: '310 homes and 18 HOAs we look after',
    title: 'Property & HOA management',
    description: 'Tenant screening, rent collection, 24/7 maintenance and HOA board support, handled by the same local team for one flat fee.',
    image: serviceManagementImg,
    features: [
      'Tenant screening and rent by the 5th',
      '24/7 maintenance with photo reports',
      'HOA budgets, boards and resident portal'
    ],
    metrics: [
      { value: '8%', label: 'Flat management fee' },
      { value: '$12', label: 'Per door for HOAs' },
      { value: '300+', label: 'Units managed' }
    ]
  }
];

export const ServicePanels: React.FC = () => {
  return (
    <section id="services-list" className="py-20 sm:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-brand-border/60">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">What We Do</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Six services, one local team
            </h2>
          </div>
          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            Pick one service or combine them. Most clients buy or sell with us first, and some stay on for management.
          </p>
        </div>

        {/* 
          Sticky Overlapping Curtain Deck Cards (Matching Video Clip)
          Each card sticks at top-24 (sm:top-28). As the user scrolls up on trackpad,
          the next card slides up and smoothly overlaps the previous one with depth.
        */}
        <div className="relative space-y-12 sm:space-y-16 pb-20">
          {SERVICES_STACK_DATA.map((service, idx) => {
            const zIndex = (idx + 1) * 10;

            return (
              <div
                key={service.id}
                id={`service-${service.id}`}
                style={{ zIndex }}
                className="sticky top-24 sm:top-28 bg-white rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 border border-brand-border/80 shadow-[0_-12px_35px_rgba(0,0,0,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center transition-all duration-300"
              >
                {/* Media Column (Left) */}
                <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] bg-brand-sand group shadow-soft">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="eager"
                    decoding="sync"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

                  {/* Top Category Badge & Watermark Number */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/45 backdrop-blur-md text-white border border-white/20">
                      {service.category}
                    </span>
                    <span className="font-serif text-4xl sm:text-5xl font-bold text-white/90 drop-shadow-md select-none">
                      {service.watermark}
                    </span>
                  </div>

                  {/* Bottom Stats Chip Pill */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl text-xs font-semibold text-brand-dark shadow-soft">
                    {service.mediaBadge}
                  </div>
                </div>

                {/* Content Column (Right) */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-orange block mb-2">
                      {service.step}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-serif text-brand-dark font-medium mb-3">
                      {service.title}
                    </h3>
                    <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features Checklist with Orange Check Icons */}
                  <div className="space-y-3 pt-1">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0 shadow-sm">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-sm text-brand-dark font-medium leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 3 Metric Stats Chips (Exact from video) */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-brand-border/60">
                    {service.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="p-3.5 sm:p-4 rounded-2xl bg-brand-light">
                        <span className="font-serif text-xl sm:text-2xl font-bold text-brand-dark block">
                          {m.value}
                        </span>
                        <span className="text-[10px] sm:text-[11px] text-brand-muted block mt-0.5 leading-tight">
                          {m.label}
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
