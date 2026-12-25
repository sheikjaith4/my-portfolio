import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ParticlePortraitCanvas } from './ParticlePortraitCanvas';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  introDone: boolean;
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  introDone,
  onNavigate,
  onOpenResume,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!introDone || reducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = headlineRef.current?.querySelectorAll('.hero-line-inner');
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.08,
            ease: 'power4.out',
          }
        );
      }

      gsap.fromTo(
        [metaRef.current, ctaRef.current],
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.25,
          ease: 'power3.out',
        }
      );

      if (bgTextRef.current) {
        gsap.to(bgTextRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10"
    >
      {/* Massive background watermark typography */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none overflow-hidden"
      >
        <span className="font-display font-bold uppercase text-[17vw] leading-[0.85] tracking-tighter text-white/[0.025] whitespace-nowrap">
          {PORTFOLIO_DATA.brand.name}
        </span>
        <span className="font-display font-bold uppercase text-[11vw] leading-[0.9] tracking-tight text-[#FF5A1F]/[0.03] whitespace-nowrap">
          AI & DATA SCIENCE
        </span>
      </div>

      {/* Interactive Particle Portrait inspired by reference video */}
      <div className="absolute inset-0 z-10">
        <ParticlePortraitCanvas imageSrc={PORTFOLIO_DATA.brand.portraitPath} />
      </div>

      {/* Bottom radial & linear contrast scrim so foreground typography stays razor-sharp */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[62%] z-20 pointer-events-none bg-gradient-to-t from-[#050505] via-[#050505]/82 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 z-20 pointer-events-none bg-gradient-to-b from-[#050505]/90 to-transparent"
      />

      {/* Top Hero Identity Strip */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-3 border border-white/10 bg-[#0A0A0A]/80 backdrop-blur-sm px-3.5 py-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A1F] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A1F]" />
          </span>
          <span className="font-display text-[11px] tracking-[0.22em] uppercase text-white">
            {PORTFOLIO_DATA.brand.name}
          </span>
          <span className="text-white/20">/</span>
          <span className="text-[11px] tracking-[0.14em] uppercase text-[#999999]">
            {PORTFOLIO_DATA.brand.shortRole}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[11px] font-display tracking-[0.2em] uppercase text-[#999999]">
          <span className="w-8 h-[1px] bg-[#FF5A1F]" />
          <span>{PORTFOLIO_DATA.brand.location}</span>
        </div>
      </div>

      {/* Bottom Hero Foreground Editorial Block */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 mt-auto pt-36 sm:pt-44">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Massive Editorial Display Headline */}
          <div className="lg:col-span-7">
            <h1
              ref={headlineRef}
              className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[13vw] sm:text-[9.2vw] lg:text-[6.2vw] xl:text-[5.5rem]"
            >
              {PORTFOLIO_DATA.hero.headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span
                    className={`hero-line-inner block ${
                      i % 2 === 1 ? 'text-[#FF5A1F]' : 'text-metallic'
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* Right: Identity, Description, Magnetic CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-6 pb-1">
            <div ref={metaRef} className="border-l-2 border-[#FF5A1F] pl-4 sm:pl-5 space-y-2">
              <p className="font-display text-xs tracking-[0.24em] uppercase text-[#FF5A1F]">
                {PORTFOLIO_DATA.brand.fullIdentity}
              </p>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed max-w-md">
                “{PORTFOLIO_DATA.hero.description}”
              </p>
            </div>

            <div ref={ctaRef} className="flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton
                variant="primary"
                onClick={() => onNavigate('work')}
                cursorLabel="WORK"
              >
                <span>{PORTFOLIO_DATA.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => onNavigate('contact')}
                cursorLabel="CONTACT"
              >
                <Mail className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>{PORTFOLIO_DATA.hero.secondaryCta}</span>
              </MagneticButton>

              <MagneticButton
                variant="outline"
                onClick={onOpenResume}
                cursorLabel="RESUME"
              >
                <FileText className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>RESUME PDF</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 pt-5 border-t border-white/10 flex items-center justify-between text-[10px] font-display tracking-[0.24em] uppercase text-[#999999]">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            data-cursor="SCROLL"
            className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
          >
            <span className="flex items-center justify-center w-6 h-6 border border-white/20 text-[#FF5A1F]">
              <ArrowDown className="w-3 h-3 animate-bounce" />
            </span>
            <span>SCROLL TO EXPLORE</span>
          </button>

          <span className="hidden sm:inline-block text-white/40">
            MOVE CURSOR ACROSS PORTRAIT
          </span>
        </div>
      </div>
    </section>
  );
};
