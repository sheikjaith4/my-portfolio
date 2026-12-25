import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Command, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenPalette: () => void;
  onOpenResume: () => void;
  isResumeView?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenPalette,
  onOpenResume,
  isResumeView = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/10 py-3'
            : 'bg-gradient-to-b from-[#050505]/90 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-3">
          {/* Brand mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            data-cursor="TOP"
            className="group inline-flex items-center gap-2.5 shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF5A1F] group-hover:scale-125 transition-transform" />
            <span className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] text-white uppercase">
              {PORTFOLIO_DATA.brand.name}
            </span>
          </a>

          {/* Desktop floating nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 bg-[#0A0A0A]/85 border border-white/10 px-1.5 py-1.5 backdrop-blur-md"
          >
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  data-cursor="GO"
                  className={`relative px-2.5 py-1.5 text-[10px] font-display font-medium tracking-[0.15em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#050505]' : 'text-[#999999] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FF5A1F]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right actions: Resume + Command Palette + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              data-cursor="RESUME"
              aria-label="Open ATS Resume page"
              className={`inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-display font-semibold tracking-[0.18em] uppercase transition-colors ${
                isResumeView
                  ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#050505]'
                  : 'border-white/15 bg-[#0A0A0A]/90 text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]'
              }`}
            >
              <FileText className={`w-3.5 h-3.5 ${isResumeView ? 'text-[#050505]' : 'text-[#FF5A1F]'}`} />
              <span>RESUME</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              data-cursor="CMD"
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex items-center gap-2 border border-white/15 bg-[#0A0A0A]/90 px-3 py-2 text-[10px] font-display tracking-[0.18em] uppercase text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
            >
              <Command className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span className="hidden sm:inline">CTRL + K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center gap-2 border border-white/15 bg-[#0A0A0A] px-3.5 py-2 text-[10px] font-display tracking-[0.2em] uppercase text-white hover:border-[#FF5A1F] transition-colors"
            >
              <span>{mobileOpen ? 'CLOSE' : 'MENU'}</span>
              {mobileOpen ? (
                <X className="w-3.5 h-3.5 text-[#FF5A1F]" />
              ) : (
                <Menu className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#050505] pt-24 pb-10 px-6 flex flex-col justify-between xl:hidden overflow-y-auto"
          >
            <div className="flex flex-col border-t border-white/10">
              {PORTFOLIO_DATA.navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + idx * 0.03, duration: 0.3 }}
                    onClick={() => handleNavClick(item.id)}
                    className="group flex items-center justify-between py-3.5 border-b border-white/10 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-xs tracking-[0.2em] text-[#FF5A1F]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-xl sm:text-3xl font-bold tracking-tight uppercase transition-colors ${
                          isActive ? 'text-[#FF5A1F]' : 'text-white group-hover:text-[#FF5A1F]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                        isActive ? 'text-[#FF5A1F]' : 'text-[#999999]'
                      }`}
                    />
                  </motion.button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="group flex items-center justify-between py-3.5 border-b border-white/10 text-left"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-xs tracking-[0.2em] text-[#FF5A1F]">
                    10
                  </span>
                  <span
                    className={`font-display text-xl sm:text-3xl font-bold tracking-tight uppercase transition-colors ${
                      isResumeView ? 'text-[#FF5A1F]' : 'text-white group-hover:text-[#FF5A1F]'
                    }`}
                  >
                    ATS RESUME (PDF)
                  </span>
                </div>
                <FileText className="w-5 h-5 text-[#FF5A1F]" />
              </button>
            </div>

            <div className="pt-8 flex flex-col gap-2 text-xs text-[#999999]">
              <p className="uppercase tracking-[0.2em] text-white font-display">
                {PORTFOLIO_DATA.brand.shortRole}
              </p>
              <p>{PORTFOLIO_DATA.brand.location}</p>
              <a
                href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                className="text-[#FF5A1F] hover:underline"
              >
                {PORTFOLIO_DATA.brand.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
