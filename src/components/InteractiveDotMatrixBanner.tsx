import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

// 5x5 minimal pixel font for interactive dot-matrix homage (00:31 - 00:37 of reference video)
const GLYPHS: Record<string, string[]> = {
  B: ['11110', '10001', '11110', '10001', '11110'],
  U: ['10001', '10001', '10001', '10001', '01110'],
  I: ['111', '010', '010', '010', '111'],
  L: ['1000', '1000', '1000', '1000', '1111'],
  D: ['1110', '1001', '1001', '1001', '1110'],
  C: ['01111', '10000', '10000', '10000', '01111'],
  O: ['01110', '10001', '10001', '10001', '01110'],
  E: ['1111', '1000', '1110', '1000', '1111'],
  T: ['11111', '00100', '00100', '00100', '00100'],
  H: ['10001', '10001', '11111', '10001', '10001'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  S: ['01111', '10000', '01110', '00001', '11110'],
  P: ['11110', '10001', '11110', '10000', '10000'],
  ' ': ['00', '00', '00', '00', '00'],
};

interface MatrixDot {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  accent: boolean;
}

export const InteractiveDotMatrixBanner: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [energy, setEnergy] = useState(35);
  const energyRef = useRef(35);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    energyRef.current = energy;
  }, [energy]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const phrase = 'CODE TO CREATE';
    let dots: MatrixDot[] = [];
    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const buildDots = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const colsTotal = phrase
        .split('')
        .reduce((acc, ch) => acc + (GLYPHS[ch]?.[0].length || 2) + 1, -1);

      const cell = Math.max(4, Math.min(13, (width * 0.84) / colsTotal));
      const totalWidth = colsTotal * cell;
      const totalHeight = 5 * cell;
      const startX = (width - totalWidth) / 2;
      const startY = (height - totalHeight) / 2;

      const next: MatrixDot[] = [];
      let cursorCol = 0;
      phrase.split('').forEach((ch, charIdx) => {
        const glyph = GLYPHS[ch] || GLYPHS[' '];
        const rows = glyph.length;
        const cols = glyph[0].length;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (glyph[r][c] === '1') {
              const x = startX + (cursorCol + c) * cell;
              const y = startY + r * cell;
              next.push({
                ox: x,
                oy: y,
                x,
                y,
                vx: 0,
                vy: 0,
                accent: charIdx >= 8, // 'CREATE' highlighted in #FF5A1F
              });
            }
          }
        }
        cursorCol += cols + 1;
      });
      dots = next;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const jitter = (energyRef.current / 100) * 1.4;
      const blockSize = width < 640 ? 4 : 7;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 95;
            if (distSq < radius * radius && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const f = ((radius - dist) / radius) * 5.2;
              d.vx += (dx / dist) * f;
              d.vy += (dy / dist) * f;
            }
          }
          d.vx += (d.ox - d.x) * 0.09 + (Math.random() - 0.5) * jitter;
          d.vy += (d.oy - d.y) * 0.09 + (Math.random() - 0.5) * jitter;
          d.vx *= 0.82;
          d.vy *= 0.82;
          d.x += d.vx;
          d.y += d.vy;
        }

        ctx.fillStyle = d.accent ? '#FF5A1F' : '#FFFFFF';
        ctx.fillRect(
          (reducedMotion ? d.ox : d.x) - blockSize / 2,
          (reducedMotion ? d.oy : d.y) - blockSize / 2,
          blockSize,
          blockSize
        );
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    buildDots();
    draw();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', buildDots);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildDots);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      aria-label="Interactive dot-matrix typography experiment"
      className="relative py-16 sm:py-20 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="hairline-card p-5 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-display tracking-[0.24em] uppercase">
            <span className="inline-flex items-center gap-2 text-[#FF5A1F]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
              INTERACTIVE EXPERIMENT // MOVE CURSOR ACROSS PIXELS
            </span>

            <div className="flex items-center gap-3 text-[#999999]">
              <label htmlFor="kinetic-slider">KINETIC PULSE</label>
              <input
                id="kinetic-slider"
                type="range"
                min={0}
                max={100}
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="w-28 accent-[#FF5A1F] cursor-pointer"
              />
            </div>
          </div>

          <div className="relative h-32 sm:h-44 w-full bg-[#060606] border border-white/10 overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      </div>
    </section>
  );
};
