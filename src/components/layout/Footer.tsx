import React from 'react';
import { Home, Instagram, Linkedin, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenValuation?: () => void;
  onOpenBooking?: () => void;
  onNavigate?: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onNavigate }) => {
  return (
    <footer id="contact" className="bg-[#111315] text-white pt-20 pb-8 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                <Home className="w-4 h-4 stroke-[2.2]" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                VillaNest
              </span>
            </div>

            <p className="text-white/70 text-sm max-w-sm leading-relaxed">
              Local real estate, property management and HOA services for Austin and Central Texas. One team, from first viewing to monthly statement.
            </p>

            {/* Contact Points with Orange Dots */}
            <div className="space-y-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                <span>1100 S Congress Ave, Suite 200, Austin, TX 78704</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                <a href="tel:5125550148" className="hover:text-brand-orange transition-colors">(512) 555-0148</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                <a href="mailto:hello@villanest.com" className="hover:text-brand-orange transition-colors">hello@villanest.com</a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors text-white/70 border border-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors text-white/70 border border-white/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors text-white/70 border border-white/10"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors text-white/70 border border-white/10"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Column 1: Real Estate */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-brand-orange">
              Real Estate
            </h5>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><button onClick={() => onNavigate?.('properties')} className="hover:text-white transition-colors text-left cursor-pointer">Buy a Home</button></li>
              <li><button onClick={() => onNavigate?.('properties')} className="hover:text-white transition-colors text-left cursor-pointer">Sell Your Home</button></li>
              <li><button onClick={onOpenBooking} className="hover:text-white transition-colors text-left cursor-pointer">Book a Viewing</button></li>
              <li><button onClick={() => onNavigate?.('valuation')} className="hover:text-white transition-colors text-left cursor-pointer">Free Valuation</button></li>
            </ul>
          </div>

          {/* Nav Column 2: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-brand-orange">
              Services
            </h5>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><button onClick={() => onNavigate?.('services')} className="hover:text-white transition-colors text-left cursor-pointer">Invest in Property</button></li>
              <li><button onClick={() => onNavigate?.('services')} className="hover:text-white transition-colors text-left cursor-pointer">Property Management</button></li>
              <li><button onClick={() => onNavigate?.('services')} className="hover:text-white transition-colors text-left cursor-pointer">HOA Management</button></li>
              <li><button onClick={() => onNavigate?.('services')} className="hover:text-white transition-colors text-left cursor-pointer">Plans & Pricing</button></li>
            </ul>
          </div>

          {/* Nav Column 3: Company */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-brand-orange">
              Company
            </h5>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><button onClick={() => onNavigate?.('about')} className="hover:text-white transition-colors text-left cursor-pointer">About Us</button></li>
              <li><a href="#agents" className="hover:text-white transition-colors">Our Agents</a></li>
              <li><a href="#map" className="hover:text-white transition-colors">Insights</a></li>
              <li><button onClick={() => onNavigate?.('contact')} className="hover:text-white transition-colors text-left cursor-pointer">Contact</button></li>
            </ul>
          </div>
        </div>

        {/* Massive Branded Bottom Typography Watermark (Matching Video Frame 22) */}
        <div className="pt-12 pb-6 text-center select-none overflow-hidden">
          <span className="font-serif text-6xl sm:text-9xl md:text-[11rem] lg:text-[13rem] font-bold text-white/[0.08] tracking-tight block leading-none">
            VillaNest
          </span>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5 text-[11px] text-white/40">
          <span>© {new Date().getFullYear()} VillaNest Real Estate. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition-colors">Fair Housing Act</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
