import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Braces,
  Code2,
  Cpu,
  Figma,
  FolderGit2,
  GitBranch,
  Globe,
  Server,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<SkillItem['category']> = [
  'PROGRAMMING',
  'WEB TECHNOLOGIES',
  'VERSION CONTROL',
  'APPLIED & EXPLORED',
];

const getSkillIcon = (name: string) => {
  switch (name) {
    case 'Python':
      return Terminal;
    case 'HTML5':
      return Code2;
    case 'CSS3':
      return Braces;
    case 'JavaScript':
      return Globe;
    case 'Git':
      return GitBranch;
    case 'GitHub':
      return FolderGit2;
    case 'React':
      return Cpu;
    case 'Node.js':
      return Server;
    case 'Figma':
    default:
      return Figma;
  }
};

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeSkill, setActiveSkill] = useState<SkillItem>(PORTFOLIO_DATA.skills[0]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.skill-tile');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
              <span className="w-6 h-[1px] bg-[#FF5A1F]" />
              <span>02 // TECHNICAL CAPABILITIES</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              MY TECH STACK.
            </h2>
          </div>

          <div className="hairline-card px-5 py-4 max-w-md w-full">
            <div className="flex items-center justify-between text-[10px] font-display tracking-[0.22em] uppercase text-[#999999]">
              <span>
                {activeSkill.code} // {activeSkill.source}
              </span>
              <span className="text-[#FF5A1F]">{activeSkill.category}</span>
            </div>
            <p className="font-display text-lg font-bold text-white mt-1.5">
              {activeSkill.name}
            </p>
            <p className="text-xs text-[#999999] mt-1">{activeSkill.focus}</p>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => {
            const items = PORTFOLIO_DATA.skills.filter((s) => s.category === category);
            return (
              <div key={category} className="hairline-card p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <span className="font-display text-[10px] font-semibold tracking-[0.2em] uppercase text-[#999999]">
                    {category}
                  </span>
                  <span className="font-display text-[10px] tracking-[0.2em] text-[#FF5A1F]">
                    0{items.length}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {items.map((skill) => {
                    const Icon = getSkillIcon(skill.name);
                    const isSelected = activeSkill.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setActiveSkill(skill)}
                        onFocus={() => setActiveSkill(skill)}
                        onClick={() => setActiveSkill(skill)}
                        data-cursor="INSPECT"
                        className={`skill-tile group relative w-full text-left p-3.5 border transition-all duration-300 flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-[#111111] border-[#FF5A1F]'
                            : 'bg-[#050505] border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 shrink-0 flex items-center justify-center border transition-colors ${
                              isSelected
                                ? 'border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]'
                                : 'border-white/15 text-[#999999] group-hover:text-white'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-base sm:text-lg font-bold tracking-tight text-white truncate">
                              {skill.name}
                            </p>
                            <p className="text-[10px] font-display tracking-[0.16em] uppercase text-[#888888]">
                              {skill.source}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
