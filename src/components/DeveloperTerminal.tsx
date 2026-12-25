import React, { useRef, useState } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

interface DeveloperTerminalProps {
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'resume',
  'experience',
  'skills',
  'projects',
  'certs',
  'education',
  'contact',
];

export const DeveloperTerminal: React.FC<DeveloperTerminalProps> = ({
  onNavigate,
  onOpenResume,
}) => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'accent',
      text: 'SHEIK_JAITH.OS [v2.0.26] // INTERACTIVE PORTFOLIO SHELL',
    },
    {
      id: 2,
      type: 'out',
      text: 'Type "help" or click any command chip below to inspect verified records.',
    },
  ]);
  const outputRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);

  const pushLines = (entries: Array<{ type: TerminalLine['type']; text: string }>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
    window.setTimeout(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    }, 20);
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

    if (lower === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const out: Array<{ type: TerminalLine['type']; text: string }> = [
      { type: 'cmd', text: `sheik@portfolio:~$ ${trimmed}` },
    ];

    if (lower === 'help') {
      out.push({
        type: 'out',
        text: 'Commands: whoami | resume | skills | experience | education | certs | projects | contact | goto <section> | clear',
      });
    } else if (lower === 'resume' || lower === 'goto resume') {
      out.push({
        type: 'accent',
        text: 'Opening dedicated ATS Resume page (/resume)...',
      });
      onOpenResume();
    } else if (lower === 'whoami') {
      out.push({
        type: 'accent',
        text: `${PORTFOLIO_DATA.brand.name} — ${PORTFOLIO_DATA.brand.fullIdentity}`,
      });
      out.push({
        type: 'out',
        text: `Location: ${PORTFOLIO_DATA.brand.location} | PRIST Reg. No: 2301AD10117`,
      });
    } else if (lower === 'skills') {
      const resumeSkills = PORTFOLIO_DATA.skills
        .filter((s) => s.source === 'RESUME VERIFIED')
        .map((s) => s.name)
        .join(', ');
      const portfolioSkills = PORTFOLIO_DATA.skills
        .filter((s) => s.source === 'EXISTING PORTFOLIO')
        .map((s) => s.name)
        .join(', ');
      out.push({ type: 'accent', text: `Resume Verified: ${resumeSkills}` });
      out.push({ type: 'out', text: `Existing Portfolio Stack: ${portfolioSkills}` });
    } else if (lower === 'experience' || lower === 'deloitte' || lower === 'inforios') {
      PORTFOLIO_DATA.experience.forEach((exp) => {
        out.push({
          type: 'accent',
          text: `[${exp.type}] ${exp.role} @ ${exp.organization} (${exp.period})`,
        });
        out.push({
          type: 'out',
          text: `  ${exp.referenceOrCode} — ${exp.summary}`,
        });
      });
    } else if (lower === 'education') {
      PORTFOLIO_DATA.education.forEach((edu) => {
        out.push({
          type: 'out',
          text: `${edu.degree} (${edu.field}) — ${edu.institution} ${edu.highlight ? `[${edu.highlight}]` : ''}`,
        });
      });
    } else if (lower === 'certs') {
      PORTFOLIO_DATA.certifications.forEach((cert) => {
        out.push({
          type: 'out',
          text: `[${cert.date}] ${cert.title} — ${cert.issuer} (${cert.duration})`,
        });
      });
    } else if (lower === 'projects') {
      PORTFOLIO_DATA.projects.forEach((proj) => {
        out.push({
          type: 'out',
          text: `${proj.index}. ${proj.title} [${proj.technologies.join(', ')}] — ${proj.statusLabel}`,
        });
      });
    } else if (lower === 'contact') {
      out.push({
        type: 'accent',
        text: `Email: ${PORTFOLIO_DATA.brand.email} | Phone: ${PORTFOLIO_DATA.brand.phone}`,
      });
      out.push({ type: 'out', text: `Location: ${PORTFOLIO_DATA.brand.location}` });
      PORTFOLIO_DATA.socialLinks.forEach((s) => {
        out.push({
          type: 'out',
          text: `${s.label}: ${s.url || s.handlePlaceholder}`,
        });
      });
    } else if (lower.startsWith('goto ')) {
      const target = lower.replace('goto ', '').trim();
      const match = PORTFOLIO_DATA.navItems.find((n) => n.id === target);
      if (match) {
        out.push({ type: 'accent', text: `Navigating to #${match.id}...` });
        onNavigate(match.id);
      } else {
        out.push({
          type: 'out',
          text: `Unknown section "${target}". Try: ${PORTFOLIO_DATA.navItems.map((n) => n.id).join(', ')}`,
        });
      }
    } else {
      out.push({
        type: 'out',
        text: `Command not found: "${trimmed}". Type "help" for valid commands.`,
      });
    }

    pushLines(out);
    setInput('');
  };

  return (
    <section
      id="terminal"
      className="relative py-24 sm:py-28 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-display tracking-[0.26em] uppercase text-[#FF5A1F] mb-4">
              <span className="w-6 h-[1px] bg-[#FF5A1F]" />
              <span>07 // DEVELOPER SHELL</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-4xl sm:text-5xl lg:text-6xl text-metallic">
              INTERACTIVE TERMINAL.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#999999] max-w-md">
            Query verified skills, Inforios internship details, Deloitte simulation records, or jump between sections via CLI.
          </p>
        </div>

        {/* Brutalist Terminal Window */}
        <div className="hairline-card overflow-hidden">
          {/* Terminal Top Bar */}
          <div className="px-5 py-3.5 border-b border-white/10 bg-[#0D0D0D] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-display tracking-[0.18em] uppercase text-white">
              <TerminalIcon className="w-4 h-4 text-[#FF5A1F]" />
              <span>sheik@ai-ds-shell:~</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A1F]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            </div>
          </div>

          {/* Quick Command Chips */}
          <div className="px-5 py-3 border-b border-white/10 bg-[#080808] flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-display tracking-[0.2em] uppercase text-[#999999] mr-1">
              QUICK RUN:
            </span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2.5 py-1 border border-white/15 bg-[#050505] text-[11px] font-mono text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output Log */}
          <div
            ref={outputRef}
            className="p-5 sm:p-6 h-64 sm:h-72 overflow-y-auto font-mono text-xs sm:text-sm space-y-2 bg-[#050505]"
          >
            {lines.map((line) => (
              <div
                key={line.id}
                className={
                  line.type === 'cmd'
                    ? 'text-white font-semibold pt-1'
                    : line.type === 'accent'
                    ? 'text-[#FF5A1F]'
                    : 'text-[#BBBBBB]'
                }
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* Input Prompt */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="px-5 py-3.5 border-t border-white/10 bg-[#090909] flex items-center gap-3"
          >
            <span className="font-mono text-xs sm:text-sm text-[#FF5A1F] shrink-0">
              sheik@portfolio:~$
            </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter command (e.g. whoami, experience, goto work)..."
              aria-label="Developer terminal command input"
              className="w-full bg-transparent font-mono text-xs sm:text-sm text-white placeholder-[#666666] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Execute command"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FF5A1F] text-[#050505] font-display text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-white transition-colors shrink-0"
            >
              <span>RUN</span>
              <CornerDownLeft className="w-3 h-3" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
