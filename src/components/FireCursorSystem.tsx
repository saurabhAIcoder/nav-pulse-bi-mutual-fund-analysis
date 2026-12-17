import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  hue: 'gold' | 'amber' | 'emerald';
}

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

interface FireCursorSystemProps {
  enabled?: boolean;
}

export const FireCursorSystem: React.FC<FireCursorSystemProps> = ({ enabled = true }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const [isEligible, setIsEligible] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  useEffect(() => {
    const checkEligibility = () => {
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isTouch = 'ontouchstart' in window && !finePointer;
      setIsEligible(enabled && finePointer && !reducedMotion && !isTouch);
    };

    checkEligibility();
    const mqlPointer = window.matchMedia('(pointer: fine)');
    const mqlMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    mqlPointer.addEventListener('change', checkEligibility);
    mqlMotion.addEventListener('change', checkEligibility);

    return () => {
      mqlPointer.removeEventListener('change', checkEligibility);
      mqlMotion.removeEventListener('change', checkEligibility);
    };
  }, [enabled]);

  useEffect(() => {
    if (!isEligible) {
      document.body.classList.remove('fire-cursor-enabled');
      return;
    }

    document.body.classList.add('fire-cursor-enabled');

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const maxParticles = 42;
    let mouseX = -100;
    let mouseY = -100;
    let lastEmitX = -100;
    let lastEmitY = -100;
    let currentHaloX = -100;
    let currentHaloY = -100;
    let isHoveringInteractive = false;
    let isVisible = false;
    let rafId: number | null = null;
    let rippleCounter = 0;

    const spawnParticles = (x: number, y: number, count: number, burst = false) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) {
          particles.shift();
        }
        const roll = Math.random();
        const hue: Particle['hue'] =
          roll < 0.45 ? 'amber' : roll < 0.78 ? 'gold' : 'emerald';

        particles.push({
          x: x + (Math.random() - 0.5) * (burst ? 8 : 5),
          y: y + (Math.random() - 0.5) * (burst ? 8 : 5),
          vx: (Math.random() - 0.5) * (burst ? 1.8 : 0.7),
          vy: burst
            ? (Math.random() - 0.65) * 1.9
            : -(0.5 + Math.random() * 1.15),
          radius: burst ? 1.6 + Math.random() * 1.8 : 1.2 + Math.random() * 1.7,
          life: 0,
          maxLife: burst ? 22 + Math.random() * 14 : 16 + Math.random() * 12,
          hue
        });
      }
    };

    const startLoop = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(tick);
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      currentHaloX += (mouseX - currentHaloX) * 0.24;
      currentHaloY += (mouseY - currentHaloY) * 0.24;

      if (haloRef.current && isVisible) {
        const scale = isHoveringInteractive ? 1.38 : 1;
        haloRef.current.style.transform = `translate3d(${currentHaloX}px, ${currentHaloY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy -= 0.03;
        p.life += 1;

        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = (1 - progress) * 0.72;
        const r = p.radius * (1 - progress * 0.55);

        let fill = `rgba(245, 158, 11, ${alpha})`;
        let glow = `rgba(251, 191, 36, ${alpha * 0.5})`;
        if (p.hue === 'gold') {
          fill = `rgba(251, 191, 36, ${alpha})`;
          glow = `rgba(245, 158, 11, ${alpha * 0.45})`;
        } else if (p.hue === 'emerald') {
          fill = `rgba(52, 211, 153, ${alpha * 0.85})`;
          glow = `rgba(16, 185, 129, ${alpha * 0.45})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      const haloSettled =
        Math.abs(mouseX - currentHaloX) < 0.25 &&
        Math.abs(mouseY - currentHaloY) < 0.25;

      if (particles.length > 0 || !haloSettled) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        currentHaloX = mouseX;
        currentHaloY = mouseY;
        isVisible = true;
        if (pointerRef.current) pointerRef.current.style.opacity = '1';
        if (haloRef.current) haloRef.current.style.opacity = '1';
      }

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('button, a, select, input, [role="button"], [data-interactive="true"]')
      );

      if (interactive !== isHoveringInteractive) {
        isHoveringInteractive = interactive;
        if (haloRef.current) {
          haloRef.current.dataset.hover = interactive ? 'true' : 'false';
        }
        if (pointerRef.current) {
          pointerRef.current.dataset.hover = interactive ? 'true' : 'false';
        }
      }

      const dist = Math.hypot(mouseX - lastEmitX, mouseY - lastEmitY);
      if (dist > 7) {
        spawnParticles(mouseX, mouseY, dist > 26 ? 2 : 1, false);
        lastEmitX = mouseX;
        lastEmitY = mouseY;
      }

      startLoop();
    };

    const handleMouseDown = (e: MouseEvent) => {
      spawnParticles(e.clientX, e.clientY, 7, true);
      startLoop();

      const id = ++rippleCounter;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 480);
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (pointerRef.current) pointerRef.current.style.opacity = '0';
      if (haloRef.current) haloRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.classList.remove('fire-cursor-enabled');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isEligible]);

  if (!isEligible) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[9997]"
      />

      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="fixed pointer-events-none z-[9998] w-10 h-10 rounded-full border border-[#34d399]/80 shadow-[0_0_16px_rgba(245,158,11,0.55)] cursor-click-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}

      <div
        ref={haloRef}
        aria-hidden="true"
        data-hover="false"
        className="fixed top-0 left-0 w-7 h-7 rounded-full pointer-events-none z-[9999] opacity-0 transition-[border-color,box-shadow,opacity] duration-150 border border-[#34d399]/65 shadow-[0_0_14px_rgba(16,185,129,0.35)] data-[hover=true]:border-[#fbbf24]/85 data-[hover=true]:shadow-[0_0_18px_rgba(245,158,11,0.5),0_0_10px_rgba(52,211,153,0.35)]"
      />

      <div
        ref={pointerRef}
        aria-hidden="true"
        data-hover="false"
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-[10000] opacity-0 bg-[#6ee7b7] shadow-[0_0_10px_#34d399,0_0_4px_#ffffff] transition-[background-color,box-shadow,opacity] duration-150 data-[hover=true]:bg-[#fbbf24] data-[hover=true]:shadow-[0_0_12px_#f59e0b,0_0_6px_#fef3c7]"
      />
    </>
  );
};
