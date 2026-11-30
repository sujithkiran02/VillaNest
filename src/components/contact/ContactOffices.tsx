import React from 'react';
import { Home, Clock, Phone, ArrowUpRight } from 'lucide-react';

export const ContactOffices: React.FC = () => {
  const offices = [
    {
      tag: 'HEAD OFFICE',
      title: 'Round Rock office',
      status: 'Open today until 6:00 pm',
      image:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      fallbackImage:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      address: '210 Main Street, Round Rock, TX 78664',
      hours: 'Mon–Fri 9:00–6:00 · Sat 10:00–2:00',
      phone: '(512) 555-0148',
      parking: 'Free parking on Main St',
      mapUrl: 'https://maps.google.com/?q=210+Main+Street,+Round+Rock,+TX+78664'
    },
    {
      tag: 'WEST AUSTIN',
      title: 'Westlake office',
      status: 'Open today until 6:00 pm',
      image:
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      fallbackImage:
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      address: '3600 Bee Cave Road, Austin, TX 78746',
      hours: 'Mon–Fri 9:00–6:00 · Sat by appointment',
      phone: '(512) 555-0148',
      parking: 'Parking in the rear lot',
      mapUrl: 'https://maps.google.com/?q=3600+Bee+Cave+Road,+Austin,+TX+78746'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-brand-border/60">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span>OUR OFFICES</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark">
            Two offices, one local team
          </h2>
        </div>
        <p className="text-sm text-brand-muted max-w-md font-light leading-relaxed">
          Two offices, both a short drive from home. Free parking, fresh coffee and an agent ready to talk.
        </p>
      </div>

      {/* 2 Office Cards matching Video Frame 05 & 06 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {offices.map((office, idx) => (
          <div
            key={idx}
            className="rounded-3xl bg-white border border-brand-border/70 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Image banner with office tag */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-sand group">
                <img
                  src={office.image}
                  alt={office.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = office.fallbackImage;
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-black/30 pointer-events-none" />

                {/* Badge top left */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-lg bg-brand-dark/85 backdrop-blur-md text-[11px] font-bold tracking-wider uppercase text-white shadow-sm border border-white/10">
                    {office.tag}
                  </span>
                </div>

                {/* Title & Status bottom left over image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    {office.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-white/90 font-light mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>{office.status}</span>
                  </div>
                </div>
              </div>

              {/* Office Details Rows */}
              <div className="p-6 sm:p-7 divide-y divide-brand-border/60 text-xs">
                {/* Address */}
                <div className="flex items-start gap-3.5 py-3.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-sand/80 text-brand-dark flex items-center justify-center shrink-0 mt-0.5">
                    <Home className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-brand-dark font-medium block">{office.address}</span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-center gap-3.5 py-3.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-sand/80 text-brand-dark flex items-center justify-center shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-brand-dark/80 font-medium">{office.hours}</span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3.5 py-3.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-sand/80 text-brand-dark flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <a
                    href={`tel:${office.phone.replace(/[^0-9]/g, '')}`}
                    className="text-brand-dark/80 hover:text-brand-orange font-medium transition-colors"
                  >
                    {office.phone}
                  </a>
                </div>

                {/* Parking */}
                <div className="flex items-center gap-3.5 py-3.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-sand/80 text-brand-dark font-bold text-xs flex items-center justify-center shrink-0">
                    P
                  </div>
                  <span className="text-brand-dark/80 font-medium">{office.parking}</span>
                </div>
              </div>
            </div>

            {/* Bottom Action Link */}
            <div className="px-6 sm:px-7 pb-6 pt-2">
              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:text-brand-orange-hover tracking-wider uppercase transition-colors"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
