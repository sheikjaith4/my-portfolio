import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const InterestsSection: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<string>('01');

  return (
    <section
      id="interests"
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading inspired by 00:21 - 00:23 of reference video */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
              <span className="w-6 h-[1px] bg-[#FF5A1F]" />
              <span>03 // AREAS OF INTEREST</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              WHAT I&apos;M EXPLORING.
            </h2>
          </div>

          <p className="text-sm text-[#999999] max-w-md leading-relaxed">
            Three interconnected domains shaping my curiosity, study, and creative technical direction.
          </p>
        </div>

        {/* Brutalist Numbered Editorial Rows */}
        <div className="border-t border-white/15">
          {PORTFOLIO_DATA.interests.map((item) => {
            const isOpen = expandedIndex === item.index;
            return (
              <div
                key={item.index}
                className={`border-b border-white/15 transition-colors duration-300 ${
                  isOpen ? 'bg-[#0A0A0A]' : 'hover:bg-[#080808]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedIndex(isOpen ? '' : item.index)}
                  aria-expanded={isOpen}
                  data-cursor="EXPLORE"
                  className="w-full py-7 sm:py-9 px-3 sm:px-6 flex items-center justify-between gap-6 text-left group"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                    <span
                      className={`font-display text-sm sm:text-base tracking-[0.2em] font-semibold transition-colors shrink-0 ${
                        isOpen ? 'text-[#FF5A1F]' : 'text-[#999999] group-hover:text-[#FF5A1F]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.02em] text-white group-hover:translate-x-1.5 transition-transform duration-300">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#999999] mt-1.5">
                        {item.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#050505] rotate-45'
                        : 'border-white/15 text-[#FF5A1F] group-hover:border-[#FF5A1F]'
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 sm:px-6 pb-8 pt-1 lg:pl-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <p className="lg:col-span-7 text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                          {item.summary}
                        </p>
                        <div className="lg:col-span-5 flex flex-wrap gap-2">
                          {item.pillars.map((pillar) => (
                            <span
                              key={pillar}
                              className="px-3 py-1.5 border border-white/15 bg-[#050505] text-[11px] font-display tracking-[0.14em] uppercase text-white"
                            >
                              {pillar}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
