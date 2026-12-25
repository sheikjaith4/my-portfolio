import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Copy,
  Download,
  FileText,
  FolderGit2,
  RotateCcw,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, ProjectSlot } from '../data/portfolio';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface CommandItem {
  id: string;
  group: 'NAVIGATION' | 'CASE STUDIES' | 'DOCUMENTS' | 'ACTIONS';
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenProject: (project: ProjectSlot) => void;
  onOpenResume: () => void;
  onReplayIntro: () => void;
  onToast: (msg: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
  onOpenProject,
  onOpenResume,
  onReplayIntro,
  onToast,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const navCommands: CommandItem[] = PORTFOLIO_DATA.navItems.map((item) => ({
      id: `nav-${item.id}`,
      group: 'NAVIGATION',
      title: `Jump to ${item.label}`,
      subtitle: `Scroll smoothly to #${item.id}`,
      icon: item.id === 'terminal' ? Terminal : ArrowRight,
      action: () => {
        onNavigate(item.id);
        onClose();
      },
    }));

    const projectCommands: CommandItem[] = PORTFOLIO_DATA.projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: 'CASE STUDIES',
      title: `Case Study: ${project.title}`,
      subtitle: project.technologies.join(' · '),
      icon: FolderGit2,
      action: () => {
        onOpenProject(project);
        onClose();
      },
    }));

    const docCommands: CommandItem[] = [
      ...PORTFOLIO_DATA.experience.map((exp) => ({
        id: `doc-exp-${exp.index}`,
        group: 'DOCUMENTS' as const,
        title: `PDF: ${exp.role} (${exp.organization})`,
        subtitle: exp.issuedDate,
        icon: Briefcase,
        action: () => {
          window.open(exp.documentUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
      ...PORTFOLIO_DATA.certifications
        .filter((c) => c.documentUrl)
        .map((cert) => ({
          id: `doc-cert-${cert.index}`,
          group: 'DOCUMENTS' as const,
          title: `PDF: ${cert.title} (${cert.issuer})`,
          subtitle: cert.date,
          icon: Award,
          action: () => {
            if (cert.documentUrl) {
              window.open(cert.documentUrl, '_blank', 'noopener,noreferrer');
            }
            onClose();
          },
        })),
    ];

    const actionCommands: CommandItem[] = [
      {
        id: 'act-open-resume',
        group: 'ACTIONS',
        title: 'Open Dedicated ATS Resume Page',
        subtitle: 'Preview A4 layout & export vector PDF',
        icon: FileText,
        action: () => {
          onOpenResume();
          onClose();
        },
      },
      {
        id: 'act-download-resume-pdf',
        group: 'ACTIONS',
        title: 'Download Resume PDF (A4)',
        subtitle: 'Sheik_Jaith_Resume_A4.pdf',
        icon: Download,
        action: () => {
          const filename = downloadResumePdf('concise');
          onToast(`Downloaded ${filename}`);
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'ACTIONS',
        title: 'Copy Email Address',
        subtitle: PORTFOLIO_DATA.brand.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PORTFOLIO_DATA.brand.email);
          onToast(`Copied ${PORTFOLIO_DATA.brand.email}`);
          onClose();
        },
      },
      {
        id: 'act-copy-phone',
        group: 'ACTIONS',
        title: 'Copy Phone Number',
        subtitle: PORTFOLIO_DATA.brand.phone,
        icon: FileText,
        action: () => {
          navigator.clipboard?.writeText(PORTFOLIO_DATA.brand.phone);
          onToast(`Copied ${PORTFOLIO_DATA.brand.phone}`);
          onClose();
        },
      },
      {
        id: 'act-skills',
        group: 'ACTIONS',
        title: 'Inspect Tech Stack',
        subtitle: 'Python, HTML5, CSS3, JavaScript, Git, GitHub',
        icon: Code2,
        action: () => {
          onNavigate('skills');
          onClose();
        },
      },
      {
        id: 'act-replay',
        group: 'ACTIONS',
        title: 'Replay Cinematic Intro',
        subtitle: 'Restart opening boot animation',
        icon: RotateCcw,
        action: () => {
          onClose();
          onReplayIntro();
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...docCommands, ...actionCommands];
  }, [onClose, onNavigate, onOpenProject, onOpenResume, onReplayIntro, onToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ y: -16, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#0A0A0A] border border-white/20 shadow-2xl overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-[#FF5A1F] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, project, or certificate..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder-[#777777] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 text-[#999999] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/5">
              {filtered.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#999999]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left transition-colors ${
                        isActive ? 'bg-[#FF5A1F]/15' : 'hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-8 h-8 border flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'border-[#FF5A1F] text-[#FF5A1F]'
                              : 'border-white/15 text-[#999999]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#999999] truncate">{item.subtitle}</p>
                        </div>
                      </div>
                      <span className="font-display text-[9px] tracking-[0.2em] uppercase text-[#FF5A1F] shrink-0">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Shortcuts */}
            <div className="px-5 py-3 bg-[#050505] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-display tracking-[0.18em] uppercase text-[#999999]">
              <span>↑↓ NAVIGATE · ENTER EXECUTE · ESC CLOSE</span>
              <span className="text-[#FF5A1F]">CTRL + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
