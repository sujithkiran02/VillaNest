import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { FAQ_DATA } from '../../data/mockData';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 px-4 sm:px-6 bg-brand-light">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Accordion List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4">
              <Badge variant="orange">FAQ</Badge>
              <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
                Answers before you ask
              </h2>
            </div>

            <div className="space-y-4 pt-4">
              {FAQ_DATA.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-brand-border shadow-soft overflow-hidden transition-all duration-200"
                  >
                    <button
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                    >
                      <span className="font-serif text-lg sm:text-xl font-medium text-brand-dark">
                        {item.question}
                      </span>
                      <span className={`w-8 h-8 rounded-full bg-brand-light flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-orange text-white' : 'text-brand-dark'}`}>
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:px-6 sm:pb-7 text-brand-muted text-sm leading-relaxed border-t border-brand-light pt-4">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Help & Direct Support Card */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="p-7 sm:p-8 rounded-3xl bg-white border border-brand-border shadow-float text-center space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mx-auto">
                <MessageSquare className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-serif text-2xl text-brand-dark mb-2">
                  Still have a question?
                </h3>
                <p className="text-brand-muted text-xs sm:text-sm leading-relaxed">
                  Can't find the answer you're looking for? Speak directly with our licensed Austin advisory team.
                </p>
              </div>

              <div className="pt-2">
                <Button size="md" className="w-full justify-center">
                  Contact Team
                </Button>
              </div>

              <span className="text-[11px] text-brand-muted block">
                Typical reply time: <strong className="text-brand-dark">&lt; 24 hours</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
