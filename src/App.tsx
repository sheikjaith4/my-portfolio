import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA, ProjectSlot } from './data/portfolio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { InterestsSection } from './components/InterestsSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DeveloperTerminal } from './components/DeveloperTerminal';
import { InteractiveDotMatrixBanner } from './components/InteractiveDotMatrixBanner';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [introDone, setIntroDone] = useState<boolean>(reducedMotion);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectSlot | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

  // Sync Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Global Ctrl+K / Cmd+K Command Palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Active section detection for floating navigation
  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [introDone]);

  const handleNavigate = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleBackToTop = () => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white relative selection:bg-[#FF5A1F] selection:text-[#050505]">
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />

      {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        onOpenProject={(proj) => {
          handleNavigate('work');
          setSelectedProject(proj);
        }}
        onReplayIntro={() => setIntroDone(false)}
        onToast={showToast}
      />

      <main>
        <HeroSection introDone={introDone} onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <InterestsSection />
        <EducationSection />
        <CertificationsSection />
        <ProjectsSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <DeveloperTerminal onNavigate={handleNavigate} />
        <InteractiveDotMatrixBanner />
      </main>

      <ContactSection onBackToTop={handleBackToTop} onToast={showToast} />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-6 right-6 z-[120] border border-[#FF5A1F] bg-[#0A0A0A] px-4 py-3 font-display text-xs tracking-[0.14em] uppercase text-white shadow-xl"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF5A1F] mr-2.5" />
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
