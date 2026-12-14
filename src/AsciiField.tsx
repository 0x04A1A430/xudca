import { useEffect, useRef } from "react";

/**
 * A pixel halftone: 2px squares on a 14px grid, thinning and thickening along
 * slow waves so the paper looks printed rather than empty. Still frame under
 * reduced motion; the drift is a fraction of a pixel per second.
 */
export default function AsciiField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const step = 16;
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let started = 0;
    let ink = "#14110f";

    const readInk = () => {
      const value = getComputedStyle(document.documentElement).getPropertyValue("--ascii-ink").trim();
      return value || "#14110f";
    };

    const layout = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ink = readInk();
    };

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const paint = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ink;

      const cx = 0.5;
      const cy = 0.42;

      for (let y = step / 2; y < height + step; y += step) {
        for (let x = step / 2; x < width + step; x += step) {
          const u = x / width;
          const v = y / height;

          const wave =
            0.5 +
            0.32 * Math.sin(u * 5.4 + Math.sin(v * 2.6 + time * 0.06) * 1.4) +
            0.18 * Math.cos(v * 6.1 - time * 0.04 + u * 1.8);

          const radial = Math.hypot(u - cx, (v - cy) * 0.85);
          const frame = 0.24 + 0.76 * smoothstep(0.18, 0.78, radial);
          const value = Math.min(1, Math.max(0, wave * frame));

          if (value < 0.16) continue;

          const alpha = Math.min(0.5, 0.08 + (value - 0.16) * 0.85);
          const size = value > 0.86 ? 5 : value > 0.55 ? 3 : 2;

          ctx.globalAlpha = alpha;
          ctx.fillRect(Math.round(x) - size / 2, Math.round(y) - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (now - last > 130) {
        last = now;
        paint((now - started) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      layout();
      started = performance.now();
      if (reduce) paint(0);
      else raf = requestAnimationFrame(loop);
    };

    start();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        start();
      }, 180);
    };

    const observer = new MutationObserver(() => {
      ink = readInk();
      paint(reduce ? 0 : (performance.now() - started) / 1000);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", onResize);

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        started = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="ascii-field" aria-hidden="true" />;
}
