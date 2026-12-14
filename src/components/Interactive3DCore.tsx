import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

// Golden ratio icosahedron vertices + edges for pure-math 3D wireframe
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

// Build edges between adjacent icosahedron vertices
const EDGES: Array<[number, number]> = [];
for (let i = 0; i < RAW_VERTS.length; i++) {
  for (let j = i + 1; j < RAW_VERTS.length; j++) {
    const d = Math.hypot(
      RAW_VERTS[i].x - RAW_VERTS[j].x,
      RAW_VERTS[i].y - RAW_VERTS[j].y,
      RAW_VERTS[i].z - RAW_VERTS[j].z
    );
    if (d < 1.15) {
      EDGES.push([i, j]);
    }
  }
}

export const Interactive3DCore: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'DUAL' | 'WIREFRAME' | 'NODES'>('DUAL');
  const modeRef = useRef(mode);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let rotX = 0.45;
    let rotY = 0.65;
    let targetVelX = 0.004;
    let targetVelY = 0.007;
    const pointer = { x: 0, y: 0, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (v: Vec3, radius: number) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.z * cosY + v.x * sinY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + v.y * sinX;

      const fov = 3.2;
      const scale = fov / (fov + z2);
      return {
        x: width / 2 + x1 * radius * scale,
        y: height / 2 + y2 * radius * scale,
        z: z2,
        scale,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        if (pointer.active) {
          targetVelY = pointer.x * 0.025;
          targetVelX = -pointer.y * 0.02;
        } else {
          targetVelX += (0.0035 - targetVelX) * 0.05;
          targetVelY += (0.0065 - targetVelY) * 0.05;
        }
        rotX += targetVelX;
        rotY += targetVelY;
      }

      const radius = Math.min(width, height) * 0.34;
      const projected = RAW_VERTS.map((v) => project(v, radius));
      const innerProjected = RAW_VERTS.map((v) => project(v, radius * 0.52));
      const activeMode = modeRef.current;

      // Subtle orbital ring
      ctx.beginPath();
      ctx.ellipse(width / 2, height / 2, radius * 1.25, radius * 0.42, rotY * 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 90, 31, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Outer wireframe
      if (activeMode !== 'NODES') {
        EDGES.forEach(([a, b]) => {
          const pA = projected[a];
          const pB = projected[b];
          const depthAlpha = Math.max(0.14, Math.min(0.85, 0.55 - (pA.z + pB.z) * 0.22));
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        });

        // Inner orange core wireframe
        if (activeMode === 'DUAL') {
          EDGES.forEach(([a, b]) => {
            const pA = innerProjected[a];
            const pB = innerProjected[b];
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.strokeStyle = 'rgba(255, 90, 31, 0.48)';
            ctx.lineWidth = 0.9;
            ctx.stroke();
          });
        }
      }

      // Vertices / Nodes
      projected.forEach((p, idx) => {
        const size = Math.max(2, 4.2 * p.scale);
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? '#FF5A1F' : '#FFFFFF';
        ctx.fill();
      });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  const cycleMode = () => {
    setMode((prev) => (prev === 'DUAL' ? 'WIREFRAME' : prev === 'WIREFRAME' ? 'NODES' : 'DUAL'));
  };

  return (
    <div className="hairline-card p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between text-[10px] font-display tracking-[0.22em] uppercase">
        <span className="inline-flex items-center gap-2 text-[#FF5A1F]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          3D INTERACTIVE CORE
        </span>
        <button
          type="button"
          onClick={cycleMode}
          className="px-2.5 py-1 border border-white/15 text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
        >
          MODE: {mode}
        </button>
      </div>

      <div className="relative h-64 sm:h-72 w-full bg-[#060606] border border-white/10 overflow-hidden">
        <canvas
          ref={canvasRef}
          onClick={cycleMode}
          data-cursor="ROTATE"
          aria-label="Interactive 3D wireframe polyhedron"
          className="w-full h-full block cursor-pointer"
        />
        <span className="absolute bottom-3 left-3 text-[9px] font-display tracking-[0.2em] uppercase text-white/40 pointer-events-none">
          MOVE CURSOR TO STEER // CLICK TO SWITCH MESH
        </span>
      </div>
    </div>
  );
};
