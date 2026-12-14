import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; ox: number; oy: number };
type Trail = { x: number; y: number; life: number };

/**
 * A dot grid that leans toward the pointer and leaves a short ink trail,
 * the way a painted surface behaves under a hand. Monochrome, cheap, and
 * fully still when the visitor asks for reduced motion.
 */
export default function InkField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const gap = 34;
    let dots: Dot[] = [];
    let trails: Trail[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let pointer = { x: -999, y: -999 };
    let idle = 0;

    const themeColour = () => {
      const value = getComputedStyle(document.documentElement).getPropertyValue("--ink-dot").trim();
      return value || "#88888830";
    };
    let ink = themeColour();

    const layout = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = gap; y < height; y += gap) {
        for (let x = gap; x < width; x += gap) {
          dots.push({ x, y, ox: x, oy: y });
        }
      }
      ink = themeColour();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ink;

      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const reach = 150;
        if (dist < reach) {
          const force = (1 - dist / reach) ** 2;
          const angle = Math.atan2(dy, dx);
          dot.ox = dot.x + Math.cos(angle) * force * 9;
          dot.oy = dot.y + Math.sin(angle) * force * 9;
        } else {
          dot.ox += (dot.x - dot.ox) * 0.08;
          dot.oy += (dot.y - dot.oy) * 0.08;
        }
        const near = dist < reach ? 0.36 + (1 - dist / reach) * 0.5 : 0.34;
        ctx.globalAlpha = near;
        ctx.beginPath();
        ctx.arc(dot.ox, dot.oy, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      if (trails.length > 1) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(trails[0].x, trails[0].y);
        for (let i = 1; i < trails.length; i += 1) {
          ctx.lineTo(trails[i].x, trails[i].y);
        }
        ctx.globalAlpha = 0.55;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      trails = trails
        .map((t) => ({ ...t, life: t.life - 0.028 }))
        .filter((t) => t.life > 0);

      const settled = dots.every((d) => Math.abs(d.ox - d.x) < 0.2 && Math.abs(d.oy - d.y) < 0.2);

      draw();

      if (trails.length === 0 && settled) {
        idle += 1;
        if (idle > 6) {
          idle = 0;
          raf = 0;
          return;
        }
      } else {
        idle = 0;
      }
      raf = requestAnimationFrame(loop);
    };

    const wake = () => {
      idle = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      trails.push({ x: event.clientX, y: event.clientY, life: 0.9 });
      if (trails.length > 26) trails.shift();
      wake();
    };

    const onLeave = () => {
      pointer = { x: -999, y: -999 };
      trails = [];
      wake();
    };

    const onTheme = () => {
      ink = themeColour();
      wake();
    };

    layout();
    const observer = new MutationObserver(onTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", layout);

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="ink-field" aria-hidden="true" />;
}
