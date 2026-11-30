import React, { useRef } from 'react';
import { Button } from '../ui/Button';
import { ChevronLeft, ChevronRight, Linkedin } from 'lucide-react';

interface AgentProfile {
  id: string;
  name: string;
  role: string;
  territory: string;
  image: string;
  stats: { value: string; label: string }[];
}

const TEAM_MEMBERS: AgentProfile[] = [
  {
    id: 'grace-miller',
    name: 'Grace Miller',
    role: 'Luxury Listing Agent',
    territory: 'Westlake Hills',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    stats: [
      { value: '$41M', label: 'Sold in 2025' },
      { value: '9', label: 'Avg. days on market' }
    ]
  },
  {
    id: 'marcus-hale',
    name: 'Marcus Hale',
    role: "Buyer's Agent",
    territory: 'Round Rock',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    stats: [
      { value: '88', label: 'Homes sold' },
      { value: '6 yrs', label: 'In Austin' }
    ]
  },
  {
    id: 'priya-shah',
    name: 'Priya Shah',
    role: 'Leasing Manager',
    territory: 'Barton Creek',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    stats: [
      { value: '410', label: 'Leases signed' },
      { value: '17', label: 'Avg. days to lease' }
    ]
  },
  {
    id: 'ryan-mercer',
    name: 'Ryan Mercer',
    role: 'Investment Property Advisor',
    territory: 'East Austin',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    stats: [
      { value: '95', label: 'Investor deals' },
      { value: '$62M', label: 'Volume advised' }
    ]
  }
];

export const TeamDirectory: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              • LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              The people behind VillaNest
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-brand-muted text-xs sm:text-sm max-w-xs leading-relaxed">
              Five leaders who still answer owners' calls themselves. Scroll to meet each one, from sales and listings to rentals, HOAs and relocation.
            </p>
            <Button variant="dark" size="md" withArrow={true}>
              MEET ALL AGENTS
            </Button>
          </div>
        </div>

        {/* Horizontal Agents Slider Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-6"
        >
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="w-72 sm:w-80 shrink-0 rounded-3xl bg-white p-5 border border-brand-border shadow-soft flex flex-col justify-between group"
            >
              {/* Agent Portrait Image */}
              <div className="relative w-full h-80 rounded-2xl overflow-hidden mb-4 bg-brand-sand">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />

                {/* Top Badge: Agent + LinkedIn */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/40 backdrop-blur-md text-white border border-white/20">
                    Agent
                  </span>
                  <a
                    href="#"
                    className="w-7 h-7 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-brand-orange transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-1 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-orange block">
                  {member.territory}
                </span>
                <h4 className="font-serif text-2xl font-medium text-brand-dark">
                  {member.name}
                </h4>
                <p className="text-xs text-brand-muted">
                  {member.role}
                </p>
              </div>

              {/* 2 Stats Chips (Exact from Video Frame 20) */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {member.stats.map((s) => (
                  <div key={s.label} className="p-3 rounded-2xl bg-brand-light">
                    <span className="font-serif text-xl font-bold text-brand-dark block">
                      {s.value}
                    </span>
                    <span className="text-[10px] text-brand-muted block mt-0.5">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Arrow Controls (Bottom Right) */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full bg-white hover:bg-brand-sand border border-brand-border flex items-center justify-center transition-colors shadow-soft cursor-pointer"
            aria-label="Scroll team left"
          >
            <ChevronLeft className="w-4 h-4 text-brand-dark" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full bg-white hover:bg-brand-sand border border-brand-border flex items-center justify-center transition-colors shadow-soft cursor-pointer"
            aria-label="Scroll team right"
          >
            <ChevronRight className="w-4 h-4 text-brand-dark" />
          </button>
        </div>
      </div>
    </section>
  );
};
