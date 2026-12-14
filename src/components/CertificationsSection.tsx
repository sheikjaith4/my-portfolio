import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Calendar, Clock, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const CertificationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.cert-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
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
      id="certifications"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
              <span className="w-6 h-[1px] bg-[#FF5A1F]" />
              <span>05 // SECURITY & TECHNICAL WORKSHOPS</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              LEARNING NEVER STOPS.
            </h2>
          </div>

          <span className="text-[11px] font-display tracking-[0.22em] uppercase text-[#999999]">
            03 VERIFIED CERTIFICATIONS
          </span>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.certifications.map((cert) => (
            <article
              key={cert.index}
              className="cert-card hairline-card p-6 sm:p-8 flex flex-col justify-between gap-6 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF5A1F] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="px-2.5 py-1 border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 font-display text-[10px] tracking-[0.2em] uppercase text-[#FF5A1F]">
                    {cert.index} // {cert.badge}
                  </span>
                  <div className="w-9 h-9 border border-white/15 flex items-center justify-center text-[#999999] group-hover:border-[#FF5A1F] group-hover:text-[#FF5A1F] transition-colors">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-tight leading-[1.12] text-white group-hover:text-[#FF5A1F] transition-colors">
                  {cert.title}
                </h3>

                <p className="mt-2.5 text-sm font-medium text-white/90">{cert.issuer}</p>
                <p className="mt-3 text-xs sm:text-sm text-[#999999] leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#999999]">
                    <Clock className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" />
                    <span>{cert.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white font-display tracking-[0.12em]">
                    <Calendar className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {cert.documentUrl ? (
                  <a
                    href={cert.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="PDF"
                    className="inline-flex items-center justify-between px-4 py-2.5 border border-white/15 bg-[#050505] font-display text-[10px] tracking-[0.2em] uppercase text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <span>VIEW CERTIFICATE PDF</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-between px-4 py-2.5 border border-white/10 bg-[#050505] font-display text-[10px] tracking-[0.2em] uppercase text-[#777777]">
                    <span>RESUME VERIFIED RECORD</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
