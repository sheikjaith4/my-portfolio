import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  scatterX: number;
  scatterY: number;
}

interface ParticlePortraitCanvasProps {
  imageSrc: string;
}

export const ParticlePortraitCanvas: React.FC<ParticlePortraitCanvasProps> = ({ imageSrc }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: false });
    if (!ctx) return;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let scrollFactor = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let introMix = 0; // animates 0 -> 1 on load to coalesce particles from stardust

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    const buildParticles = () => {
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen sampling canvas
      const sampleSize = width < 640 ? 150 : 210;
      const offscreen = document.createElement('canvas');
      offscreen.width = sampleSize;
      offscreen.height = sampleSize;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      // Crop upper-center portrait focus
      const srcSize = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - srcSize) / 2;
      const sy = Math.max(0, (img.naturalHeight - srcSize) * 0.15);
      offCtx.drawImage(img, sx, sy, srcSize, srcSize, 0, 0, sampleSize, sampleSize);

      const imageData = offCtx.getImageData(0, 0, sampleSize, sampleSize).data;

      // Portrait placement in hero (centered upper-middle like reference video)
      const renderScale = width < 640 ? width * 0.78 : Math.min(width * 0.44, height * 0.66);
      const offsetX = (width - renderScale) / 2;
      const offsetY = width < 640 ? height * 0.11 : height * 0.08;
      const step = width < 640 ? 3 : 2;

      const nextParticles: Particle[] = [];

      // Compute luminance helper
      const getLum = (px: number, py: number) => {
        const clampedX = Math.max(0, Math.min(sampleSize - 1, px));
        const clampedY = Math.max(0, Math.min(sampleSize - 1, py));
        const idx = (clampedY * sampleSize + clampedX) * 4;
        const r = imageData[idx];
        const g = imageData[idx + 1];
        const b = imageData[idx + 2];
        return 0.299 * r + 0.587 * g + 0.114 * b;
      };

      for (let py = 2; py < sampleSize - 2; py += step) {
        for (let px = 2; px < sampleSize - 2; px += step) {
          const lum = getLum(px, py);
          const idx = (py * sampleSize + px) * 4;
          const r = imageData[idx];
          const b = imageData[idx + 2];

          // Edge detection (Sobel-like magnitude) so suit & facial contours glow sharply
          const gx = Math.abs(getLum(px + 1, py) - getLum(px - 1, py));
          const gy = Math.abs(getLum(px, py + 1) - getLum(px, py - 1));
          const edge = Math.min(255, gx + gy);

          // Radial ellipse mask to cleanly isolate person from background wall
          const nx = (px / sampleSize - 0.5) * 2;
          const ny = (py / sampleSize - 0.48) * 2;
          const radialDist = Math.sqrt(nx * nx * 1.15 + ny * ny * 0.92);
          if (radialDist > 0.96) continue;

          // Skin-tone / dark-suit contrast boost against light neutral wall
          const warmth = r - b;
          const isSkinOrHairOrSuit = warmth > 18 || lum < 105 || edge > 34;
          if (!isSkinOrHairOrSuit && radialDist > 0.52) continue;

          const edgeWeight = edge / 255;
          const densityScore = Math.max(edgeWeight * 1.25, (255 - lum) / 255 * 0.45, warmth > 22 ? lum / 255 : 0);

          if (densityScore < 0.24 && Math.random() > 0.12) continue;

          const targetX = offsetX + (px / sampleSize) * renderScale;
          const targetY = offsetY + (py / sampleSize) * renderScale;

          const fadeMask = Math.max(0, 1 - Math.pow(radialDist / 0.96, 2.2));
          const isAccentRim = edge > 68 && nx > 0.15 && Math.random() > 0.62;

          // Bright white/silver particle look matching the reference video
          const brightness = Math.min(255, Math.round(160 + edgeWeight * 95 + (lum / 255) * 60));
          const color = isAccentRim
            ? '#FF5A1F'
            : `rgb(${brightness}, ${brightness}, ${brightness})`;

          const scatterAngle = Math.random() * Math.PI * 2;
          const scatterDist = 80 + Math.random() * Math.max(width, height) * 0.45;

          nextParticles.push({
            x: targetX + Math.cos(scatterAngle) * scatterDist,
            y: targetY + Math.sin(scatterAngle) * scatterDist,
            originX: targetX,
            originY: targetY,
            vx: 0,
            vy: 0,
            size: edge > 55 ? 1.55 : 0.95 + Math.random() * 0.85,
            alpha: Math.min(0.92, (0.28 + densityScore * 0.65) * fadeMask),
            color,
            scatterX: Math.cos(scatterAngle) * scatterDist * 0.55,
            scatterY: Math.sin(scatterAngle) * scatterDist * 0.55 - 120,
          });
        }
      }

      // Add subtle ambient cosmic stardust particles like 00:09 in the reference video
      const ambientCount = width < 640 ? 90 : 180;
      for (let i = 0; i < ambientCount; i++) {
        const ax = Math.random() * width;
        const ay = Math.random() * height;
        nextParticles.push({
          x: ax,
          y: ay,
          originX: ax,
          originY: ay,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          size: 0.7 + Math.random() * 1.1,
          alpha: 0.15 + Math.random() * 0.35,
          color: Math.random() > 0.92 ? '#FF5A1F' : '#FFFFFF',
          scatterX: (Math.random() - 0.5) * 140,
          scatterY: -80 - Math.random() * 120,
        });
      }

      particles = nextParticles;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (introMix < 1) {
        introMix = Math.min(1, introMix + 0.022);
      }

      const mouseRadius = width < 640 ? 70 : 115;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (reducedMotion) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.originX, p.originY, p.size, p.size);
          continue;
        }

        // Scroll dispersion (homage to 00:15 - 00:16 of reference video)
        const targetX = p.originX + p.scatterX * scrollFactor;
        const targetY = p.originY + p.scatterY * scrollFactor;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouseRadius * mouseRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((mouseRadius - dist) / mouseRadius) * 4.5;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        const spring = 0.065 * introMix;
        p.vx += (targetX - p.x) * spring;
        p.vy += (targetY - p.y) * spring;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        ctx.globalAlpha = Math.max(0.05, p.alpha * (1 - scrollFactor * 0.65));
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    img.onload = () => {
      buildParticles();
      render();
    };

    const onResize = () => {
      buildParticles();
      if (reducedMotion) render();
    };

    const onScroll = () => {
      const heroHeight = Math.max(1, height);
      scrollFactor = Math.min(1, Math.max(0, window.scrollY / (heroHeight * 0.85)));
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [imageSrc, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive particle portrait of Sheik Jaith"
      className="absolute inset-0 w-full h-full pointer-events-auto"
    />
  );
};
