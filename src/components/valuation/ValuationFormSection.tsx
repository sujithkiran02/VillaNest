import React, { useState } from 'react';
import {
  Home,
  Building,
  Grid,
  Mountain,
  DollarSign,
  TrendingUp,
  Phone,
  CheckCircle2,
  Check
} from 'lucide-react';
import { Button } from '../ui/Button';

export const ValuationFormSection: React.FC = () => {
  const [homeType, setHomeType] = useState<string>('House');
  const [condition, setCondition] = useState<string>('Updated');
  const [goal, setGoal] = useState<string>('Sell my home');
  const [timeline, setTimeline] = useState<string>('In the next 3 months');

  const [formData, setFormData] = useState({
    address: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    yearBuilt: '',
    fullName: '',
    phone: '',
    email: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const homeTypes = [
    { label: 'House', icon: Home },
    { label: 'Townhome', icon: Building },
    { label: 'Condo', icon: Grid },
    { label: 'Land', icon: Mountain }
  ];

  const conditions = ['Needs work', 'Average', 'Updated', 'Fully renovated'];

  const goals = [
    {
      label: 'Sell my home',
      desc: 'Get a list price',
      icon: DollarSign
    },
    {
      label: 'Rent it out',
      desc: 'Get a rent estimate',
      icon: Home
    },
    {
      label: 'Just curious',
      desc: 'Track my value',
      icon: TrendingUp
    }
  ];

  const timelines = [
    'In the next 3 months',
    '3–6 months',
    '6–12 months',
    'Not sure yet'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.address || !formData.fullName || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section id="valuation-form" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sticky Progress Track matching Video Frame 00 */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
              <span>YOUR VALUATION</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-dark mb-3">
              Tell us about your home
            </h2>
            <p className="text-sm text-brand-muted font-light leading-relaxed">
              The more we know, the sharper your number. Four short parts, about two minutes in total.
            </p>
          </div>

          {/* Stepper Timeline */}
          <div className="space-y-6 relative pl-2">
            <div className="absolute left-[17px] top-3 bottom-3 w-0.5 bg-brand-border/80" />

            {/* Step 1 */}
            <div className="flex items-start gap-4 relative">
              <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
                1
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-brand-dark">Property</h4>
                <p className="text-xs text-brand-muted">Address and home type</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4 relative">
              <div className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center font-bold text-xs shrink-0">
                2
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-brand-dark">Home details</h4>
                <p className="text-xs text-brand-muted">Size, rooms and condition</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4 relative">
              <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
                3
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-brand-dark">Your goal</h4>
                <p className="text-xs text-brand-muted">Sell, rent or just curious</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-4 relative">
              <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
                4
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-brand-dark">Contact</h4>
                <p className="text-xs text-brand-muted">Where to send your report</p>
              </div>
            </div>
          </div>

          {/* Agent Callout Card */}
          <div className="p-4 rounded-2xl bg-white border border-brand-border/70 flex items-center gap-3.5 shadow-sm">
            <img
              src="https://cdn.prod.website-files.com/6ad9c6b79dd9d97895ef769b/6adf50e2260e7ba59bf2f6be_agent%2520(8).webp"
              alt="Grace Miller"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80';
              }}
              className="w-11 h-11 rounded-full object-cover border border-brand-border"
            />
            <div className="text-xs">
              <span className="text-brand-muted block">Rather talk it through?</span>
              <a
                href="tel:5125550148"
                className="font-semibold text-brand-dark hover:text-brand-orange flex items-center gap-1.5 transition-colors mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-brand-orange" />
                <span>Call Grace · (512) 555-0148</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Form Container matching Video Frames 00, 01, 02 */}
        <div className="lg:col-span-8 rounded-3xl bg-white border border-brand-border/70 p-6 sm:p-10 shadow-lg">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-brand-orange mx-auto animate-bounce" />
              <h3 className="font-serif text-3xl font-light text-brand-dark">
                Thanks! Your valuation is on its way.
              </h3>
              <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
                A licensed local agent is reviewing your property address and recent street sales. Expect your detailed written report in your inbox within 48 hours.
              </p>
              <div className="pt-4">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setSubmitted(false)}
                  className="!bg-brand-orange text-white cursor-pointer"
                >
                  Submit Another Property
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10 divide-y divide-brand-border/60">
              {/* Part 01: Property */}
              <div className="space-y-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-brand-orange">01</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-dark">Property</h3>
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-2">
                    Property address
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1802 Oak Hollow Drive, Austin, TX 78746"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-4 py-3 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-2">
                    Home type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {homeTypes.map((ht) => {
                      const Icon = ht.icon;
                      const isSelected = homeType === ht.label;
                      return (
                        <button
                          type="button"
                          key={ht.label}
                          onClick={() => setHomeType(ht.label)}
                          className={`p-4 rounded-2xl border text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-2 ${
                            isSelected
                              ? 'bg-brand-sand/80 border-brand-orange ring-1 ring-brand-orange text-brand-dark font-bold'
                              : 'bg-brand-sand/30 hover:bg-brand-sand/60 border-brand-border/70 text-brand-dark/80 font-medium'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              isSelected ? 'bg-brand-orange text-white shadow-sm' : 'bg-white text-brand-dark'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-xs">{ht.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Part 02: Home details */}
              <div className="pt-8 space-y-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-brand-orange">02</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-dark">Home details</h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                      Bedrooms
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 4"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                      className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                      Bathrooms
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 3.5"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                      className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                      Size (sq ft)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 3,200"
                      value={formData.sqft}
                      onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                      className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                      Year built
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 2018"
                      value={formData.yearBuilt}
                      onChange={(e) => setFormData({ ...formData, yearBuilt: e.target.value })}
                      className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-2">
                    Condition
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {conditions.map((c) => {
                      const isSelected = condition === c;
                      return (
                        <button
                          type="button"
                          key={c}
                          onClick={() => setCondition(c)}
                          className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                            isSelected
                              ? 'bg-brand-dark text-white border-brand-dark shadow-sm'
                              : 'bg-brand-sand/40 hover:bg-brand-sand text-brand-dark/80 border-brand-border/70'
                          }`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-brand-orange bg-brand-orange' : 'border-brand-muted'
                            }`}
                          >
                            {isSelected && <span className="w-1 h-1 rounded-full bg-white" />}
                          </span>
                          <span>{c}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Part 03: Your goal */}
              <div className="pt-8 space-y-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-brand-orange">03</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-dark">Your goal</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {goals.map((g) => {
                    const Icon = g.icon;
                    const isSelected = goal === g.label;
                    return (
                      <button
                        type="button"
                        key={g.label}
                        onClick={() => setGoal(g.label)}
                        className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                          isSelected
                            ? 'bg-brand-sand/80 border-brand-orange ring-1 ring-brand-orange'
                            : 'bg-brand-sand/30 hover:bg-brand-sand/60 border-brand-border/70'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-brand-orange text-white shadow-sm' : 'bg-white text-brand-dark'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif font-bold text-sm text-brand-dark block">
                            {g.label}
                          </span>
                          <span className="text-[11px] text-brand-muted">{g.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-2">
                    When are you thinking of moving?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timelines.map((tl) => {
                      const isSelected = timeline === tl;
                      return (
                        <button
                          type="button"
                          key={tl}
                          onClick={() => setTimeline(tl)}
                          className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                            isSelected
                              ? 'bg-brand-dark text-white border-brand-dark shadow-sm'
                              : 'bg-brand-sand/40 hover:bg-brand-sand text-brand-dark/80 border-brand-border/70'
                          }`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-brand-orange bg-brand-orange' : 'border-brand-muted'
                            }`}
                          >
                            {isSelected && <span className="w-1 h-1 rounded-full bg-white" />}
                          </span>
                          <span>{tl}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Part 04: Where should we send it? */}
              <div className="pt-8 space-y-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-brand-orange">04</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-dark">
                    Where should we send it?
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Anderson"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="(512) 555-0100"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                {/* Submit & Guarantee */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-brand-muted">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Private and free · We never share or sell your details.</span>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="!bg-brand-orange hover:!bg-brand-orange-hover text-white shadow-lg shadow-brand-orange/25 cursor-pointer self-start sm:self-auto"
                  >
                    GET MY FREE VALUATION
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
