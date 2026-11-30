import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Smartphone, Bell, Receipt, Wrench, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const ClientPortalBanner: React.FC = () => {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-brand-dark text-white overflow-hidden relative">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text & Features */}
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="dark" className="border-white/20">
              VillaNest Portal
            </Badge>

            <h2 className="text-3xl sm:text-5xl font-serif text-white leading-[1.15]">
              Your property, in your pocket.
            </h2>

            <p className="text-white/70 text-base leading-relaxed max-w-lg">
              Real-time lease statements, maintenance dispatch with instant photo proof, and direct messaging with your licensed property manager—accessible 24/7 from any device.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Receipt className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Live Financials</h4>
                  <p className="text-xs text-white/60 mt-0.5">Automated direct rent deposits and downloadable monthly owner packs.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Wrench className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Repair Tracking</h4>
                  <p className="text-xs text-white/60 mt-0.5">One-click ticket approvals, contractor bids, and photo receipts.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Shield className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Document Vault</h4>
                  <p className="text-xs text-white/60 mt-0.5">Lease agreements, property tax assessments, and insurance certs.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                <Bell className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Instant Alerts</h4>
                  <p className="text-xs text-white/60 mt-0.5">Direct SMS and email notifications for inspections and lease renewals.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button size="lg">
                Request Portal Demo
              </Button>
            </div>
          </div>

          {/* Right Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-72 sm:w-80 rounded-[2.5rem] bg-[#0d0f11] p-3 shadow-2xl border-4 border-white/10"
            >
              {/* Phone Speaker notch */}
              <div className="w-24 h-4 bg-white/10 rounded-full mx-auto mb-3" />

              {/* Screen Content */}
              <div className="rounded-[2rem] bg-brand-light text-brand-dark p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-brand-orange" />
                    <span className="text-xs font-bold font-serif">VillaNest App</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                <div className="p-3.5 rounded-2xl bg-white shadow-soft border border-brand-border">
                  <span className="text-[10px] uppercase font-bold text-brand-muted block">November Net Payout</span>
                  <span className="font-serif text-2xl font-bold text-brand-dark">$8,450.00</span>
                  <span className="text-[10px] text-emerald-600 font-semibold block mt-1">✓ Disbursed on Nov 1st</span>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-brand-dark block">Recent Activity</span>
                  
                  <div className="p-3 rounded-xl bg-white border border-brand-border text-xs flex items-center justify-between">
                    <div>
                      <span className="font-semibold block">Agave Bungalow</span>
                      <span className="text-[10px] text-brand-muted">HVAC Filter Serviced</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold">Done</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-brand-border text-xs flex items-center justify-between">
                    <div>
                      <span className="font-semibold block">Garden Row Townhouse</span>
                      <span className="text-[10px] text-brand-muted">Lease Renewed (+4%)</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold">Active</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-brand-orange text-white text-center text-xs font-bold shadow-soft">
                  Message Property Manager
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
