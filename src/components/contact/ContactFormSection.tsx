import React, { useState } from 'react';
import { Phone, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const ContactFormSection: React.FC = () => {
  const [topic, setTopic] = useState<string>('Buying');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    neighbourhood: '',
    message: '',
    smsUpdates: false
  });
  const [submitted, setSubmitted] = useState(false);

  const topics = [
    'Buying',
    'Selling',
    'Renting',
    'Home valuation',
    'Property & HOA management',
    'Something else'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        neighbourhood: '',
        message: '',
        smsUpdates: false
      });
    }, 6000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Inquiry Form Card matching Video Frame 01 & 02 */}
        <div className="lg:col-span-8 rounded-3xl bg-white border border-brand-border/70 p-6 sm:p-10 shadow-lg">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span>SEND A MESSAGE</span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark mb-6">
            How can we help you?
          </h2>

          {submitted ? (
            <div className="py-12 px-6 rounded-2xl bg-brand-sand/50 text-center space-y-4 border border-brand-border/60">
              <CheckCircle2 className="w-14 h-14 text-brand-orange mx-auto animate-bounce" />
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                Message Received!
              </h3>
              <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
                Thanks for reaching out! A local VillaNest agent will reply within one business day. Need us sooner? Call{' '}
                <a href="tel:5125550148" className="text-brand-orange font-bold hover:underline">
                  (512) 555-0148
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Radio Topic Pills matching Video Frame 01 */}
              <div>
                <label className="text-xs font-semibold text-brand-dark/80 block mb-3">
                  I’m interested in
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => {
                    const isSelected = topic === t;
                    return (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTopic(t)}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                          isSelected
                            ? 'bg-brand-dark text-white border-brand-dark shadow-sm'
                            : 'bg-brand-sand/50 hover:bg-brand-sand text-brand-dark/80 border-brand-border/60'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-brand-orange bg-brand-orange' : 'border-brand-muted'
                          }`}
                        >
                          {isSelected && <span className="w-1 h-1 rounded-full bg-white" />}
                        </span>
                        <span>{t}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2x2 Input Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Example Text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border/70 px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="Example Text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border/70 px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Example Text"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border/70 px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                    Neighbourhood
                  </label>
                  <input
                    type="text"
                    placeholder="Example Text"
                    value={formData.neighbourhood}
                    onChange={(e) => setFormData({ ...formData, neighbourhood: e.target.value })}
                    className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border/70 px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-xs font-medium text-brand-dark/80 block mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Example Text"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-brand-sand/40 hover:bg-brand-sand/60 focus:bg-white rounded-xl border border-brand-border/70 px-4 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange transition-colors"
                />
              </div>

              {/* Checkbox */}
              <label className="flex items-start gap-2.5 text-xs text-brand-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.smsUpdates}
                  onChange={(e) => setFormData({ ...formData, smsUpdates: e.target.checked })}
                  className="mt-0.5 rounded border-brand-border text-brand-orange focus:ring-brand-orange"
                />
                <span>Text me updates about my enquiry. No marketing, ever.</span>
              </label>

              {/* Bottom Row */}
              <div className="pt-4 border-t border-brand-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-brand-muted font-light">
                  We reply within one business day.
                </span>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="!bg-brand-orange hover:!bg-brand-orange-hover text-white shadow-md cursor-pointer self-start sm:self-auto"
                >
                  SEND MESSAGE
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Stacked Sidebar Cards matching Video Frame 01 & 02 */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Prefer to talk? (Dark Card) */}
          <div className="rounded-3xl bg-brand-dark text-white p-7 shadow-xl space-y-5">
            {/* 3 Avatars Cluster + status */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-brand-dark object-cover"
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
                  alt="Agent"
                  loading="eager"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-brand-dark object-cover"
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
                  alt="Agent"
                  loading="eager"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-brand-dark object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                  alt="Agent"
                  loading="eager"
                />
              </div>

              <div className="flex items-center gap-1.5 text-xs text-white/90 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>3 agents available now</span>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-light text-white mb-2">
                Prefer to talk?
              </h3>
              <p className="text-xs text-white/75 font-light leading-relaxed">
                Call the Round Rock office and you’ll speak to an agent, not a menu.
              </p>
            </div>

            {/* Clickable Phone Pill */}
            <a
              href="tel:5125550148"
              className="group w-full p-4 rounded-2xl bg-white/10 hover:bg-brand-orange border border-white/15 flex items-center gap-4 transition-all duration-300 shadow-md cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-orange group-hover:bg-white text-white group-hover:text-brand-orange flex items-center justify-center shrink-0 transition-colors shadow">
                <Phone className="w-5 h-5" />
              </div>
              <div className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                (512) 555-0148
              </div>
            </a>
          </div>

          {/* Card 2: Office hours (White Card) */}
          <div className="rounded-3xl bg-white border border-brand-border/70 p-7 shadow-lg space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-orange text-white flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-dark">
                Office hours
              </h3>
            </div>

            <div className="divide-y divide-brand-border/60 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-brand-dark/80 font-medium">Monday – Friday</span>
                <span className="text-brand-muted font-mono">9:00 – 6:00</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-brand-dark/80 font-medium">Saturday</span>
                <span className="text-brand-muted font-mono">10:00 – 2:00</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-brand-dark/80 font-medium">Sunday</span>
                <span className="text-brand-orange font-medium">Viewings by appointment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
