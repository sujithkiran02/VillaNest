import React, { useRef } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import serviceManagementImg from '../../assets/service-06-management.webp';
import serviceSellImg from '../../assets/service-02-sell.webp';
import serviceInvestImg from '../../assets/service-04-invest.webp';
import serviceRentImg from '../../assets/service-03-rent.webp';

interface ServiceItem {
  id: string;
  stepNumber: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  checklist: string[];
  metrics: { value: string; label: string }[];
  ctaText: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'rental-management',
    stepNumber: '01 / 04',
    badge: 'RENTAL MANAGEMENT',
    title: 'Rental Property Management',
    description: 'We screen tenants, collect rent on the 1st and handle every lease detail, with one clear statement each month.',
    image: serviceManagementImg,
    checklist: [
      'Tenant screening & background',
      'Online rent collection on the 1st',
      'Lease renewals & compliance',
      'Monthly owner cash statements'
    ],
    metrics: [
      { value: '98%', label: 'Rent paid on time' },
      { value: '8%', label: 'Flat monthly fee' }
    ],
    ctaText: 'SEE RENTAL PLANS'
  },
  {
    id: 'maintenance-repairs',
    stepNumber: '02 / 04',
    badge: 'MAINTENANCE',
    title: 'Maintenance & Repairs',
    description: 'A 24/7 emergency line, trusted local contractors and preventive inspections, with photo reports for every job.',
    image: serviceSellImg,
    checklist: [
      '24/7 emergency hotline',
      'Vetted local trade vendors',
      'Preventive seasonal inspections',
      'Photo job reports & receipts'
    ],
    metrics: [
      { value: '< 2h', label: 'Emergency response' },
      { value: '0%', label: 'Markup on repairs' }
    ],
    ctaText: 'SEE MAINTENANCE PLANS'
  },
  {
    id: 'hoa-management',
    stepNumber: '03 / 04',
    badge: 'HOA',
    title: 'HOA Community Management',
    description: 'Budgets, meetings, vendors and residents, all kept organised and compliant, plus a portal for every homeowner.',
    image: serviceInvestImg,
    checklist: [
      'Budgets & reserve studies',
      'Board meeting support & minutes',
      'Amenity & common ground care',
      'Resident digital self-service portal'
    ],
    metrics: [
      { value: '18', label: 'Associations' },
      { value: '2,400+', label: 'Residents served' }
    ],
    ctaText: 'REQUEST HOA PROPOSAL'
  },
  {
    id: 'investment-advisory',
    stepNumber: '04 / 04',
    badge: 'ADVISORY',
    title: 'Investment & Advisory',
    description: 'Off-market deal sourcing, yield analytics and portfolio planning for single-property and multi-family investors.',
    image: serviceRentImg,
    checklist: [
      'Exclusive off-market deal flow',
      'Cap rate & yield analysis',
      '1031 tax exchange guidance',
      'Quarterly asset reviews'
    ],
    metrics: [
      { value: '$140M+', label: 'Volume advised' },
      { value: '14.2%', label: 'Avg. investor IRR' }
    ],
    ctaText: 'SCHEDULE CONSULTATION'
  }
];

export const ServicesSlider: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll track spanning 350vh for smooth, natural trackpad travel
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // 4 cards in total -> translate from 0% to -75% of total row width (each card is 100% of container)
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

  // Animated orange progress bar width (from 25% for card 1 to 100% for card 4)
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['25%', '100%']);

  // Helper for manual next / prev scroll navigation
  const scrollToStep = (direction: 'next' | 'prev') => {
    if (!containerRef.current) return;
    const { top, height } = containerRef.current.getBoundingClientRect();
    const currentScrollY = window.scrollY;
    const trackStart = currentScrollY + top;
    const stepHeight = height / 4;
    const currentStep = Math.min(3, Math.max(0, Math.round(-top / stepHeight)));
    const targetStep = direction === 'next' ? Math.min(3, currentStep + 1) : Math.max(0, currentStep - 1);
    window.scrollTo({
      top: trackStart + targetStep * stepHeight,
      behavior: 'smooth'
    });
  };

  return (
    <section id="services" ref={containerRef} className="relative w-full h-[350vh] bg-brand-light">
      {/* 
        Sticky Viewport Stage:
        Stays pinned at top-16 while the user scrolls through the 350vh track.
        Swiping up on the trackpad glides the cards horizontally with total fluid control.
      */}
      <div className="sticky top-16 md:top-20 w-full h-[88vh] min-h-[600px] max-h-[860px] flex flex-col justify-between overflow-hidden px-4 sm:px-6 max-w-6xl mx-auto py-4">
        {/* Top Header Row (Pinned) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div className="space-y-3">
              <Badge variant="orange">Property Management & HOA</Badge>
              <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
                Property care, managed by locals
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-brand-muted text-xs sm:text-sm max-w-sm leading-relaxed hidden lg:block">
                Bought a home to rent out, or sit on an HOA board? The same local team can look after it for you.
              </p>
              <Button size="sm">
                Get a Management Quote
              </Button>
            </div>
          </div>

          {/* Progress Bar & Indicators (Exact Replica of Video Clip) */}
          <div className="flex items-center justify-between pb-4 border-b border-brand-border">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-dark">01</span>
              
              {/* Dynamic Orange Fill Track */}
              <div className="relative w-40 sm:w-60 h-1.5 bg-brand-border rounded-full overflow-hidden">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-full bg-brand-orange rounded-full"
                />
              </div>

              <span className="font-mono text-xs font-bold text-brand-muted">04</span>
            </div>

            {/* Next / Prev Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollToStep('prev')}
                className="w-8 h-8 rounded-full bg-white hover:bg-brand-sand border border-brand-border flex items-center justify-center transition-colors shadow-soft cursor-pointer"
                aria-label="Previous service"
              >
                <ChevronLeft className="w-4 h-4 text-brand-dark" />
              </button>
              <button
                onClick={() => scrollToStep('next')}
                className="w-8 h-8 rounded-full bg-brand-dark hover:bg-black text-white flex items-center justify-center transition-colors shadow-soft cursor-pointer"
                aria-label="Next service"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* 
          Horizontal Sliding Cards Track:
          Width is 400% (4 full cards side-by-side).
          x transforms from 0% to -75% as you wipe up on the trackpad.
        */}
        <div className="relative w-full flex-1 overflow-hidden pt-4 pb-2">
          <motion.div
            style={{ x }}
            className="flex w-[400%] h-full will-change-transform"
          >
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="w-full h-full pr-4 sm:pr-6"
                style={{ width: '100%' }}
              >
                <div className="w-full h-full rounded-[2rem] sm:rounded-3xl bg-white shadow-float border border-brand-border overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Column: Architectural Photo with Step Tag */}
                  <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-full overflow-hidden bg-brand-sand">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="eager"
                      decoding="sync"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-white/90 backdrop-blur-md text-brand-dark shadow-soft">
                        {service.stepNumber}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Service Content, Checklist & KPIs */}
                  <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
                    <div>
                      {/* Badge & Step */}
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3.5 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-brand-orange/10 text-brand-orange border border-brand-orange/20">
                          {service.badge}
                        </span>
                        <span className="font-mono text-xs text-brand-muted">
                          {service.stepNumber}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-brand-dark mb-3">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-brand-muted text-xs sm:text-sm md:text-base leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* 2x2 Feature Checklist with Orange Check Circles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        {service.checklist.map((item) => (
                          <div key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm font-medium text-brand-dark">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Row: Metrics & Custom Action Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-5 border-t border-brand-border">
                      <div className="flex items-center gap-6 sm:gap-8">
                        {service.metrics.map((m) => (
                          <div key={m.label}>
                            <span className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark block">
                              {m.value}
                            </span>
                            <span className="text-[11px] text-brand-muted block mt-0.5">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Button size="md">
                        {service.ctaText}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
