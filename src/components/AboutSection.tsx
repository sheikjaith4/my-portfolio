import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Mail, GraduationCap, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLParagraphElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const words = PORTFOLIO_DATA.about.summary.split(' ');

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const wordSpans = wordsContainerRef.current?.querySelectorAll('.about-word');
      if (wordSpans && wordSpans.length > 0) {
        gsap.fromTo(
          wordSpans,
          { color: '#454545' },
          {
            color: '#FFFFFF',
            stagger: 0.035,
            ease: 'none',
            scrollTrigger: {
              trigger: wordsContainerRef.current,
              start: 'top 82%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          }
        );
      }

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', scale: 1.05, opacity: 0.3 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 82%',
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
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F]">
            <span className="w-6 h-[1px] bg-[#FF5A1F]" />
            <span>01 // ABOUT ME</span>
          </div>
          <span className="hidden sm:inline-block text-[11px] font-display tracking-[0.22em] uppercase text-[#999999]">
            PROFILE & BACKGROUND
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              {PORTFOLIO_DATA.about.heading}
            </h2>

            <div className="hairline-card p-6 sm:p-8 lg:p-10 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 text-[10px] font-display tracking-[0.24em] uppercase text-[#999999]">
                <span>// SUMMARY</span>
                <span className="text-[#FF5A1F]">TAMIL NADU, INDIA</span>
              </div>

              <p
                ref={wordsContainerRef}
                className="font-display text-lg sm:text-2xl lg:text-[1.58rem] leading-[1.48] font-medium tracking-[-0.01em]"
              >
                {words.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`about-word inline-block mr-[0.28em] transition-colors ${
                      reducedMotion ? 'text-white' : 'text-[#454545]'
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </p>

              <p className="mt-6 pt-6 border-t border-white/10 text-sm text-[#999999] leading-relaxed">
                {PORTFOLIO_DATA.about.secondaryNote}
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="hairline-card p-3 relative group">
              <div
                ref={imageWrapRef}
                className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#111111]"
              >
                <img
                  src={PORTFOLIO_DATA.brand.portraitPath}
                  alt="Portrait of Sheik Jaith"
                  loading="lazy"
                  className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-xs tracking-[0.2em] uppercase text-[#FF5A1F]">
                      IDENTITY
                    </p>
                    <p className="font-display text-lg font-bold tracking-tight text-white">
                      {PORTFOLIO_DATA.brand.name}
                    </p>
                  </div>
                  <span className="text-[10px] font-display tracking-[0.2em] uppercase border border-white/20 bg-[#050505]/80 px-2.5 py-1 text-white">
                    AI &amp; DS
                  </span>
                </div>
              </div>
            </div>

            <div className="hairline-card divide-y divide-white/10">
              <div className="p-5 flex items-start gap-3.5">
                <User className="w-4 h-4 text-[#FF5A1F] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-display tracking-[0.22em] uppercase text-[#999999]">
                    PERSONAL IDENTITY
                  </p>
                  <p className="text-sm text-white mt-1 font-medium">
                    {PORTFOLIO_DATA.brand.fullIdentity}
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <GraduationCap className="w-4 h-4 text-[#FF5A1F] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-display tracking-[0.22em] uppercase text-[#999999]">
                    CURRENT EDUCATION
                  </p>
                  <p className="text-sm text-white mt-1 font-medium">
                    B.Tech — Artificial Intelligence and Data Science
                  </p>
                  <p className="text-xs text-[#999999] mt-0.5">
                    PRIST Deemed to be University · Reg. No: 2301AD10117
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                <div className="p-5 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF5A1F] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] font-display tracking-[0.22em] uppercase text-[#999999]">
                      LOCATION
                    </p>
                    <p className="text-sm text-white mt-1">{PORTFOLIO_DATA.brand.location}</p>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF5A1F] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-display tracking-[0.22em] uppercase text-[#999999]">
                      DIRECT EMAIL
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                      className="text-sm text-white hover:text-[#FF5A1F] transition-colors mt-1 block truncate"
                    >
                      {PORTFOLIO_DATA.brand.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
