import React from 'react';
import { Phone, Mail, Home, AlertTriangle } from 'lucide-react';
import contactHeroBg from '../../assets/contact-hero.webp';

interface ContactHeroProps {
  onNavigateHome: () => void;
}

export const ContactHero: React.FC<ContactHeroProps> = ({ onNavigateHome }) => {
  const contactCards = [
    {
      icon: Phone,
      label: 'CALL US',
      value: '(512) 555-0148',
      sub: 'Mon–Fri 9–6 · Sat 10–2',
      href: 'tel:5125550148'
    },
    {
      icon: Mail,
      label: 'EMAIL',
      value: 'hello@villanest.com',
      sub: 'Replies within one business day',
      href: 'mailto:hello@villanest.com'
    },
    {
      icon: Home,
      label: 'OWNERS & HOA BOARDS',
      value: 'manage@villanest.com',
      sub: 'Management quote in 48 hours',
      href: 'mailto:manage@villanest.com'
    },
    {
      icon: AlertTriangle,
      label: 'EMERGENCY REPAIRS',
      value: '(512) 555-0148',
      sub: '24/7 for current tenants',
      href: 'tel:5125550148'
    }
  ];

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-between pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-brand-dark text-white overflow-hidden">
      {/* Background Image with Dark Vignette Overlays matching video */}
      <div className="absolute inset-0 z-0">
        <img
          src={contactHeroBg}
          alt="Luxury Austin Terrace"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/75 to-brand-dark/95" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs sm:text-sm text-white/70">
          <button
            onClick={onNavigateHome}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-white font-medium">Contact</span>
        </nav>

        {/* Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white leading-tight">
          Talk to a <span className="italic font-normal">local expert</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/80 max-w-2xl font-light leading-relaxed">
          Buying, selling, renting or managing in Austin? Every message is answered by a real agent or property manager, not a call centre.
        </p>

        {/* Average reply pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Average reply: 2 hours</span>
          <span className="text-white/40">·</span>
          <span className="text-white/70">Mon–Sat, 9:00 – 6:00 CT</span>
        </div>
      </div>

      {/* 4 Frosted Glass Contact Method Cards matching Frame 00 */}
      <div className="relative z-10 max-w-7xl w-full mx-auto pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <a
                key={i}
                href={card.href}
                className="group p-5 rounded-3xl bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-orange text-white flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-[11px] font-bold tracking-widest text-white/70 uppercase">
                    {card.label}
                  </div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-white mt-1 group-hover:text-brand-orange transition-colors">
                    {card.value}
                  </div>
                </div>
                <div className="text-xs text-white/70 mt-3 pt-3 border-t border-white/10">
                  {card.sub}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
