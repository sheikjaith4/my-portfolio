import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  cursorLabel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  cursorLabel = 'CLICK',
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner || reducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    const innerXTo = gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' });
    const innerYTo = gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * 0.28);
      yTo(relY * 0.28);
      innerXTo(relX * 0.14);
      innerYTo(relY * 0.14);
    };

    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
      innerXTo(0);
      innerYTo(0);
    };

    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', onMouseLeave);
    return () => {
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reducedMotion]);

  const variantClasses = {
    primary:
      'bg-[#FF5A1F] text-[#050505] hover:bg-white hover:text-[#050505] border border-[#FF5A1F] hover:border-white font-semibold',
    secondary:
      'bg-[#0A0A0A] text-white border border-white/20 hover:border-[#FF5A1F] hover:text-[#FF5A1F] font-medium',
    outline:
      'bg-transparent text-white border border-white/25 hover:border-[#FF5A1F] hover:bg-[#FF5A1F]/10 font-medium',
  }[variant];

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm tracking-[0.14em] uppercase transition-colors duration-300 select-none ${variantClasses} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        data-cursor={cursorLabel}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        <span ref={innerRef} className="inline-flex items-center gap-2.5 pointer-events-none">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      data-cursor={cursorLabel}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      <span ref={innerRef} className="inline-flex items-center gap-2.5 pointer-events-none">
        {children}
      </span>
    </button>
  );
};
