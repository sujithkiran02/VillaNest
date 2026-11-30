import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { AGENTS_DATA } from '../../data/mockData';
import { Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export const AgentsGrid: React.FC = () => {
  return (
    <section id="agents" className="py-20 md:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Header and CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-4 max-w-xl">
          <Badge variant="orange">Local Agents</Badge>
          <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
            Agents who know your street
          </h2>
          <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
            Every VillaNest agent is licensed in Texas, lives in the neighbourhoods they sell, and answers within one business day.
          </p>
        </div>

        <Button size="md">
          Meet Our Agents
        </Button>
      </div>

      {/* Agents 4-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {AGENTS_DATA.map((agent, idx) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group rounded-3xl bg-white border border-brand-border shadow-soft overflow-hidden flex flex-col justify-between"
          >
            {/* Agent Portrait Image */}
            <div className="relative w-full h-72 overflow-hidden bg-brand-sand">
              <img
                src={agent.image}
                alt={agent.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Agent Info & Territory */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-xl font-medium text-brand-dark mb-1">
                  {agent.name}
                </h4>
                <p className="text-xs text-brand-orange font-semibold mb-2">
                  {agent.role}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-brand-muted mb-4">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                  <span>{agent.territory}</span>
                </div>
              </div>

              {/* Direct Quick Contact Buttons */}
              <div className="pt-3 border-t border-brand-border flex items-center gap-2">
                <a
                  href={`tel:${agent.phone}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-brand-light hover:bg-brand-orange hover:text-white transition-colors text-[11px] font-semibold text-brand-dark flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call</span>
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-brand-light hover:bg-brand-orange hover:text-white transition-colors text-[11px] font-semibold text-brand-dark flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3 h-3" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
