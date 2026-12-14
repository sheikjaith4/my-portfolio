import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      const nodes = sectionRef.current?.querySelectorAll('.edu-card');
      if (nodes && nodes.length > 0) {
        gsap.fromTo(
          nodes,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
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
      id="education"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
              <span className="w-6 h-[1px] bg-[#FF5A1F]" />
              <span>04 // ACADEMIC PATH</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              MY EDUCATION.
            </h2>
            <p className="text-sm text-[#999999] mt-6 max-w-sm leading-relaxed">
              Academic foundation in Artificial Intelligence, Data Science, and quantitative schooling in Tamil Nadu, India.
            </p>
          </div>

          {/* Right Column: Vertical Timeline */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-10">
            {/* Background track line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[1px] bg-white/15"
            />
            {/* Animated scroll-driven orange line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className={`absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-[#FF5A1F] origin-top ${
                reducedMotion ? 'scale-y-100' : 'scale-y-0'
              }`}
            />

            <div className="flex flex-col gap-8">
              {PORTFOLIO_DATA.education.map((edu) => (
                <article
                  key={edu.index}
                  className="edu-card hairline-card p-6 sm:p-8 relative"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[33px] top-8 w-3.5 h-3.5 bg-[#050505] border-2 border-[#FF5A1F]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-2.5 text-[10px] font-display tracking-[0.22em] uppercase text-[#FF5A1F]">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>
                        {edu.index} // {edu.status}
                      </span>
                    </div>
                    {edu.highlight && (
                      <span className="px-3 py-1 bg-[#FF5A1F] text-[#050505] font-display text-[11px] font-bold tracking-[0.14em] uppercase">
                        {edu.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                    {edu.degree} — {edu.field}
                  </h3>

                  <p className="text-sm sm:text-base text-[#999999] mt-3">
                    {edu.institution}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
