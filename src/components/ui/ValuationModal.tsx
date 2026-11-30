import React, { useState } from 'react';
import { X, CheckCircle2, Home, Calendar } from 'lucide-react';
import { Button } from './Button';
import { motion } from 'framer-motion';

interface ValuationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'valuation' | 'viewing';
}

export const ValuationModal: React.FC<ValuationModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'valuation'
}) => {
  const [tab, setTab] = useState<'valuation' | 'viewing'>(defaultTab);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    neighborhood: 'Westlake Hills',
    address: '',
    timeframe: 'Immediately'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // simulated success reset
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="w-full max-w-lg rounded-3xl bg-white shadow-float p-6 sm:p-8 relative border border-brand-border"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-brand-light hover:bg-brand-sand text-brand-dark transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-3xl text-brand-dark">
              Request Received!
            </h3>
            <p className="text-brand-muted text-sm max-w-xs mx-auto">
              A local licensed VillaNest agent in {formData.neighborhood} will review your request and get in touch within 24 hours.
            </p>
            <div className="pt-4">
              <Button size="md" onClick={() => { setSubmitted(false); onClose(); }}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <div>
            {/* Modal Tabs */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-brand-light mb-6">
              <button
                type="button"
                onClick={() => setTab('valuation')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  tab === 'valuation'
                    ? 'bg-white text-brand-dark shadow-soft'
                    : 'text-brand-muted hover:text-brand-dark'
                }`}
              >
                <Home className="w-3.5 h-3.5 text-brand-orange" />
                <span>Free Valuation</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('viewing')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  tab === 'viewing'
                    ? 'bg-white text-brand-dark shadow-soft'
                    : 'text-brand-muted hover:text-brand-dark'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                <span>Book a Viewing</span>
              </button>
            </div>

            <div className="mb-6">
              <h3 className="font-serif text-2xl sm:text-3xl text-brand-dark mb-1">
                {tab === 'valuation' ? 'Get a Free Property Valuation' : 'Schedule a Private Viewing'}
              </h3>
              <p className="text-xs sm:text-sm text-brand-muted">
                {tab === 'valuation'
                  ? 'Comparative market analysis powered by recent local closing prices.'
                  : 'Tour off-market and curated homes with a neighborhood specialist.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-light focus:bg-white focus:outline-none focus:border-brand-orange text-sm text-brand-dark"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(512) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-light focus:bg-white focus:outline-none focus:border-brand-orange text-sm text-brand-dark"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-light focus:bg-white focus:outline-none focus:border-brand-orange text-sm text-brand-dark"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                    Neighborhood
                  </label>
                  <select
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-light focus:bg-white focus:outline-none focus:border-brand-orange text-sm text-brand-dark"
                  >
                    <option value="Westlake Hills">Westlake Hills</option>
                    <option value="Barton Creek">Barton Creek</option>
                    <option value="Downtown Austin">Downtown Austin</option>
                    <option value="Lakeway">Lakeway & Lake Travis</option>
                    <option value="Round Rock">Round Rock</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-brand-muted block mb-1">
                    Timeframe
                  </label>
                  <select
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-light focus:bg-white focus:outline-none focus:border-brand-orange text-sm text-brand-dark"
                  >
                    <option value="Immediately">Within 30 Days</option>
                    <option value="1-3 Months">1 – 3 Months</option>
                    <option value="3-6 Months">3 – 6 Months</option>
                    <option value="Just Curious">Just Exploring</option>
                  </select>
                </div>
              </div>

              <div className="pt-3">
                <Button size="lg" className="w-full justify-center">
                  {tab === 'valuation' ? 'Submit Valuation Request' : 'Confirm Tour Request'}
                </Button>
              </div>

              <p className="text-[10px] text-center text-brand-muted">
                No spam. You will only be contacted by an assigned licensed Texas agent.
              </p>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
