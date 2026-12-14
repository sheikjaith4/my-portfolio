import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, BarChart3, ExternalLink, MapPin, Calendar } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Interactive3DCore } from './Interactive3DCore';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.exp-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
              <span className="w-6 h-[1px] bg-[#FF5A1F]" />
              <span>03 // VERIFIED EXPERIENCE & SIMULATION</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              INTERNSHIP &amp; ANALYTICS.
            </h2>
          </div>

          <p className="text-sm text-[#999999] max-w-md leading-relaxed">
            Hands-on software internship at Inforios Software Technologies and Deloitte&apos;s Data Analytics virtual job simulation—each backed by a verifiable document.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Experience + Simulation Cards */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {PORTFOLIO_DATA.experience.map((exp) => {
              const Icon = exp.type === 'INTERNSHIP' ? Briefcase : BarChart3;
              return (
                <article
                  key={exp.index}
                  className="exp-card hairline-card p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF5A1F] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 flex items-center justify-center text-[#FF5A1F]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-display text-[10px] tracking-[0.22em] uppercase text-[#FF5A1F] block">
                          {exp.index} // {exp.type}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white">
                          {exp.role}
                        </h3>
                      </div>
                    </div>

                    <span className="px-3 py-1 border border-white/15 bg-[#050505] font-display text-[10px] tracking-[0.18em] uppercase text-white">
                      {exp.referenceOrCode}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#999999]">
                    <span className="text-white font-medium">{exp.organization}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      {exp.locationOrPlatform}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                    {exp.summary}
                  </p>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 border border-white/15 bg-[#050505] text-[10px] font-display tracking-[0.14em] uppercase text-white/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <a
                      href={exp.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="PDF"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF5A1F] text-[#050505] font-display text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-white transition-colors"
                    >
                      <span>VIEW DOCUMENT</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Interactive 3D Element */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
            <Interactive3DCore />
            <div className="hairline-card p-5 text-xs text-[#999999] leading-relaxed">
              <span className="font-display text-[10px] tracking-[0.22em] uppercase text-white block mb-1.5">
                DOCUMENT VERIFICATION
              </span>
              Both completion documents are archived locally under{' '}
              <code className="text-[#FF5A1F]">/certificates/</code> for immediate inspection.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
