import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CinematicIntroProps {
  onComplete: () => void;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&';

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const exclamationRef = useRef<HTMLDivElement>(null);

  const [percent, setPercent] = useState(0);
  const [displayText, setDisplayText] = useState('SHEIK JAITH');
  const [roleText, setRoleText] = useState('');
  const [glitching, setGlitching] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (reducedMotion) {
      finishIntro();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(overlayRef.current, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.7,
            ease: 'power4.inOut',
            onComplete: finishIntro,
          });
        },
      });

      // Phase 1: Exclamation drop / minimal graphical crosshair + loading %
      tl.fromTo(
        exclamationRef.current,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.35, ease: 'power3.out' }
      );

      tl.to(
        counter,
        {
          val: 100,
          duration: 1.05,
          ease: 'power2.inOut',
          onUpdate: () => {
            const v = Math.round(counter.val);
            setPercent(v);
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${v / 100})`;
            }
          },
        },
        0.05
      );

      // Phase 2: Reveal SHEIK JAITH with massive typography (morphing out of exclamation mark)
      tl.to(exclamationRef.current, {
        scale: 0.6,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, scale: 0.92, letterSpacing: '0.28em' },
        {
          opacity: 1,
          scale: 1,
          letterSpacing: '0.04em',
          duration: 0.45,
          ease: 'expo.out',
        },
        '-=0.05'
      );

      // Phase 3: Subtle glitch + scramble morph to CREATIVE DEVELOPER (homage to reference video)
      tl.call(() => {
        setGlitching(true);
        const target = 'CREATIVE DEVELOPER';
        let frame = 0;
        const maxFrames = 14;
        const interval = window.setInterval(() => {
          frame += 1;
          const progress = frame / maxFrames;
          const resolvedCount = Math.floor(progress * target.length);
          const next = target
            .split('')
            .map((char, idx) => {
              if (char === ' ') return ' ';
              if (idx < resolvedCount) return char;
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join('');
          setDisplayText(next);
          if (frame >= maxFrames) {
            window.clearInterval(interval);
            setDisplayText(target);
            setGlitching(false);
            setRoleText('SHEIK JAITH // INITIALIZED');
          }
        }, 32);
      });

      tl.to({}, { duration: 0.72 });

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
        '-=0.3'
      );

      tl.to({}, { duration: 0.35 });
    }, overlayRef);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'inset(0 0 0 0)' }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden select-none px-6"
      role="dialog"
      aria-label="Portfolio loading sequence"
    >
      {/* Subtle center radial spotlight like reference video */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(255,90,31,0.03) 22%, rgba(5,5,5,0) 60%)',
        }}
      />

      {/* Minimal architectural corner brackets */}
      <div className="absolute top-6 left-6 w-5 h-5 border-t border-l border-white/25" />
      <div className="absolute top-6 right-6 w-5 h-5 border-t border-r border-white/25" />
      <div className="absolute bottom-6 left-6 w-5 h-5 border-b border-l border-white/25" />
      <div className="absolute bottom-6 right-6 w-5 h-5 border-b border-r border-white/25" />

      {/* Top micro metadata */}
      <div className="absolute top-7 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[10px] tracking-[0.26em] uppercase text-[#999999]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
        <span>SYSTEM BOOT // PORTFOLIO</span>
      </div>

      {/* Center dynamic reveal */}
      <div className="relative flex flex-col items-center justify-center text-center max-w-5xl w-full min-h-[180px]">
        {/* Exclamation drop motif from reference video */}
        <div
          ref={exclamationRef}
          aria-hidden="true"
          className="absolute flex flex-col items-center gap-2 pointer-events-none"
        >
          <div className="w-2.5 h-14 bg-white rounded-sm" />
          <div className="w-2.5 h-2.5 bg-[#FF5A1F] rounded-full" />
        </div>

        <h1
          ref={titleRef}
          className={`opacity-0 font-display font-bold uppercase text-metallic tracking-tight leading-none text-3xl sm:text-5xl md:text-7xl lg:text-8xl ${
            glitching ? 'glitch-active' : ''
          }`}
        >
          {displayText}
        </h1>

        <p
          ref={subtitleRef}
          className="opacity-0 mt-5 text-[11px] sm:text-xs font-display tracking-[0.35em] uppercase text-[#FF5A1F]"
        >
          {roleText || 'SHEIK JAITH'}
        </p>
      </div>

      {/* Bottom loading percentage & hairline progress bar */}
      <div className="absolute bottom-8 left-6 right-6 max-w-xl mx-auto flex flex-col gap-3">
        <div className="flex items-center justify-between text-[11px] font-display tracking-[0.2em] uppercase">
          <span className="text-[#999999]">LOADING EXPERIENCE</span>
          <span className="text-white tabular-nums font-semibold">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>

        <div className="w-full h-[2px] bg-white/10 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full bg-[#FF5A1F] origin-left scale-x-0 transition-transform duration-75"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={finishIntro}
            className="text-[10px] tracking-[0.24em] uppercase text-[#999999] hover:text-[#FF5A1F] transition-colors"
          >
            SKIP INTRO [ESC]
          </button>
        </div>
      </div>
    </div>
  );
};
