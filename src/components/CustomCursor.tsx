import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-active');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor], input, textarea'
      ) as HTMLElement | null;

      if (target) {
        setIsHovering(true);
        setLabel(target.getAttribute('data-cursor') || '');
      } else {
        setIsHovering(false);
        setLabel('');
      }
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[120] hidden md:block transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`rounded-full transition-all duration-200 ${
            isHovering
              ? 'w-2 h-2 bg-[#FF5A1F]'
              : 'w-2 h-2 bg-white mix-blend-difference'
          }`}
        />
      </div>

      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[119] hidden md:flex items-center justify-center transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ${
            isHovering
              ? label
                ? 'w-16 h-16 border-[#FF5A1F] bg-[#FF5A1F]/15 backdrop-blur-[2px]'
                : 'w-11 h-11 border-[#FF5A1F]/80 bg-[#FF5A1F]/10'
              : 'w-8 h-8 border-white/30'
          }`}
        >
          {label && isHovering && (
            <span className="font-display text-[9px] font-semibold tracking-[0.16em] text-white uppercase">
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  );
};
