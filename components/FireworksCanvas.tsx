'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const PALETTE = ['#F59E0B', '#FCD34D', '#FEF3C7', '#FB7185', '#38BDF8', '#FFFFFF'];

interface FireworksCanvasProps {
  burstTrigger: number;
  celebrationMode: boolean;
}

export function FireworksCanvas({ burstTrigger, celebrationMode }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const celebrationRef = useRef(celebrationMode);

  useEffect(() => {
    celebrationRef.current = celebrationMode;
  }, [celebrationMode]);

  const spawnBurst = (cx: number, cy: number, count = 48) => {
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 4.4;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.015,
        color: i % 3 === 0 ? '#FEF3C7' : color,
        size: 1.5 + Math.random() * 2,
      });
    }
  };

  useEffect(() => {
    if (burstTrigger === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    spawnBurst(w * (0.25 + Math.random() * 0.5), h * (0.2 + Math.random() * 0.35), 62);
    spawnBurst(w * (0.2 + Math.random() * 0.6), h * (0.18 + Math.random() * 0.35), 54);
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(320, Math.floor(rect.width));
      canvas.height = Math.max(320, Math.floor(rect.height));
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let frameCount = 0;

    if (!prefersReduced) {
      spawnBurst(canvas.width * 0.72, canvas.height * 0.3, 44);
    }

    const render = () => {
      frameCount += 1;
      ctx.fillStyle = 'rgba(9, 9, 11, 0.22)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (!prefersReduced) {
        const interval = celebrationRef.current ? 38 : 115;
        if (frameCount % interval === 0) {
          spawnBurst(
            canvas.width * (0.18 + Math.random() * 0.64),
            canvas.height * (0.15 + Math.random() * 0.4),
            celebrationRef.current ? 58 : 36
          );
        }
      }

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha > 0.02) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = next;

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
