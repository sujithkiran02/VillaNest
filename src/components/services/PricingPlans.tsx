import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Check, Key, Home, Building2 } from 'lucide-react';

interface PricingPlansProps {
  onOpenValuation?: () => void;
  onOpenBooking?: () => void;
}

export const PricingPlans: React.FC<PricingPlansProps> = ({ onOpenValuation, onOpenBooking }) => {
  return (
    <section id="pricing" className="py-20 sm:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-brand-border/60">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">Transparent Fees</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Simple, flat pricing
            </h2>
          </div>
          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            No upfront charges, no hidden percentages at closing, and 0% markup on vendor maintenance. What you see is what you pay.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Card 1: Buying (Free) */}
          <div className="bg-white rounded-3xl p-8 border border-brand-border shadow-soft flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-brand-sand flex items-center justify-center text-brand-dark">
                  <Key className="w-5 h-5 text-brand-orange" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-light text-brand-dark border border-brand-border">
                  For home buyers
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-brand-dark mb-1">
                  Buying
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Search, viewings and offers handled for you with neighborhood expertise.
                </p>
              </div>

              <div className="pt-2 pb-4 border-b border-brand-border/60">
                <span className="text-4xl font-serif font-bold text-brand-dark block">
                  Free
                </span>
                <span className="text-xs text-brand-muted mt-1 block">
                  paid by the seller at closing
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block">
                  What’s included
                </span>
                <ul className="space-y-2.5 text-xs text-brand-dark/85">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Private search alerts before MLS</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Off-market and pre-market access</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Offers priced from live sold comps</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Closing and escrow coordination</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <Button variant="outline" className="w-full" onClick={onOpenBooking}>
                START BUYING
              </Button>
            </div>
          </div>

          {/* Card 2: Selling (★ Most Popular Dark Card) */}
          <div className="bg-[#18181b] text-white rounded-3xl p-8 border border-white/10 shadow-2xl flex flex-col justify-between relative transform lg:-translate-y-2">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Home className="w-5 h-5 text-brand-orange" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-orange text-white shadow-soft">
                  ★ Most popular
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-white mb-1">
                  Selling
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  One local agent from pricing to closing day with zero hidden surprises.
                </p>
              </div>

              <div className="pt-2 pb-4 border-b border-white/10">
                <span className="text-4xl font-serif font-bold text-white block">
                  5.5%
                </span>
                <span className="text-xs text-white/60 mt-1 block">
                  total listing fee, paid at closing
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-orange block">
                  What’s included
                </span>
                <ul className="space-y-2.5 text-xs text-white/85">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Pricing from live comparable sales</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Pro photos, 3D tour & staging advice</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Launch plan to bring qualified buyers</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Full negotiation & closing representation</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <Button variant="primary" className="w-full" onClick={onOpenValuation}>
                GET A FREE VALUATION
              </Button>
            </div>
          </div>

          {/* Card 3: Property & HOA Management */}
          <div className="bg-white rounded-3xl p-8 border border-brand-border shadow-soft flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-brand-sand flex items-center justify-center text-brand-dark">
                  <Building2 className="w-5 h-5 text-brand-orange" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-light text-brand-dark border border-brand-border">
                  For owners & HOA boards
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-brand-dark mb-1">
                  Property & HOA
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Tenants, repairs and HOA boards handled for you with digital reporting.
                </p>
              </div>

              <div className="pt-2 pb-4 border-b border-brand-border/60">
                <span className="text-4xl font-serif font-bold text-brand-dark block">
                  8%
                </span>
                <span className="text-xs text-brand-muted mt-1 block">
                  of rent · HOAs from $12 per door
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block">
                  What’s included
                </span>
                <ul className="space-y-2.5 text-xs text-brand-dark/85">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Tenant screening & placement</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Online rent collection by the 5th</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>24/7 maintenance & photo job receipts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>HOA meeting agendas & reserve studies</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <Button variant="outline" className="w-full" onClick={onOpenBooking}>
                REQUEST HOA PROPOSAL
              </Button>
            </div>
          </div>
        </div>

        {/* Move-up plan bottom note */}
        <div className="text-center text-xs text-brand-muted pt-2">
          Buying and selling at the same time?{' '}
          <button onClick={onOpenValuation} className="text-brand-orange font-bold hover:underline cursor-pointer">
            Ask about our Move-Up Plan →
          </button>
        </div>
      </div>
    </section>
  );
};
