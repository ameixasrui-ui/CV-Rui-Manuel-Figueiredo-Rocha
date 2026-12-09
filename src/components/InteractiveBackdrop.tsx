import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  appearDelay: number;
  appearSpeed: number;
  pulsePhase: number;
  pulseSpeed: number;
  springStiffness: number;
  damping: number;
  baseAlpha: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

export function InteractiveBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dots: Dot[] = [];
    const ripples: Ripple[] = [];
    const startTime = performance.now();

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };

    const SPACING = 34;
    const INFLUENCE_RADIUS = 185;
    const LINK_DISTANCE = 76;

    const buildDots = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * SPACING;
          const baseY = offsetY + r * SPACING;
          dots.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
            baseRadius: 1.15 + Math.random() * 1.0,
            appearDelay: Math.random() * 1600,
            appearSpeed: 0.0009 + Math.random() * 0.0024,
            pulsePhase: Math.random() * Math.PI * 2,
            pulseSpeed: 0.0007 + Math.random() * 0.002,
            springStiffness: 0.045 + Math.random() * 0.075,
            damping: 0.74 + Math.random() * 0.14,
            baseAlpha: 0.18 + Math.random() * 0.28,
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.baseX, dot.baseY, dot.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20, 129, 186, ${dot.baseAlpha})`;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        if (pointer.smoothX < -1000) {
          pointer.smoothX = pointer.x;
          pointer.smoothY = pointer.y;
        } else {
          pointer.smoothX += (pointer.x - pointer.smoothX) * 0.18;
          pointer.smoothY += (pointer.y - pointer.smoothY) * 0.18;
        }

        // Cursor Spotlight radial halo
        const spotlight = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          290,
        );
        spotlight.addColorStop(0, 'rgba(17, 181, 228, 0.24)');
        spotlight.addColorStop(0.45, 'rgba(20, 129, 186, 0.10)');
        spotlight.addColorStop(1, 'rgba(230, 244, 251, 0)');
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);
      }

      const energized: { dot: Dot; proximity: number }[] = [];

      for (const dot of dots) {
        const timeSinceDelay = Math.max(0, elapsed - dot.appearDelay);
        const appearAlpha = Math.min(1, timeSinceDelay * dot.appearSpeed);
        const twinkle =
          0.55 + 0.45 * Math.sin(elapsed * dot.pulseSpeed + dot.pulsePhase);

        let targetX = dot.baseX;
        let targetY = dot.baseY;
        let proximity = 0;

        if (pointer.active) {
          const dx = pointer.smoothX - dot.baseX;
          const dy = pointer.smoothY - dot.baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < INFLUENCE_RADIUS && dist > 0.001) {
            proximity = 1 - dist / INFLUENCE_RADIUS;
            const pull = Math.pow(proximity, 1.3) * 17;
            targetX = dot.baseX + (dx / dist) * pull;
            targetY = dot.baseY + (dy / dist) * pull;
          }
        }

        for (const ripple of ripples) {
          const rdx = dot.baseX - ripple.x;
          const rdy = dot.baseY - ripple.y;
          const rdist = Math.hypot(rdx, rdy);
          const band = Math.abs(rdist - ripple.radius);
          if (band < 28 && rdist > 0.001) {
            const waveForce = (1 - band / 28) * ripple.alpha * 10;
            targetX += (rdx / rdist) * waveForce;
            targetY += (rdy / rdist) * waveForce;
            proximity = Math.max(proximity, (1 - band / 28) * ripple.alpha * 0.72);
          }
        }

        const ax = (targetX - dot.x) * dot.springStiffness;
        const ay = (targetY - dot.y) * dot.springStiffness;
        dot.vx = (dot.vx + ax) * dot.damping;
        dot.vy = (dot.vy + ay) * dot.damping;
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (proximity > 0.08) {
          energized.push({ dot, proximity });
        }

        const radius = dot.baseRadius + proximity * 1.95;
        const alpha = appearAlpha * (dot.baseAlpha * twinkle + proximity * 0.62);

        if (alpha <= 0.01) continue;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          proximity > 0.3
            ? `rgba(3, 71, 72, ${Math.min(0.9, alpha)})`
            : `rgba(20, 129, 186, ${Math.min(0.58, alpha)})`;
        ctx.fill();
      }

      // Interactive Constellation links
      if (energized.length > 0) {
        ctx.lineWidth = 0.9;
        for (let i = 0; i < energized.length; i++) {
          const a = energized[i];
          if (pointer.active && a.proximity > 0.5) {
            const cDist = Math.hypot(pointer.smoothX - a.dot.x, pointer.smoothY - a.dot.y);
            if (cDist < 98) {
              ctx.beginPath();
              ctx.moveTo(a.dot.x, a.dot.y);
              ctx.lineTo(pointer.smoothX, pointer.smoothY);
              ctx.strokeStyle = `rgba(20, 129, 186, ${(1 - cDist / 98) * 0.38})`;
              ctx.stroke();
            }
          }

          for (let j = i + 1; j < energized.length; j++) {
            const b = energized[j];
            const dist = Math.hypot(a.dot.x - b.dot.x, a.dot.y - b.dot.y);
            if (dist < LINK_DISTANCE) {
              const strength =
                (1 - dist / LINK_DISTANCE) * Math.min(a.proximity, b.proximity);
              if (strength > 0.04) {
                ctx.beginPath();
                ctx.moveTo(a.dot.x, a.dot.y);
                ctx.lineTo(b.dot.x, b.dot.y);
                ctx.strokeStyle = `rgba(20, 129, 186, ${Math.min(0.45, strength * 0.88)})`;
                ctx.stroke();
              }
            }
          }
        }
      }

      // Click Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.alpha *= 0.955;

        if (r.alpha < 0.015 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20, 129, 186, ${r.alpha * 0.65})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (r.radius > 16) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(17, 181, 228, ${r.alpha * 0.5})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button === 2) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 200,
        alpha: 0.92,
        speed: 4.5,
      });
    };

    buildDots();
    if (shouldReduceMotion) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(tick);
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
    }

    const onResize = () => {
      buildDots();
      if (shouldReduceMotion) drawStatic();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
