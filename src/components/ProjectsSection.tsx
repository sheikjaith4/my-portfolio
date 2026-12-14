import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderCode, Globe, X } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectCategory, ProjectSlot } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  selectedProject: ProjectSlot | null;
  onSelectProject: (project: ProjectSlot | null) => void;
}

type FilterOption = 'All Projects' | ProjectCategory;

const FILTERS: FilterOption[] = [
  'All Projects',
  'AI & Machine Learning',
  'Web Development',
  'IoT & Hardware',
  'Cybersecurity',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedProject,
  onSelectProject,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterOption>('All Projects');
  const reducedMotion = usePrefersReducedMotion();

  const visibleProjects =
    filter === 'All Projects'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.filterGroup === filter);

  const getCountForFilter = (category: FilterOption) =>
    category === 'All Projects'
      ? PORTFOLIO_DATA.projects.length
      : PORTFOLIO_DATA.projects.filter((p) => p.filterGroup === category).length;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const header = sectionRef.current?.querySelector('.projects-header');
      if (header) {
        gsap.fromTo(
          header,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSelectProject]);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1200px) translateY(-6px) rotateX(${(-py * 4).toFixed(
      2
    )}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform =
      'perspective(1200px) translateY(0px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="projects-header flex flex-col gap-8 mb-12 sm:mb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
                <span className="w-6 h-[1px] bg-[#FF5A1F]" />
                <span>06 // ENGINEERING &amp; PRODUCT GALLERY</span>
              </div>
              <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl text-metallic">
                SELECTED WORK.
              </h2>
            </div>

            <p className="text-sm text-[#999999] max-w-xl leading-relaxed">
              Curated software, AI/ML, IoT, and cybersecurity systems—retaining all existing portfolio builds alongside expanded case studies.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div
            className="flex flex-wrap gap-2.5 pt-2 border-t border-white/10"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              const count = getCountForFilter(item);
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  data-cursor="FILTER"
                  className={`relative px-4 py-2.5 border font-display text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 inline-flex items-center gap-2 ${
                    active
                      ? 'border-[#FF5A1F] text-[#050505] font-bold'
                      : 'border-white/15 bg-[#0A0A0A] text-[#999999] hover:text-white hover:border-white/35'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#FF5A1F]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                  <span
                    className={`relative z-10 text-[10px] ${
                      active ? 'text-[#050505]/75' : 'text-[#FF5A1F]'
                    }`}
                  >
                    ({String(count).padStart(2, '0')})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 16:9 Project Gallery Grid */}
        <motion.div
          layout={!reducedMotion}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.04, 0.24) }}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{
                  transition:
                    'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.35s ease',
                }}
                className="group relative bg-[#0A0A0A] border border-white/10 hover:border-[#FF5A1F]/70 hover:shadow-[0_20px_50px_-15px_rgba(255,90,31,0.22)] p-5 flex flex-col justify-between gap-5 overflow-hidden"
              >
                {/* Subtle ambient glow sheen on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top_right,rgba(255,90,31,0.12),transparent_55%)]"
                />

                <div className="relative z-10 flex flex-col gap-4">
                  {/* 16:9 Thumbnail Image */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    data-cursor="VIEW"
                    aria-label={`Inspect ${project.title}`}
                    className="relative aspect-video w-full bg-[#050505] border border-white/10 overflow-hidden block text-left"
                  >
                    <img
                      src={project.screenshotUrl}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
                    />

                    {/* Subtle gradient vignette */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-black/25 opacity-80 group-hover:opacity-65 transition-opacity duration-300"
                    />

                    {/* Top Index + Category Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 bg-[#050505]/85 backdrop-blur-sm border border-white/15 font-display text-[10px] tracking-[0.18em] text-[#FF5A1F]">
                        // {project.index}
                      </span>
                      <span className="px-2.5 py-1 bg-[#050505]/85 backdrop-blur-sm border border-white/15 font-display text-[9px] tracking-[0.14em] uppercase text-white">
                        {project.filterGroup}
                      </span>
                    </div>
                  </button>

                  {/* Title & Short Description */}
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight leading-snug text-white group-hover:text-[#FF5A1F] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#999999] mt-2.5 leading-relaxed line-clamp-3">
                      {project.shortSummary}
                    </p>
                  </div>
                </div>

                {/* Stack Badges + Action Buttons */}
                <div className="relative z-10 flex flex-col gap-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-white/12 bg-[#050505] text-[10px] font-display tracking-[0.14em] uppercase text-white/90 group-hover:border-white/25 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-cursor="OPEN"
                      className="flex-1 min-w-[130px] inline-flex items-center justify-between px-4 py-2.5 bg-[#111111] border border-white/15 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#050505] text-white font-display text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="GITHUB"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-white/15 bg-[#050505] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] font-display text-[10px] tracking-[0.15em] uppercase transition-colors"
                      >
                        <FolderCode className="w-3.5 h-3.5 text-[#FF5A1F]" />
                        <span>GITHUB</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE"
                        aria-label={`Open ${project.title} live demo`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#FF5A1F] text-[#050505] hover:bg-white font-display text-[10px] font-bold tracking-[0.15em] uppercase transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>LIVE DEMO</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Individual Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-[105] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} case study`}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 14, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="hairline-card max-w-3xl w-full p-6 sm:p-10 relative my-auto max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 w-9 h-9 border border-white/15 flex items-center justify-center text-[#999999] hover:text-white hover:border-[#FF5A1F]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 text-[11px] font-display tracking-[0.22em] uppercase text-[#FF5A1F]">
                <span>CASE STUDY // {selectedProject.index}</span>
                <span className="text-white/25">|</span>
                <span className="text-[#999999]">{selectedProject.filterGroup}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mt-2 pr-10">
                {selectedProject.title}
              </h3>

              {/* 16:9 Case Study Visual */}
              <div className="mt-6 aspect-video w-full bg-[#050505] border border-white/10 overflow-hidden">
                <img
                  src={selectedProject.screenshotUrl}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Case Study Structured Sections */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 border border-white/10 bg-[#050505]">
                  <p className="font-display text-[10px] tracking-[0.22em] uppercase text-[#FF5A1F] mb-2">
                    01 // OVERVIEW
                  </p>
                  <p className="text-sm text-[#CCCCCC] leading-relaxed">
                    {selectedProject.caseStudy.overview}
                  </p>
                </div>

                <div className="p-5 border border-white/10 bg-[#050505]">
                  <p className="font-display text-[10px] tracking-[0.22em] uppercase text-[#FF5A1F] mb-2">
                    02 // TECHNOLOGY STACK
                  </p>
                  <p className="text-sm text-[#CCCCCC] leading-relaxed mb-3">
                    {selectedProject.caseStudy.architectureNote}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-white/15 text-[10px] font-display uppercase text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 border border-white/10 bg-[#050505]">
                  <p className="font-display text-[10px] tracking-[0.22em] uppercase text-[#FF5A1F] mb-2">
                    03 // ENGINEERING FOCUS
                  </p>
                  <p className="text-sm text-[#999999] leading-relaxed">
                    {selectedProject.caseStudy.challengePlaceholder}
                  </p>
                </div>

                <div className="p-5 border border-white/10 bg-[#050505]">
                  <p className="font-display text-[10px] tracking-[0.22em] uppercase text-[#FF5A1F] mb-2">
                    04 // STATUS &amp; DEPLOYMENT
                  </p>
                  <p className="text-sm text-[#999999] leading-relaxed">
                    {selectedProject.caseStudy.outcomePlaceholder}
                  </p>
                </div>
              </div>

              {/* Action Bar — only real URLs */}
              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5A1F] text-[#050505] font-display text-xs font-bold tracking-[0.16em] uppercase hover:bg-white transition-colors"
                    >
                      <FolderCode className="w-4 h-4" />
                      <span>GITHUB REPOSITORY</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white font-display text-xs tracking-[0.16em] uppercase hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                    >
                      <Globe className="w-4 h-4 text-[#FF5A1F]" />
                      <span>LIVE DEMO</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
